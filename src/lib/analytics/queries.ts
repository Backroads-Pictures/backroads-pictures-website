import { db } from "@/lib/analytics/db";
import { TZ } from "@/lib/analytics/request";

/*
 * What the dashboard reads. Every number on it comes from one of these.
 *
 * A "viewer" is one device opening one client link (a forwarded link shows
 * up as a second viewer; without a client link, one device on one day). A
 * section counts as "reached" when the viewer
 * spent at least a second on it or on any section after it (furthest).
 */

/* ── Deck links ─────────────────────────────────────────── */

export type LinkSummary = {
  id: string;
  deck: string;
  client: string;
  contact: string | null;
  note: string | null;
  createdBy: string | null;
  createdAt: Date;
  viewers: number;
  visits: number;
  totalMs: number;
  lastSeen: Date | null;
  reachedShare: number | null; // 0–1, how far the furthest viewer got
  emailed: boolean; // clicked the email button
  filmsOpened: number;
};

export async function listLinks(deck?: string): Promise<LinkSummary[]> {
  const sql = await db();
  if (!sql) return [];
  const rows = await sql`
    select l.id, l.deck, l.client, l.contact, l.note, l.created_by, l.created_at,
      count(distinct v.viewer)::int as viewers,
      count(v.id)::int as visits,
      coalesce(sum(v.active_ms), 0)::bigint as total_ms,
      max(v.last_seen_at) as last_seen,
      max(case when v.section_count > 0 then (v.furthest + 1)::float / v.section_count end) as reached,
      exists (select 1 from deck_events e join deck_visits ev on ev.id = e.visit_id
              where ev.link_id = l.id and e.kind = 'contact') as emailed,
      (select count(distinct e.target) from deck_events e join deck_visits ev on ev.id = e.visit_id
       where ev.link_id = l.id and e.kind = 'film_open')::int as films_opened
    from deck_links l
    left join deck_visits v on v.link_id = l.id
    where l.archived_at is null ${deck ? sql`and l.deck = ${deck}` : sql``}
    group by l.id
    order by coalesce(max(v.last_seen_at), l.created_at) desc`;
  return rows.map((r) => ({
    id: r.id,
    deck: r.deck,
    client: r.client,
    contact: r.contact,
    note: r.note,
    createdBy: r.created_by,
    createdAt: r.created_at,
    viewers: r.viewers,
    visits: r.visits,
    totalMs: Number(r.total_ms),
    lastSeen: r.last_seen,
    reachedShare: r.reached === null ? null : Math.min(1, Number(r.reached)),
    emailed: r.emailed,
    filmsOpened: r.films_opened,
  }));
}

export async function getLink(id: string) {
  const sql = await db();
  if (!sql) return null;
  const [row] = await sql`select * from deck_links where id = ${id}`;
  return row
    ? {
        id: row.id as string,
        deck: row.deck as string,
        client: row.client as string,
        contact: row.contact as string | null,
        note: row.note as string | null,
        createdBy: row.created_by as string | null,
        createdAt: row.created_at as Date,
        archivedAt: row.archived_at as Date | null,
      }
    : null;
}

export type Section = { section: string; idx: number; label: string };

/** The deck's sections in order: its last known outline, plus any section
    seen in a visit that the outline no longer lists. */
export async function deckOutline(deck: string): Promise<Section[]> {
  const sql = await db();
  if (!sql) return [];
  const rows = await sql`
    (select section, idx, label from deck_sections where deck = ${deck})
    union all
    (select distinct on (st.section) st.section, st.idx, st.label
     from deck_section_time st
     join deck_visits v on v.id = st.visit_id
     where v.deck = ${deck}
       and st.section not in (select section from deck_sections where deck = ${deck})
     order by st.section, v.started_at desc)
    order by idx`;
  return rows.map((r) => ({ section: r.section, idx: r.idx, label: r.label }));
}

export type Visit = {
  id: string;
  viewer: number; // 1, 2… in order of first visit
  startedAt: Date;
  activeMs: number;
  furthest: number;
  sectionCount: number;
  place: string;
  device: string;
};

