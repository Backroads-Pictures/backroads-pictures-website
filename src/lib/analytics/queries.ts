import { db } from "@/lib/analytics/db";
import { TZ } from "@/lib/analytics/request";

/*
 * What the dashboard reads. Every number on it comes from one of these.
 *
 * A "viewer" is one device opening one client link (a forwarded link shows
 * up as a second viewer). A section counts as "reached" when the viewer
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
      max(case when v.section_count > 0 then (v.furthest + 1)::float / v.section_count end) as reached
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
     join deck_links l on l.id = v.link_id
     where l.deck = ${deck}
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

  return {
    visits,
    viewers: viewerOrder.size,
    msBySection,
    films: filmRows.map((r) => ({ film: r.film as string, watched: r.watched as number, duration: r.duration as number })),
  };
}

/* ── One deck across every client ──────────────────────── */

export async function deckStats(deck: string) {
  const sql = await db();
  if (!sql) return null;

  const [totals] = await sql`
    with viewers as (
      select v.link_id, v.viewer, max(v.furthest) as furthest, sum(v.active_ms) as ms
      from deck_visits v join deck_links l on l.id = v.link_id
      where l.deck = ${deck}
      group by v.link_id, v.viewer
    )
    select
      (select count(*) from deck_links where deck = ${deck} and archived_at is null)::int as links,
      (select count(distinct link_id) from viewers)::int as opened,
      (select count(*) from viewers)::int as viewers,
      (select coalesce(avg(ms), 0) from viewers)::float as avg_ms`;

  // How far each viewer got (the furthest section index across their visits)
  const furthestRows = await sql`
    select max(v.furthest)::int as furthest
    from deck_visits v join deck_links l on l.id = v.link_id
    where l.deck = ${deck}
    group by v.link_id, v.viewer`;

  const timeRows = await sql`
    select st.section,
      sum(st.ms)::float / nullif(count(distinct (v.link_id, v.viewer)), 0) as avg_ms
    from deck_section_time st
    join deck_visits v on v.id = st.visit_id
    join deck_links l on l.id = v.link_id
    where l.deck = ${deck}
    group by st.section`;

  const [film] = await sql`
    select count(distinct (v.link_id, v.viewer))::int as played,
      coalesce(avg(least(1, f.watched_s::float / nullif(f.duration_s, 0))), 0)::float as avg_share
    from deck_film_views f
    join deck_visits v on v.id = f.visit_id
    join deck_links l on l.id = v.link_id
    where l.deck = ${deck} and f.watched_s > 0`;

  return {
    links: totals.links as number,
    opened: totals.opened as number,
    viewers: totals.viewers as number,
    avgMs: totals.avg_ms as number,
    viewerFurthest: furthestRows.map((r) => r.furthest as number),
    avgMsBySection: new Map(timeRows.map((r) => [r.section as string, Number(r.avg_ms)])),
    filmPlayed: film.played as number,
    filmAvgShare: film.avg_share as number,
  };
}

/** One line per deck for the dashboard's home: links sent, opened, average time. */
export async function deckSummaries() {
  const sql = await db();
  if (!sql) return [];
  const rows = await sql`
    with viewers as (
      select l.deck, v.link_id, v.viewer, sum(v.active_ms) as ms
      from deck_visits v join deck_links l on l.id = v.link_id
      where l.archived_at is null
      group by l.deck, v.link_id, v.viewer
    )
    select l.deck,
      count(distinct l.id)::int as links,
      count(distinct vw.link_id)::int as opened,
      coalesce(avg(vw.ms), 0)::float as avg_ms
    from deck_links l left join viewers vw on vw.link_id = l.id
    where l.archived_at is null
    group by l.deck`;
  return rows.map((r) => ({
    deck: r.deck as string,
    links: r.links as number,
    opened: r.opened as number,
    avgMs: r.avg_ms as number,
  }));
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
