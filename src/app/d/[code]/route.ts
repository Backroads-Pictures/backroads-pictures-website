import { NextResponse } from "next/server";
import { db } from "@/lib/analytics/db";
import { findDeck } from "@/lib/analytics/decks";
import { LINK_CODE } from "@/lib/analytics/request";

/*
 * GET /d/k7m2qx — a client's deck link. Opens the deck with the link's code
 * added (?l=k7m2qx) so DeckTracker knows whose visit it is. Opening the link
 * alone records nothing: email scanners that check links never run the page.
 * Unknown or archived links go to the home page.
 */

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const home = new URL("/", request.url);

  if (!LINK_CODE.test(code)) return NextResponse.redirect(home);

  const sql = await db().catch(() => null);
  if (!sql) return NextResponse.redirect(home);

  const [link] = await sql`select deck from deck_links where id = ${code} and archived_at is null`;
  const deck = link ? findDeck(link.deck as string) : undefined;
  if (!deck) return NextResponse.redirect(home);

  const target = new URL(deck.path, request.url);
  target.searchParams.set("l", code);
  const res = NextResponse.redirect(target, 307);
  res.headers.set("Cache-Control", "no-store");
  res.headers.set("X-Robots-Tag", "noindex");
  return res;
}