export type ViewerAction = {
  at: Date;
  kind: "film_open" | "film_preview" | "contact" | "link" | "copy";
  target: string;
  section: string | null;
  viewer: number;
};

export async function linkDetail(id: string) {
  const sql = await db();
  if (!sql) return null;

  const visitRows = await sql`
    select id, viewer, started_at, active_ms, furthest, section_count, city, region, country, device, browser
    from deck_visits where link_id = ${id} order by started_at asc`;

  const viewerOrder = new Map<string, number>();
  for (const r of visitRows) if (!viewerOrder.has(r.viewer)) viewerOrder.set(r.viewer, viewerOrder.size + 1);

  const visits: Visit[] = visitRows
    .map((r) => ({
      id: r.id,
      viewer: viewerOrder.get(r.viewer) ?? 1,
      startedAt: r.started_at,
      activeMs: r.active_ms,
      furthest: r.furthest,
      sectionCount: r.section_count,
      place: placeName(r.city, r.region, r.country),
      device: [capitalise(r.device), r.browser].filter(Boolean).join(" · "),
    }))
    .reverse();

  const sectionRows = await sql`
    select st.section, sum(st.ms)::bigint as ms
    from deck_section_time st join deck_visits v on v.id = st.visit_id
    where v.link_id = ${id}
    group by st.section`;
  const msBySection = new Map(sectionRows.map((r) => [r.section as string, Number(r.ms)]));

  const filmRows = await sql`
    select f.film, max(f.watched_s)::int as watched, max(f.duration_s)::int as duration
    from deck_film_views f join deck_visits v on v.id = f.visit_id
    where v.link_id = ${id}
    group by f.film order by f.film`;

  const eventRows = await sql`
    select v.viewer, v.started_at + make_interval(secs => e.offset_ms / 1000.0) as at, e.kind, e.target, e.section
    from deck_events e join deck_visits v on v.id = e.visit_id
    where v.link_id = ${id}
    order by at desc
    limit 200`;

  return {
    visits,
    viewers: viewerOrder.size,
    msBySection,
    films: filmRows.map((r) => ({ film: r.film as string, watched: r.watched as number, duration: r.duration as number })),
    actions: eventRows.map(
      (r): ViewerAction => ({
        at: r.at,
        kind: r.kind,
        target: r.target,
        section: r.section,
        viewer: viewerOrder.get(r.viewer) ?? 1,
      }),
    ),
  };
}

/* ── One deck across every viewer ──────────────────────── */

export type FilmStat = { film: string; previewed: number; opened: number; played: number; avgShare: number | null };

