import { db } from "@/lib/analytics/db";
import { CLIENT_ID, LINK_CODE, browserName, clientIp, deviceType, geo, hash, isBot, todayInNewYork } from "@/lib/analytics/request";
import { findDeck } from "@/lib/analytics/decks";
import { isTeamViewer } from "@/auth";

/*
 * POST /api/t/deck — a progress report from DeckTracker for one visit to a
 * deck: from a client link, or anonymous when the plain address was shared.
 * Reports carry running totals, so the database keeps the larger of what it
 * has and what arrives (a repeated report changes nothing).
 */

export const dynamic = "force-dynamic";

const noContent = () => new Response(null, { status: 204 });

const int = (v: unknown, max: number) =>
  typeof v === "number" && Number.isFinite(v) ? Math.max(0, Math.min(Math.round(v), max)) : 0;
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const DAY_MS = 24 * 60 * 60 * 1000;
const EVENT_KINDS = new Set(["film_open", "film_preview", "contact", "link", "copy"]);

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (isBot(ua)) return noContent();

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }

  const link = text(body.link, 12) || null;
  const visit = text(body.visit, 40);
  if ((link && !LINK_CODE.test(link)) || !CLIENT_ID.test(visit)) return new Response(null, { status: 400 });

  const sql = await db().catch((err) => {
    console.error("Deck tracking: database unavailable", err);
    return null;
  });
  if (!sql) return noContent();

  // The team's own views (signed in to the dashboard) aren't counted
  if (await isTeamViewer()) return noContent();

  let deck: string;
  if (link) {
    const [row] = await sql`select deck from deck_links where id = ${link} and archived_at is null`;
    if (!row) return new Response(null, { status: 404 });
    deck = row.deck as string;
  } else {
    // No client link: count it for the deck, anonymously
    const found = findDeck(text(body.deck, 80));
    if (!found) return new Response(null, { status: 400 });
    deck = found.id;
  }

  const activeMs = int(body.activeMs, DAY_MS);
  const sectionCount = int(body.sectionCount, 200);
  const furthest = Math.min(int(body.furthest, 200), Math.max(0, sectionCount - 1));

  const sections = (Array.isArray(body.sections) ? body.sections : [])
    .slice(0, 100)
    .map((s: Record<string, unknown>) => ({
      section: text(s?.id, 60),
      idx: int(s?.idx, 200),
      label: text(s?.label, 120),
      ms: int(s?.ms, DAY_MS),
    }))
    .filter((s) => s.section && s.label);

  const films = (Array.isArray(body.films) ? body.films : [])
    .slice(0, 30)
    .map((f: Record<string, unknown>) => ({
      film: text(f?.film, 160),
      watched: int(f?.watched, 6 * 3600),
      duration: int(f?.duration, 6 * 3600),
    }))
    .filter((f) => f.film);

  const outline = (Array.isArray(body.outline) ? body.outline : [])
    .slice(0, 100)
    .map((s: Record<string, unknown>) => ({
      section: text(s?.id, 60),
      idx: int(s?.idx, 200),
      label: text(s?.label, 120),
    }))
    .filter((s) => s.section && s.label);

  const events = (Array.isArray(body.events) ? body.events : [])
    .slice(0, 300)
    .map((e: Record<string, unknown>) => ({
      seq: int(e?.seq, 1000),
      kind: text(e?.kind, 20),
      target: text(e?.target, 160),
      section: text(e?.section, 120) || null,
      offset_ms: int(e?.t, DAY_MS),
    }))
    .filter((e) => EVENT_KINDS.has(e.kind) && e.target);

  // A client link's viewer keeps one code; an anonymous one gets a new code each day
  const ip = clientIp(request.headers);
  const viewer = link ? hash("deck", link, ip, ua) : hash("deck-open", deck, todayInNewYork(), ip, ua);
  const where = geo(request.headers);

  try {
    await sql.begin(async (transaction) => {
      // postgres.js types drop the call signature inside transactions
      const tx = transaction as unknown as typeof sql;
      const saved = await tx`
        insert into deck_visits
          (id, link_id, deck, viewer, active_ms, furthest, section_count, city, region, country, device, browser)
        values
          (${visit}, ${link}, ${deck}, ${viewer}, ${activeMs}, ${furthest}, ${sectionCount},
           ${where.city}, ${where.region}, ${where.country}, ${deviceType(ua)}, ${browserName(ua)})
        on conflict (id) do update set
          last_seen_at = now(),
          active_ms = greatest(deck_visits.active_ms, excluded.active_ms),
          furthest = greatest(deck_visits.furthest, excluded.furthest),
          section_count = greatest(deck_visits.section_count, excluded.section_count)
        where deck_visits.link_id is not distinct from excluded.link_id
          and deck_visits.deck = excluded.deck
        returning id`;
      if (saved.length === 0) return; // a visit id from another link or deck: ignore

      if (sections.length > 0) {
        const rows = sections.map((s) => ({ visit_id: visit, ...s }));
        await tx`
          insert into deck_section_time ${tx(rows, "visit_id", "section", "idx", "label", "ms")}
          on conflict (visit_id, section) do update set
            ms = greatest(deck_section_time.ms, excluded.ms),
            idx = excluded.idx,
            label = excluded.label`;
      }

      if (films.length > 0) {
        const rows = films.map((f) => ({ visit_id: visit, film: f.film, watched_s: f.watched, duration_s: f.duration }));
        await tx`
          insert into deck_film_views ${tx(rows, "visit_id", "film", "watched_s", "duration_s")}
          on conflict (visit_id, film) do update set
            watched_s = greatest(deck_film_views.watched_s, excluded.watched_s),
            duration_s = greatest(deck_film_views.duration_s, excluded.duration_s)`;
      }

      if (events.length > 0) {
        const rows = events.map((e) => ({ visit_id: visit, ...e }));
        await tx`
          insert into deck_events ${tx(rows, "visit_id", "seq", "offset_ms", "kind", "target", "section")}
          on conflict (visit_id, seq) do nothing`;
      }

      // The deck's list of sections, so the dashboard can show ones nobody reached
      if (outline.length > 0) {
        const rows = outline.map((s) => ({ deck, ...s }));
        await tx`
          insert into deck_sections ${tx(rows, "deck", "section", "idx", "label")}
          on conflict (deck, section) do update set
            idx = excluded.idx, label = excluded.label, updated_at = now()`;
        await tx`
          delete from deck_sections
          where deck = ${deck} and not (section = any(${outline.map((s) => s.section)}))`;
      }
    });
  } catch (err) {
    console.error("Deck tracking: couldn't save a report", err);
    return new Response(null, { status: 500 });
  }

  return noContent();
}
