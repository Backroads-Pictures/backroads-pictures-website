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
        How every client who opened this deck read it.{" "}
        <a href={deck.path} target="_blank" rel="noopener noreferrer" className="font-medium text-brand-green underline underline-offset-4">
          Open the deck
        </a>
      </PageTitle>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Links" value={String(stats?.links ?? 0)} sub={`${stats?.opened ?? 0} opened`} />
        <Stat label="People who viewed" value={String(viewers)} />
        <Stat label="Avg. time per person" value={viewers ? duration(stats?.avgMs ?? 0) : "—"} />
        <Stat
          label={id === "capabilities" ? "Played a film" : "Played the film"}
          value={viewers ? percent((stats?.filmPlayed ?? 0) / viewers) : "—"}
          sub={stats?.filmPlayed ? `Watched ${percent(stats.filmAvgShare)} on average` : undefined}
        />
      </div>

      {viewers === 0 ? (
        <Card>
          <p className="text-[15px] text-brand-green">No one has opened this deck from a client link yet.</p>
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
