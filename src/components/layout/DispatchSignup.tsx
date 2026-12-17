"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { EMAIL_PATTERN } from "@/lib/dispatch";

/*
 * The Backroads Dispatch — a see-through newsletter signup that rises in the
 * corner once a visitor starts to scroll. Emails go to /api/dispatch, which
 * files them in the signups spreadsheet (see src/lib/dispatch.ts).
 *
 * It shows once per visitor: joining hides it for good, closing it hides it
 * for a month. It stays off the client decks, and steps aside while the Work
 * With Us reel plays full screen.
 */

const STORE_KEY = "brp-dispatch";
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_PX = 160;
export const FULLSCREEN_REEL_EVENT = "brp:fullscreen-reel";

type Stored = { state: "joined" } | { state: "dismissed"; at: number };
type Status = "idle" | "sending" | "done" | "invalid" | "error";

function readStore(): Stored | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as Stored) : null;
  } catch {
    return null;
  }
}

function writeStore(value: Stored) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(value));
  } catch {
    /* private mode etc.: it just may show again next visit */
  }
}

function welcome() {
  const s = readStore();
  if (s?.state === "joined") return false;
  if (s?.state === "dismissed" && Date.now() - s.at < SNOOZE_MS) return false;
  return true;
}

const CREAM = "#e3d9c8";

export default function DispatchSignup() {
  const pathname = usePathname();
  const offHere = pathname === "/capabilities" || pathname.startsWith("/decks");

  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const [held, setHeld] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);

  /* Rise in once the visitor starts to scroll */
  useEffect(() => {
    if (offHere || shown) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (timer || window.scrollY < SHOW_AFTER_PX) return;
      window.removeEventListener("scroll", onScroll);
      if (!welcome()) return;
      timer = setTimeout(() => setShown(true), 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, [offHere, shown]);

  /* Step aside while the reel plays full screen */
  useEffect(() => {
    const onReel = (e: Event) => setHeld(Boolean((e as CustomEvent<boolean>).detail));
    window.addEventListener(FULLSCREEN_REEL_EVENT, onReel);
    return () => window.removeEventListener(FULLSCREEN_REEL_EVENT, onReel);
  }, []);

  const close = (remember: Stored | null) => {
    if (remember) writeStore(remember);
    setLeaving(true);
    setTimeout(() => setGone(true), 500);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setStatus("invalid");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/dispatch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, page: pathname, website: honeypot.current?.value ?? "" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      writeStore({ state: "joined" });
      setStatus("done");
      setTimeout(() => close(null), 4500);
    } catch {
      setStatus("error");
    }
  };

  if (!shown || gone || offHere) return null;
  const visible = !leaving && !held;

  return (
    <aside
      aria-label="The Backroads Dispatch newsletter"
      aria-hidden={!visible}
      onKeyDown={(e) => e.key === "Escape" && close({ state: "dismissed", at: Date.now() })}
      className={`fixed inset-x-3 bottom-3 z-[25] transition-[opacity,transform] duration-500 ease-out starting:translate-y-4 starting:opacity-0 md:inset-x-auto md:bottom-6 md:left-6 md:w-[24rem] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div
        className="relative overflow-hidden rounded-lg border p-5 pr-12 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.5)] backdrop-blur-md backdrop-saturate-150"
        style={{ color: CREAM, borderColor: `${CREAM}33`, background: "rgba(30, 41, 19, 0.58)" }}
      >
        <button
          type="button"
          onClick={() => close({ state: "dismissed", at: Date.now() })}
          tabIndex={visible ? 0 : -1}
          aria-label="Close the newsletter signup"
          className="tap-target absolute right-2 top-2 flex h-9 w-9 items-center justify-center text-[20px] leading-none opacity-70 transition-opacity hover:opacity-100"
        >
          <span aria-hidden>&times;</span>
        </button>

        <h2 className="text-[26px] leading-[0.95] [word-spacing:-0.04em] uppercase font-[family-name:var(--font-anzeigen)]">
          The Backroads Dispatch
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed opacity-80">
          Letters from the road: new films, field notes and the people we meet along the way. We only write when
          there&rsquo;s something worth sending.
        </p>

        {status === "done" ? (
          <p role="status" className="mt-4 text-[15px] italic font-[family-name:var(--font-garamond)]">
            You&rsquo;re on the list. See you out there.
          </p>
        ) : (
          <form onSubmit={submit} noValidate className="relative mt-4 flex items-end gap-3">
            <label htmlFor="dispatch-email" className="sr-only">
              Email
            </label>
            <input
              id="dispatch-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "invalid" || status === "error") setStatus("idle");
              }}
              tabIndex={visible ? 0 : -1}
              aria-invalid={status === "invalid"}
              aria-describedby="dispatch-note"
              className="min-w-0 flex-1 border-b bg-transparent py-2 text-[16px] md:text-[15px] outline-none transition-colors placeholder:opacity-60 focus:border-current"
              style={{ borderColor: `${CREAM}66`, color: CREAM }}
            />
            {/* Left empty by people; bots fill it in */}
            <input
              ref={honeypot}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="pointer-events-none absolute left-[-9999px] h-px w-px opacity-0"
            />
            <button
              type="submit"
              disabled={status === "sending"}
              tabIndex={visible ? 0 : -1}
              className="shrink-0 rounded-full border px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors duration-300 hover:bg-[#e3d9c8] hover:text-[#2b3a1e] disabled:opacity-60"
              style={{ borderColor: `${CREAM}80` }}
            >
              {status === "sending" ? "Joining…" : "Join"}
            </button>
          </form>
        )}

        <p id="dispatch-note" aria-live="polite" className="mt-2 min-h-[1em] text-[12px] opacity-80">
          {status === "invalid" && "That email doesn’t look quite right."}
          {status === "error" && "That didn’t go through. Try once more?"}
        </p>
      </div>
    </aside>
  );
}
