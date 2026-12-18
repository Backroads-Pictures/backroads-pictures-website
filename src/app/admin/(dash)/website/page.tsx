import Link from "next/link";
import { requireAdmin } from "@/auth";
import { countryName, websiteStats } from "@/lib/analytics/queries";
import DailyChart from "@/components/admin/DailyChart";
import { BarList, Card, PageTitle, Stat } from "@/components/admin/ui";
import { change, count, duration, percent } from "@/components/admin/format";

export const dynamic = "force-dynamic";
export const metadata = { title: "Website" };

const RANGES = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
];

/* "/work/dancing-warrior" → "Work / Dancing Warrior"; "/" → "Home" */
function pageName(path: string): string {
  if (path === "/") return "Home";
  return path
    .split("/")
    .filter(Boolean)
    .map((part) => part.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(" / ");
}

const DEVICE_NAMES: Record<string, string> = { phone: "Phone", desktop: "Computer", tablet: "Tablet" };

export default async function WebsitePage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requireAdmin();
  const { days: raw } = await searchParams;
  const days = RANGES.find((r) => String(r.days) === raw)?.days ?? 30;
  const stats = await websiteStats(days);

  const deviceTotal = stats?.devices.reduce((sum, d) => sum + d.value, 0) ?? 0;

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <PageTitle eyebrow="Website" title="Site traffic">
          Anonymous and cookie-free. A person counts as one visit per day. The team&rsquo;s own visits aren&rsquo;t counted.
        </PageTitle>
        <nav className="mb-10 flex self-start rounded-full bg-brand-green/[0.07] p-1 md:self-auto">
          {RANGES.map((r) => (
            <Link
              key={r.days}
              href={`/admin/website?days=${r.days}`}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium ${
                r.days === days ? "bg-brand-white text-brand-green shadow-[0_1px_2px_rgba(43,58,30,0.12)]" : "text-brand-text-muted hover:text-brand-green"
              }`}
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </div>

      {!stats || stats.views === 0 ? (
        <Card>
          <p className="text-[15px] text-brand-green">No visits recorded in the last {days} days yet.</p>
          <p className="mt-1 text-[14px] text-brand-text-muted">Numbers appear here as soon as people visit the published site.</p>
        </Card>
      ) : (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <Stat label="Visits" value={count(stats.visits)} delta={change(stats.visits, stats.prev.visits)} />
            <Stat label="Page views" value={count(stats.views)} delta={change(stats.views, stats.prev.views)} />
            <Stat
              label="Avg. time per visit"
              value={duration(stats.avgMsPerVisit)}
              delta={change(stats.avgMsPerVisit, stats.prev.avgMsPerVisit)}
            />
          </div>

          <Card title="Visits per day" className="mb-6">
            <DailyChart data={stats.daily} />
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Top pages" note="By page views.">
              <BarList
                rows={stats.pages.map((p) => ({
                  key: p.name,
                  label: pageName(p.name),
                  value: p.value,
                  display: count(p.value),
                  title: `${p.name}: ${p.value} views`,
                }))}
              />
            </Card>
            <Card title="Where visits came from" note="The site or campaign that sent them. Direct means typed in or bookmarked.">
              <BarList rows={stats.sources.map((s) => ({ key: s.name, label: s.name, value: s.value, display: count(s.value) }))} />
            </Card>
            <Card title="Countries">
              <BarList
                rows={stats.countries.map((c) => ({
                  key: c.name,
                  label: countryName(c.name),
                  value: c.value,
                  display: count(c.value),
                }))}
              />
            </Card>
            <Card title="Devices">
              <div className="grid grid-cols-3 gap-4">
                {["desktop", "phone", "tablet"].map((d) => {
                  const v = stats.devices.find((x) => x.name === d)?.value ?? 0;
                  return (
                    <div key={d}>
                      <p className="text-[13px] text-brand-text-muted">{DEVICE_NAMES[d]}</p>
                      <p className="mt-1 text-[28px] font-semibold tracking-tight tabular-nums text-brand-green">
                        {deviceTotal ? percent(v / deviceTotal) : "—"}
                      </p>
                      <p className="text-[13px] tabular-nums text-brand-text-muted">{count(v)} visits</p>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </>
      )}
    </>
  );
}
