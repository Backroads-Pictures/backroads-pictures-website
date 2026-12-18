"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, signIn, signOut } from "@/auth";
import { db } from "@/lib/analytics/db";
import { findDeck } from "@/lib/analytics/decks";
import { LINK_CODE, newLinkCode } from "@/lib/analytics/request";
import { siteOrigin } from "@/lib/analytics/origin";

export type NewLinkState =
  | { ok: true; url: string; client: string; deck: string }
  | { ok: false; error: string }
  | null;

export async function createLink(_prev: NewLinkState, form: FormData): Promise<NewLinkState> {
  const admin = await requireAdmin();
  const deck = String(form.get("deck") ?? "");
  const client = String(form.get("client") ?? "").trim().slice(0, 120);
  const contact = String(form.get("contact") ?? "").trim().slice(0, 200) || null;
  const note = String(form.get("note") ?? "").trim().slice(0, 500) || null;

  const found = findDeck(deck);
  if (!found) return { ok: false, error: "Pick a deck." };
  if (!client) return { ok: false, error: "Add the client's name." };

  const sql = await db();
  if (!sql) return { ok: false, error: "The database isn't connected yet, so links can't be saved." };

  for (let attempt = 0; attempt < 5; attempt++) {
    const code = newLinkCode();
    try {
      await sql`
        insert into deck_links (id, deck, client, contact, note, created_by)
        values (${code}, ${deck}, ${client}, ${contact}, ${note}, ${admin.email})`;
      revalidatePath("/admin");
      return { ok: true, url: `${await siteOrigin()}/d/${code}`, client, deck: found.title };
    } catch (err) {
      // The same code twice is very unlikely; try another
      if ((err as { code?: string }).code === "23505") continue;
      console.error("Dashboard: couldn't save a new link", err);
      return { ok: false, error: "Something went wrong saving the link. Try again." };
    }
  }
  return { ok: false, error: "Something went wrong saving the link. Try again." };
}

export async function archiveLink(form: FormData): Promise<void> {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!LINK_CODE.test(id)) return;
  const sql = await db();
  if (!sql) return;
  await sql`update deck_links set archived_at = now() where id = ${id}`;
  revalidatePath("/admin");
  redirect("/admin");
}

export async function signInWithGoogle(): Promise<void> {
  await signIn("google", { redirectTo: "/admin" });
}

export async function signOutOfDashboard(): Promise<void> {
  await signOut({ redirectTo: "/admin/sign-in" });
}
