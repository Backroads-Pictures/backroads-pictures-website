import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/auth";
import { deckOutline, getLink, linkDetail, topInterests, type ViewerAction } from "@/lib/analytics/queries";
import { deckTitle } from "@/lib/analytics/decks";
import { siteOrigin } from "@/lib/analytics/origin";
import { LINK_CODE } from "@/lib/analytics/request";
import CopyButton from "@/components/admin/CopyButton";
import { BarList, Card, PageTitle, Pill, Stat } from "@/components/admin/ui";
import { duration, percent, when } from "@/components/admin/format";
import { archiveLink } from "../../../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Client" };

/* One line per thing the viewer did, in plain words */
function describe(a: ViewerAction): string {
  switch (a.kind) {
    case "film_open":
      return `Opened the film ${a.target}`;
    case "film_preview":
      return `Watched the preview of ${a.target}`;
    case "contact":
      return `Clicked the email button (${a.target})`;
    case "link":
      return `Followed the “${a.target}” link`;
    case "copy":
      return `Copied “${a.target}”`;
  }
}

export default async function LinkPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  if (!LINK_CODE.test(id)) notFound();

  const link = await getLink(id);
  if (!link) notFound();
  const [detail, outline, origin] = await Promise.all([linkDetail(id), deckOutline(link.deck), siteOrigin()]);
  const url = `${origin}/d/${link.id}`;

  const visits = detail?.visits ?? [];
  const totalMs = visits.reduce((sum, v) => sum + v.activeMs, 0);
  const furthest = visits.reduce((max, v) => Math.max(max, v.furthest), -1);
  const sectionCount = visits.reduce((max, v) => Math.max(max, v.sectionCount), outline.length);
  const stoppedAt = outline.find((s) => s.idx === furthest)?.label;
  const films = detail?.films ?? [];
  const interests = detail ? topInterests(outline, detail.msBySection) : [];
  const actions = detail?.actions ?? [];
  const emailed = actions.some((a) => a.kind === "contact");
  const film = films[0];
  const filmStat =
    films.length === 0
      ? { value: "Not played" }
      : films.length > 1
        ? { value: `${films.length} played`, sub: "See Films watched below" }
        : {
            value: film.duration ? percent(Math.min(1, film.watched / film.duration)) : "Played",
            sub: film.duration ? `${duration(film.watched * 1000)} of ${duration(film.duration * 1000)}` : undefined,
          };

  const sectionRows = outline.map((s) => {
    const ms = detail?.msBySection.get(s.section) ?? 0;
    return {
      key: s.section,
      label: s.label,
      value: ms,
      display: ms ? duration(ms) : "Not reached",
      faded: ms === 0,
    };
  });

  return (
    <>
      <Link href="/admin" className="mb-6 inline-block text-[13px] font-medium text-brand-text-muted hover:text-brand-green">
        ← All links
      </Link>
      <PageTitle eyebrow={`${deckTitle(link.deck)} deck`} title={link.client}>
        {[link.contact, link.note].filter(Boolean).join(" · ") || null}
        <span className="block text-[13px]">
          Link made {when(link.createdAt)}
          {link.createdBy ? ` by ${link.createdBy.split("@")[0]}` : ""}
          {link.archivedAt ? " · Archived" : ""}
        </span>
      </PageTitle>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <code className="flex-1 truncate rounded-xl bg-brand-white/70 px-4 py-3 text-[14px] text-brand-green ring-1 ring-brand-green/10 font-[family-name:var(--font-mono)]">
          {url}
        </code>
        <CopyButton text={url} />
      </div>

      {visits.length === 0 ? (
        <Card>
          <p className="text-[15px] text-brand-green">Not opened yet.</p>
          <p className="mt-1 text-[14px] text-brand-text-muted">
            This page fills in as soon as {link.client} opens the link and spends a few seconds on the deck.
          </p>
        </Card>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              label="Visits"
              value={String(visits.length)}
              sub={detail && detail.viewers > 1 ? `${detail.viewers} people (link was shared)` : "1 person"}
            />
            <Stat label="Time spent" value={duration(totalMs)} sub={`Last viewed ${when(visits[0].startedAt)}`} />
            <Stat
              label="Got through"
              value={sectionCount ? percent((furthest + 1) / sectionCount) : "—"}
              sub={stoppedAt ? `Furthest: ${stoppedAt}` : undefined}
            />
            <Stat label={films.length > 1 ? "Films" : "Film watched"} value={filmStat.value} sub={filmStat.sub} />
          </div>

          {(interests.length > 0 || emailed) && (
            <div className="mb-6 flex flex-wrap items-center gap-2 rounded-2xl bg-brand-white/60 px-6 py-4 ring-1 ring-brand-green/[0.07]">
              {interests.length > 0 && (
                <>
                  <span className="mr-1 text-[13px] text-brand-text-muted">Spent the most time on</span>
                  {interests.map((label) => (
                    <Pill key={label} tone="good">
                      {label}
                    </Pill>
                  ))}
                </>
              )}
              {emailed && (
                <span className="ml-auto">
                  <Pill tone="new">Clicked the email button</Pill>
                </span>
              )}
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card title="Time on each section" note="In deck order, across all visits.">
              <BarList rows={sectionRows} empty="No sections recorded yet." />
            </Card>

            <Card title="Visits" note="Newest first. City and device are approximate.">
              <ul className="divide-y divide-brand-green/[0.07]">
                {visits.map((v) => {
                  const reached = v.sectionCount ? percent((v.furthest + 1) / v.sectionCount) : "—";
                  return (
                    <li key={v.id} className="py-3 first:pt-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-[14px] font-medium text-brand-green">{when(v.startedAt)}</p>
                        <p className="text-[14px] tabular-nums text-brand-green">{duration(v.activeMs)}</p>
                      </div>
                      <p className="mt-0.5 text-[13px] text-brand-text-muted">
                        {detail && detail.viewers > 1 ? `Person ${v.viewer} · ` : ""}
                        {v.place} · {v.device} · got through {reached}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <Card title="What they did" note="Films opened and previewed, buttons and links clicked. Newest first.">
              {actions.length === 0 ? (
                <p className="text-[14px] text-brand-text-muted">They read the deck without opening films or clicking anything.</p>
              ) : (
                <ul className="divide-y divide-brand-green/[0.07]">
                  {actions.map((a, i) => (
                    <li key={i} className="flex flex-col gap-0.5 py-2.5 first:pt-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                      <span className={`text-[14px] ${a.kind === "contact" ? "font-semibold text-brand-green" : "text-brand-green"}`}>
                        {describe(a)}
                      </span>
                      <span className="shrink-0 text-[12px] text-brand-text-muted">
                        {detail && detail.viewers > 1 ? `Person ${a.viewer} · ` : ""}
                        {when(a.at)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card title="Films watched" note="How far into each film they got.">
              {films.length === 0 ? (
                <p className="text-[14px] text-brand-text-muted">No films played yet.</p>
              ) : (
                <BarList
                  rows={films.map((f) => {
                    const share = f.duration ? Math.min(1, f.watched / f.duration) : 0;
                    return {
                      key: f.film,
                      label: f.film,
                      value: share,
                      display: f.duration ? percent(share) : duration(f.watched * 1000),
                      title: `${f.film}: ${duration(f.watched * 1000)}${f.duration ? ` of ${duration(f.duration * 1000)}` : ""}`,
                    };
                  })}
                  max={1}
                />
              )}
            </Card>
          </div>
        </>
      )}

      {!link.archivedAt && (
        <form action={archiveLink} className="mt-12">
          <input type="hidden" name="id" value={link.id} />
          <button type="submit" className="text-[13px] text-brand-text-muted hover:text-[#bc6c25]">
            Archive this link
          </button>
          <span className="ml-2 text-[13px] text-brand-text-muted/70">Stops the link working and hides it from the list.</span>
        </form>
      )}
    </>
  );
}
