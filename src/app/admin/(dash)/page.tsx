import Link from "next/link";
import { requireAdmin } from "@/auth";
import { deckSummaries, listLinks } from "@/lib/analytics/queries";
import { deckTitle, trackedDecks } from "@/lib/analytics/decks";
import { siteOrigin } from "@/lib/analytics/origin";
import NewLinkForm from "@/components/admin/NewLinkForm";
import CopyButton from "@/components/admin/CopyButton";
import { Card, PageTitle, Pill } from "@/components/admin/ui";
import { duration, percent, when } from "@/components/admin/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Decks" };

export default async function DecksHome() {
  await requireAdmin();
  const [links, summaries, origin] = await Promise.all([listLinks(), deckSummaries(), siteOrigin()]);
  const decks = trackedDecks();

  return (
    <>
      <PageTitle eyebrow="Decks" title="Client links">
        Make a link for each client, send it, and see what they read.
      </PageTitle>

      <div className="mb-10">
        <NewLinkForm decks={decks.map((d) => ({ id: d.id, title: d.title }))} />
      </div>

      {/* One card per deck that has links */}
      {summaries.length > 0 && (
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {summaries
            .sort((a, b) => b.links - a.links)
            .map((s) => (
              <Link
                key={s.deck}
                href={`/admin/decks/${s.deck}`}
                className="group rounded-2xl bg-brand-white/60 px-6 py-5 ring-1 ring-brand-green/[0.07] transition hover:ring-brand-green/20"
              >
                <p className="text-[13px] text-brand-text-muted">Deck</p>
                <p className="mt-0.5 text-2xl text-brand-green font-[family-name:var(--font-garamond)]">{deckTitle(s.deck)}</p>
                <p className="mt-3 text-[14px] text-brand-green">
                  <span className="font-semibold tabular-nums">
                    {s.opened} of {s.links}
                  </span>{" "}
                  links opened
                  {(s.opened > 0 || s.openViewers > 0) && (
                    <>
                      {" · "}
                      <span className="font-semibold tabular-nums">{duration(s.avgMs)}</span> avg. time
                    </>
                  )}
                </p>
                {s.openViewers > 0 && (
                  <p className="mt-1 text-[13px] text-brand-text-muted">
                    +{s.openViewers} {s.openViewers === 1 ? "person" : "people"} without a client link
                  </p>
                )}
                <p className="mt-3 text-[13px] font-medium text-brand-green/70 group-hover:text-brand-green">See where people stop →</p>
              </Link>
            ))}
        </div>
      )}

      <Card title="All links" note="Newest activity first. Click a client for the full picture.">
        {links.length === 0 ? (
          <p className="text-[14px] text-brand-text-muted">No links yet. Make one above to get started.</p>
        ) : (
          <div className="-mx-2 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-[14px]">
              <thead>
                <tr className="text-[12px] text-brand-text-muted">
                  <th className="px-2 pb-3 font-normal">Client</th>
                  <th className="px-2 pb-3 font-normal">Deck</th>
                  <th className="px-2 pb-3 font-normal">Status</th>
                  <th className="px-2 pb-3 text-right font-normal">Time spent</th>
                  <th className="px-2 pb-3 text-right font-normal">Got through</th>
                  <th className="px-2 pb-3 font-normal">Last viewed</th>
                  <th className="px-2 pb-3" />
                </tr>
              </thead>
              <tbody>
                {links.map((l) => (
                  <tr key={l.id} className="border-t border-brand-green/[0.07] align-middle">
                    <td className="px-2 py-3">
                      <Link href={`/admin/links/${l.id}`} className="font-medium text-brand-green hover:underline underline-offset-4">
                        {l.client}
                      </Link>
                      {l.contact && <p className="text-[12px] text-brand-text-muted">{l.contact}</p>}
                    </td>
                    <td className="px-2 py-3 text-brand-green">{deckTitle(l.deck)}</td>
                    <td className="px-2 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {l.visits === 0 ? (
                          <Pill>Not opened</Pill>
                        ) : (
                          <Pill tone="good">
                            Opened{l.visits > 1 ? ` ${l.visits}×` : ""}
                            {l.viewers > 1 ? ` · ${l.viewers} people` : ""}
                          </Pill>
                        )}
                        {l.filmsOpened > 0 && (
                          <Pill>
                            {l.filmsOpened} {l.filmsOpened === 1 ? "film" : "films"} opened
                          </Pill>
                        )}
                        {l.emailed && <Pill tone="new">Clicked email</Pill>}
                      </div>
                    </td>
                    <td className="px-2 py-3 text-right tabular-nums text-brand-green">{l.visits ? duration(l.totalMs) : "—"}</td>
                    <td className="px-2 py-3 text-right tabular-nums text-brand-green">
                      {l.reachedShare !== null ? percent(l.reachedShare) : "—"}
                    </td>
                    <td className="px-2 py-3 text-brand-text-muted">{l.lastSeen ? when(l.lastSeen) : `Sent ${when(l.createdAt, false)}`}</td>
                    <td className="px-2 py-3 text-right">
                      <CopyButton text={`${origin}/d/${l.id}`} label="Copy" className="!px-3 !py-1.5 !text-[12px]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
