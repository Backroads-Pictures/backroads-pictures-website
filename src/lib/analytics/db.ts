import postgres from "postgres";

/*
 * Database for deck tracking and website analytics.
 *
 * Uses the Postgres database connected in Vercel (Storage → Neon). Vercel puts
 * its address in DATABASE_URL (or POSTGRES_URL). Without one, tracking quietly
 * does nothing and the dashboard says the database isn't connected yet.
 *
 * The tables are created on first use, so there's no separate setup step.
 */

type Sql = ReturnType<typeof postgres>;

const store = globalThis as unknown as {
  __brpSql?: Sql;
  __brpSchema?: Promise<void>;
};

function databaseUrl(): string | undefined {
  return process.env.DATABASE_URL || process.env.POSTGRES_URL || undefined;
}

/* Neon's addresses can carry options only other drivers understand (such as
   channel_binding); postgres.js would pass them to the server, which refuses
   them. Keep the ones it handles. */
const KEEP_OPTIONS = new Set(["sslmode", "options", "application_name"]);

function cleanUrl(raw: string): string {
  try {
    const url = new URL(raw);
    for (const key of Array.from(url.searchParams.keys())) {
      if (!KEEP_OPTIONS.has(key)) url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return raw;
  }
}

export function hasDatabase(): boolean {
  return Boolean(databaseUrl());
}

/** The database, ready to use, or null when none is connected. */
export async function db(): Promise<Sql | null> {
  const url = databaseUrl();
  if (!url) return null;
  if (!store.__brpSql) {
    store.__brpSql = postgres(cleanUrl(url), {
      max: 3,
      idle_timeout: 20,
      connect_timeout: 10,
      // Neon's pooled address runs through PgBouncer, which can't keep prepared statements
      prepare: false,
      onnotice: () => {},
    });
  }
  const sql = store.__brpSql;
  if (!store.__brpSchema) {
    store.__brpSchema = createSchema(sql).catch((err) => {
      store.__brpSchema = undefined;
      throw err;
    });
  }
  await store.__brpSchema;
  return sql;
}

/* One lock so two servers starting at once don't both create the tables */
const SCHEMA_LOCK = 7240512;

const SCHEMA = `
create table if not exists deck_links (
  id text primary key,
  deck text not null,
  client text not null,
  contact text,
  note text,
  created_by text,
  created_at timestamptz not null default now(),
  archived_at timestamptz
);

create table if not exists deck_visits (
  id text primary key,
  link_id text references deck_links(id) on delete cascade,
  deck text,
  viewer text not null,
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  active_ms integer not null default 0,
  furthest integer not null default 0,
  section_count integer not null default 0,
  city text,
  region text,
  country text,
  device text,
  browser text
);
create index if not exists deck_visits_link_idx on deck_visits (link_id, started_at desc);
-- Visits without a client link (link_id empty) are kept per deck
alter table deck_visits add column if not exists deck text;
alter table deck_visits alter column link_id drop not null;
update deck_visits v set deck = l.deck from deck_links l where v.link_id = l.id and v.deck is null;
create index if not exists deck_visits_deck_idx on deck_visits (deck, started_at desc);

create table if not exists deck_section_time (
  visit_id text not null references deck_visits(id) on delete cascade,
  section text not null,
  idx integer not null,
  label text not null,
  ms integer not null default 0,
  primary key (visit_id, section)
);

create table if not exists deck_film_views (
  visit_id text not null references deck_visits(id) on delete cascade,
  film text not null,
  watched_s integer not null default 0,
  duration_s integer not null default 0,
  primary key (visit_id, film)
);

-- What a viewer did: films previewed or opened, the email button, links, copies
create table if not exists deck_events (
  visit_id text not null references deck_visits(id) on delete cascade,
  seq integer not null,
  offset_ms integer not null default 0,
  kind text not null,
  target text not null,
  section text,
  primary key (visit_id, seq)
);

create table if not exists deck_sections (
  deck text not null,
  section text not null,
  idx integer not null,
  label text not null,
  updated_at timestamptz not null default now(),
  primary key (deck, section)
);

create table if not exists site_views (
  view_id text primary key,
  at timestamptz not null default now(),
  visitor text not null,
  path text not null,
  referrer text,
  source text,
  country text,
  device text,
  duration_ms integer not null default 0
);
create index if not exists site_views_at_idx on site_views (at);
`;

async function createSchema(sql: Sql): Promise<void> {
  await sql.begin(async (transaction) => {
    const tx = transaction as unknown as Sql;
    await tx`select pg_advisory_xact_lock(${SCHEMA_LOCK})`;
    await tx.unsafe(SCHEMA);
  });
}