export async function deckStats(deck: string) {
  const sql = await db();
  if (!sql) return null;

  // A viewer = one device on one client link, or one anonymous device per day
  const [totals] = await sql`
    with viewers as (
      select link_id, viewer, sum(active_ms) as ms
      from deck_visits where deck = ${deck}
      group by link_id, viewer
    )
    select
      (select count(*) from deck_links where deck = ${deck} and archived_at is null)::int as links,
      (select count(distinct link_id) from viewers)::int as opened,
      (select count(*) from viewers)::int as viewers,
      (select count(*) from viewers where link_id is null)::int as open_viewers,
      (select coalesce(avg(ms), 0) from viewers)::float as avg_ms`;

  // How far each viewer got (the furthest section index across their visits)
  const furthestRows = await sql`
    select max(furthest)::int as furthest
    from deck_visits where deck = ${deck}
    group by link_id, viewer`;

  const timeRows = await sql`
    select st.section,
      sum(st.ms)::float / nullif(count(distinct (coalesce(v.link_id, ''), v.viewer)), 0) as avg_ms
    from deck_section_time st
    join deck_visits v on v.id = st.visit_id
    where v.deck = ${deck}
    group by st.section`;

  const [film] = await sql`
    select count(distinct (coalesce(v.link_id, ''), v.viewer))::int as played,
      coalesce(avg(least(1, f.watched_s::float / nullif(f.duration_s, 0))), 0)::float as avg_share
    from deck_film_views f
    join deck_visits v on v.id = f.visit_id
    where v.deck = ${deck} and f.watched_s > 0`;

  // Per film: people who previewed it, opened it, and how much they watched
  const filmRows = await sql`
    with people as (
      select coalesce(v.link_id, '') || ':' || v.viewer as person, v.id as visit_id
      from deck_visits v where v.deck = ${deck}
    ),
    acts as (
      select e.target as film, e.kind, p.person
      from deck_events e join people p on p.visit_id = e.visit_id
      where e.kind in ('film_open', 'film_preview')
    ),
    watched as (
      select f.film, p.person, max(least(1, f.watched_s::float / nullif(f.duration_s, 0))) as share
      from deck_film_views f join people p on p.visit_id = f.visit_id
      where f.watched_s > 0
      group by f.film, p.person
    ),
    names as (select film from acts union select film from watched)
    select n.film,
      (select count(distinct person) from acts a where a.film = n.film and a.kind = 'film_preview')::int as previewed,
      (select count(distinct person) from acts a where a.film = n.film and a.kind = 'film_open')::int as opened,
      (select count(*) from watched w where w.film = n.film)::int as played,
      (select avg(share) from watched w where w.film = n.film)::float as avg_share
    from names n`;

  // Actions: the email button and links followed, by number of people
  const actionRows = await sql`
    select e.kind, e.target, count(distinct (coalesce(v.link_id, ''), v.viewer))::int as people
    from deck_events e join deck_visits v on v.id = e.visit_id
    where v.deck = ${deck} and e.kind in ('contact', 'link')
    group by e.kind, e.target
    order by people desc
    limit 12`;

  const films: FilmStat[] = filmRows
    .map((r) => ({
      film: r.film as string,
      previewed: r.previewed as number,
      opened: r.opened as number,
      played: r.played as number,
      avgShare: r.avg_share === null ? null : Number(r.avg_share),
    }))
    .sort((a, b) => b.opened + b.played - (a.opened + a.played) || b.previewed - a.previewed);

  return {
    links: totals.links as number,
    opened: totals.opened as number,
    viewers: totals.viewers as number,
    openViewers: totals.open_viewers as number,
    avgMs: totals.avg_ms as number,
    viewerFurthest: furthestRows.map((r) => r.furthest as number),
    avgMsBySection: new Map(timeRows.map((r) => [r.section as string, Number(r.avg_ms)])),
    filmPlayed: film.played as number,
    filmAvgShare: film.avg_share as number,
    films,
    emailed: actionRows.filter((r) => r.kind === "contact").reduce((n, r) => n + (r.people as number), 0),
    linksFollowed: actionRows
      .filter((r) => r.kind === "link")
      .map((r) => ({ target: r.target as string, people: r.people as number })),
  };
}

/** One line per deck for the dashboard's home: links sent, opened, average
    time, and how many people opened it without a client link. */
export async function deckSummaries() {
  const sql = await db();
  if (!sql) return [];
  const rows = await sql`
    with viewers as (
      select v.deck, v.link_id, v.viewer, sum(v.active_ms) as ms
      from deck_visits v
      left join deck_links l on l.id = v.link_id
      where l.archived_at is null
      group by v.deck, v.link_id, v.viewer
    ),
    decks as (
      select deck from deck_links where archived_at is null
      union select deck from viewers
    )
    select d.deck,
      (select count(*) from deck_links l where l.deck = d.deck and l.archived_at is null)::int as links,
      (select count(distinct link_id) from viewers vw where vw.deck = d.deck)::int as opened,
      (select count(*) from viewers vw where vw.deck = d.deck and vw.link_id is null)::int as open_viewers,
      (select coalesce(avg(ms), 0) from viewers vw where vw.deck = d.deck)::float as avg_ms
    from decks d`;
  return rows.map((r) => ({
    deck: r.deck as string,
    links: r.links as number,
    opened: r.opened as number,
    openViewers: r.open_viewers as number,
    avgMs: r.avg_ms as number,
  }));
}

