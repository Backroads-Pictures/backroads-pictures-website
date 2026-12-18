import { db } from "@/lib/analytics/db";
import { CLIENT_ID, clientIp, deviceType, geo, hash, isBot, referrerHost, todayInNewYork } from "@/lib/analytics/request";
import { isTeamViewer } from "@/auth";

/*
 * POST /api/t/view — a page view from SiteAnalytics, sent when the page
 * opens ({ id, path, ref, src, ms: 0 }) and again with the time it was read
 * ({ id, path, ms }). The visitor is an anonymous code that changes daily;
 * the IP address itself is never stored.
 */

export const dynamic = "force-dynamic";

const noContent = () => new Response(null, { status: 204 });
const MAX_MS = 30 * 60 * 1000; // one page can't count for more than half an hour

export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  if (isBot(ua)) return noContent();

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(await request.text());
  } catch {
    return new Response(null, { status: 400 });
  }

  const id = typeof body.id === "string" ? body.id : "";
  const path = typeof body.path === "string" ? body.path.split("?")[0].slice(0, 200) : "";
  if (!CLIENT_ID.test(id) || !path.startsWith("/")) return new Response(null, { status: 400 });
  if (/^\/(admin|api|d\/)/.test(path)) return noContent();

  const ms =
    typeof body.ms === "number" && Number.isFinite(body.ms) ? Math.max(0, Math.min(Math.round(body.ms), MAX_MS)) : 0;

  const sql = await db().catch((err) => {
    console.error("Site analytics: database unavailable", err);
    return null;
  });
  if (!sql) return noContent();
  if (await isTeamViewer()) return noContent();

  const visitor = hash("site", todayInNewYork(), clientIp(request.headers), ua);
  const referrer = referrerHost(body.ref, request.headers.get("host"));
  const source = typeof body.src === "string" && body.src.trim() ? body.src.trim().toLowerCase().slice(0, 60) : null;

  try {
    await sql`
      insert into site_views (view_id, visitor, path, referrer, source, country, device, duration_ms)
      values (${id}, ${visitor}, ${path}, ${referrer}, ${source}, ${geo(request.headers).country},
              ${deviceType(ua)}, ${ms})
      on conflict (view_id) do update set
        duration_ms = greatest(site_views.duration_ms, excluded.duration_ms)
      where site_views.path = excluded.path`;
  } catch (err) {
    console.error("Site analytics: couldn't save a view", err);
    return new Response(null, { status: 500 });
  }

  return noContent();
}
