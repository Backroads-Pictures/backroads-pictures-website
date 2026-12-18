import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/auth";
import { deckOutline, deckStats, listLinks } from "@/lib/analytics/queries";
import { findDeck } from "@/lib/analytics/decks";
import { BarList, Card, PageTitle, Stat } from "@/components/admin/ui";
import { duration, percent, when } from "@/components/admin/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Deck" };

export default async function DeckPage({ params }: { params: Promise<{ deck: string }> }) {
  await requireAdmin();
  const { deck: id } = await params;
  const deck = findDeck(id);
  if (!deck) notFound();

  const [stats, outline, links] = await Promise.all([deckStats(id), deckOutline(id), listLinks(id)]);
  const viewers = stats?.viewers ?? 0;

  // Share of viewers who reached each section
  const reach = outline.map((s) => ({
    ...s,
    reached: stats ? stats.viewerFurthest.filter((f) => f >= s.idx).length : 0,
  }));

  // The biggest fall between one section and the next: where we lose people
  let drop: { from: string; to: string; lost: number } | null = null;
  for (let i = 1; i < reach.length; i++) {
    const lost = viewers ? (reach[i - 1].reached - reach[i].reached) / viewers : 0;
    if (lost > 0 && (!drop || lost > drop.lost)) drop = { from: reach[i - 1].label, to: reach[i].label, lost };
  }

  const reachRows = reach.map((s) => ({
    key: s.section,
    label: s.label,
    value: s.reached,
    display: viewers ? percent(s.reached / viewers) : "—",
    highlight: drop !== null && s.label === drop.to,
    title: `${s.label}: ${s.reached} of ${viewers} viewers`,
  }));

  const timeRows = outline.map((s) => {
    const ms = stats?.avgMsBySection.get(s.section) ?? 0;
    return { key: s.section, label: s.label, value: ms, display: ms ? duration(ms) : "—", faded: ms === 0 };
  });

  return (
    <>
      <Link href="/admin" className="mb-6 inline-block text-[13px] font-medium text-brand-text-muted hover:text-brand-green">
        ← All links
      </Link>
      <PageTitle eyebrow="Deck" title={deck.title}>
        How everyone who opened this deck read it, from client links and the plain address.{" "}
        <a href={deck.path} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-green underline underline-offset-4">
          Open the deck
        </a>
      </PageTitle>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Links" value={String(stats?.links ?? 0)} sub={`${stats?.opened ?? 0} opened`} />
        <Stat
          label="People who viewed"
          value={String(viewers)}
          sub={
            stats?.openViewers
              ? `${viewers - stats.openViewers} from client links · ${stats.openViewers} without`
              : undefined
          }
        />
        <Stat label="Avg. time per person" value={viewers ? duration(stats?.avgMs ?? 0) : "—"} />
        <Stat
          label={id === "capabilities" ? "Played a film" : "Played the film"}
          value={viewers ? percent((stats?.filmPlayed ?? 0) / viewers) : "—"}
          sub={stats?.filmPlayed ? `Watched ${percent(stats.filmAvgShare)} on average` : undefined}
        />
      </div>

      {viewers === 0 ? (
        <Card>
          <p className="text-[15px] text-brand-green">No one has opened this deck yet.</p>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card
            title="Where people stop"
            note={
              drop
                ? `Biggest drop: ${percent(drop.lost)} of people leave after “${drop.from}”, before “${drop.to}”.`
                : "Share of people who reached each section."
            }
          >
            <BarList rows={reachRows} max={viewers} />
          </Card>
          <Card title="Average time on each section" note="Among people who reached it.">
            <BarList rows={timeRows} />
          </Card>
        </div>
      )}

      {stats && (stats.films.length > 0 || stats.emailed > 0 || stats.linksFollowed.length > 0) && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Card title="Films" note="People who previewed each film (hovering its card), opened it, and how much they watched on average.">
            {stats.films.length === 0 ? (
              <p className="text-[14px] text-brand-text-muted">No films opened or previewed yet.</p>
            ) : (
              <div className="-mx-2 overflow-x-auto">
                <table className="w-full min-w-[440px] text-left text-[14px]">
                  <thead>
                    <tr className="text-[12px] text-brand-text-muted">
                      <th className="px-2 pb-3 font-normal">Film</th>
                      <th className="px-2 pb-3 text-right font-normal">Previewed</th>
                      <th className="px-2 pb-3 text-right font-normal">Opened</th>
                      <th className="px-2 pb-3 text-right font-normal">Avg. watched</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.films.map((f) => (
                      <tr key={f.film} className="border-t border-brand-green/[0.07]">
                        <td className="px-2 py-2.5 text-brand-green">{f.film}</td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-brand-green">{f.previewed || "—"}</td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-brand-green">{f.opened || "—"}</td>
                        <td className="px-2 py-2.5 text-right tabular-nums text-brand-green">
                          {f.avgShare !== null ? percent(f.avgShare) : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          <Card title="What people clicked" note="By number of people.">
            <div className="mb-5">
              <p className="text-[13px] text-brand-text-muted">Clicked the email button</p>
              <p className="mt-1 text-[28px] font-semibold tracking-tight tabular-nums text-brand-green">
                {stats.emailed} {stats.emailed === 1 ? "person" : "people"}
              </p>
            </div>
            <BarList
              rows={stats.linksFollowed.map((l) => ({
                key: l.target,
                label: l.target,
                value: l.people,
                display: String(l.people),
              }))}
              empty="No links followed yet."
            />
          </Card>
        </div>
      )}

      {links.length > 0 && (
        <Card title="Clients" className="mt-6">
          <ul className="divide-y divide-brand-green/[0.07]">
            {links.map((l) => (
              <li key={l.id}>
                <Link href={`/admin/links/${l.id}`} className="flex flex-col gap-0.5 py-3 hover:opacity-80 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <span className="text-[14px] font-medium text-brand-green">{l.client}</span>
                  <span className="text-[13px] text-brand-text-muted">
                    {l.visits
                      ? `${duration(l.totalMs)} · got through ${l.reachedShare !== null ? percent(l.reachedShare) : "—"} · ${when(l.lastSeen)}`
                      : "Not opened"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </>
  );
}