/** Which sections hold this link's viewers longest (title and closing left out). */
export function topInterests(outline: Section[], msBySection: Map<string, number>, count = 3): string[] {
  const skip = new Set(["title", "gallery", "contact"]);
  return outline
    .filter((s) => !skip.has(s.section) && (msBySection.get(s.section) ?? 0) >= 3000)
    .sort((a, b) => (msBySection.get(b.section) ?? 0) - (msBySection.get(a.section) ?? 0))
    .slice(0, count)
    .map((s) => s.label);
}

/* ── Website ────────────────────────────────────────────── */

export type WebsiteStats = Awaited<ReturnType<typeof websiteStats>>;

export async function websiteStats(days: number) {
  const sql = await db();
  if (!sql) return null;

  const period = (offset: number) => sql`
    select count(distinct visitor)::int as visits,
      count(*)::int as views,
      coalesce(sum(duration_ms), 0)::bigint as ms
    from site_views
    where at >= now() - make_interval(days => ${days * (offset + 1)})
      and at < now() - make_interval(days => ${days * offset})`;

  const [[now], [before]] = await Promise.all([period(0), period(1)]);

  const daily = await sql`
    with days as (
      select generate_series(
        (now() at time zone ${TZ})::date - ${days - 1}::int,
        (now() at time zone ${TZ})::date,
        interval '1 day')::date as day
    )
    select to_char(d.day, 'YYYY-MM-DD') as day,
      count(distinct s.visitor)::int as visits,
      count(s.view_id)::int as views
    from days d
    left join site_views s on (s.at at time zone ${TZ})::date = d.day
    group by d.day order by d.day`;

  const since = sql`at >= now() - make_interval(days => ${days})`;

  const [pages, sources, countries, devices] = await Promise.all([
    sql`select path as name, count(*)::int as views, count(distinct visitor)::int as visits
        from site_views where ${since} group by path order by views desc limit 10`,
    // Where each visit started: its first page's referrer or campaign tag
    sql`with firsts as (
          select distinct on (visitor) visitor, coalesce(source, referrer) as src
          from site_views where ${since} order by visitor, at asc
        )
        select coalesce(src, 'Direct') as name, count(*)::int as visits
        from firsts group by 1 order by visits desc limit 8`,
    sql`select coalesce(country, '??') as name, count(distinct visitor)::int as visits
        from site_views where ${since} group by 1 order by visits desc limit 8`,
    sql`select device as name, count(distinct visitor)::int as visits
        from site_views where ${since} group by 1 order by visits desc`,
  ]);

  return {
    visits: now.visits as number,
    views: now.views as number,
    avgMsPerVisit: now.visits ? Number(now.ms) / now.visits : 0,
    prev: {
      visits: before.visits as number,
      views: before.views as number,
      avgMsPerVisit: before.visits ? Number(before.ms) / before.visits : 0,
    },
    daily: daily.map((r) => ({ day: r.day as string, visits: r.visits as number, views: r.views as number })),
    pages: pages.map((r) => ({ name: r.name as string, value: r.views as number })),
    sources: sources.map((r) => ({ name: r.name as string, value: r.visits as number })),
    countries: countries.map((r) => ({ name: r.name as string, value: r.visits as number })),
    devices: devices.map((r) => ({ name: r.name as string, value: r.visits as number })),
  };
}

/* ── Formatting helpers shared by the pages ─────────────── */

function capitalise(s: string | null): string {
  return s ? s[0].toUpperCase() + s.slice(1) : "";
}

const regionNames = typeof Intl !== "undefined" ? new Intl.DisplayNames(["en"], { type: "region" }) : null;

export function countryName(code: string | null): string {
  if (!code || code === "??") return "Unknown";
  try {
    return regionNames?.of(code) ?? code;
  } catch {
    return code;
  }
}

function placeName(city: string | null, region: string | null, country: string | null): string {
  if (!city && !country) return "Unknown location";
  if (country === "US") return [city, region].filter(Boolean).join(", ");
  return [city, countryName(country)].filter(Boolean).join(", ");
}
