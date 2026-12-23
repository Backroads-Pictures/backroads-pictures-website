"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { EMAIL_PATTERN } from "@/lib/dispatch";
import LetterSwap from "@/components/fancy/LetterSwap";

/*
 * The Backroads Dispatch — a see-through newsletter popup that opens in the
 * centre of the screen once a visitor starts to scroll. Emails go to
 * /api/dispatch, which files them in the signups spreadsheet (see
 * src/lib/dispatch.ts). On joining, the form gives way to a thank-you line,
 * which lingers a moment and then fades away with the popup.
 *
 * It shows once per visitor: joining hides it for good, closing it hides it
 * for a month. It stays off the client decks, and steps aside while the Work
 * With Us reel plays full screen.
 */

const STORE_KEY = "brp-dispatch";
const SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_PX = 160;
/* After joining: how long the thank-you lingers, then how long it takes to fade */
const THANKS_HOLD_MS = 2600;
const FADE_MS = 900;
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  /* Open once the visitor starts to scroll */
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
    setTimeout(() => setGone(true), FADE_MS);
  };

  /* Keyboard: focus moves into the popup (without raising a phone keyboard),
     Tab stays inside it, Escape closes it */
  const open = shown && !gone && !offHere && !leaving && !held;
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    dialog.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close({ state: "dismissed", at: Date.now() });
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...dialog.querySelectorAll<HTMLElement>("button:not([disabled]), input:not([tabindex='-1'])")];
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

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
      setTimeout(() => close(null), THANKS_HOLD_MS);
    } catch {
      setStatus("error");
    }
  };

  if (!shown || gone || offHere) return null;
  const visible = !leaving && !held;
  const done = status === "done";

  return (
    <div
      className={`fixed inset-0 z-[45] flex items-center justify-center px-4 transition-opacity ease-out starting:opacity-0 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
      aria-hidden={!visible}
    >
      {/* A light veil over the page; clicking it closes the popup */}
      <div
        className="absolute inset-0 bg-black/25"
        onClick={() => close({ state: "dismissed", at: Date.now() })}
        aria-hidden
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dispatch-title"
        aria-describedby="dispatch-blurb"
        tabIndex={-1}
        className="relative w-full max-w-[30rem] overflow-hidden rounded-xl border px-6 pb-7 pt-9 text-center shadow-[0_24px_64px_-20px_rgba(0,0,0,0.55)] outline-none backdrop-blur-md backdrop-saturate-150 transition-transform duration-500 ease-out starting:translate-y-3 starting:scale-[0.98] md:px-10 md:pb-9 md:pt-11"
        // The popup itself takes focus only to hold it; it never shows the site's focus ring
        style={{ color: CREAM, borderColor: `${CREAM}33`, background: "rgba(30, 41, 19, 0.58)", outline: "none", borderRadius: 12 }}
      >
        <button
          type="button"
          onClick={() => close({ state: "dismissed", at: Date.now() })}
          tabIndex={visible && !done ? 0 : -1}
          aria-label="Close the newsletter signup"
          className={`tap-target absolute right-2 top-2 flex h-10 w-10 items-center justify-center text-[22px] leading-none transition-opacity duration-500 hover:opacity-100 ${
            done ? "pointer-events-none opacity-0" : "opacity-70"
          }`}
        >
          <span aria-hidden>&times;</span>
        </button>

        {/* The signup; on joining it fades out and the thank-you fades in in its place */}
        <div className="grid">
          <div
            className={`[grid-area:1/1] transition-opacity duration-500 ease-out ${done ? "pointer-events-none opacity-0" : "opacity-100"}`}
            aria-hidden={done}
          >
            <h2
              id="dispatch-title"
              className="text-[clamp(1.9rem,7vw,2.6rem)] leading-[0.92] [word-spacing:-0.04em] uppercase font-[family-name:var(--font-anzeigen)]"
            >
              The Backroads Dispatch
            </h2>
            <p id="dispatch-blurb" className="mx-auto mt-3 max-w-[22rem] text-[15px] leading-relaxed opacity-80">
              Occasional letters from the road. New films, field notes and introductions to the people we meet along the
              way.
              <br />
              We only write when we have something worth sharing.
            </p>

            <form onSubmit={submit} noValidate className="relative mx-auto mt-6 flex max-w-[22rem] items-end gap-3">
              <label htmlFor="dispatch-email" className="sr-only">
                Email
              </label>
              <input
                id="dispatch-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                placeholder="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "invalid" || status === "error") setStatus("idle");
                }}
                tabIndex={visible && !done ? 0 : -1}
                aria-invalid={status === "invalid"}
                aria-describedby="dispatch-note"
                className="min-w-0 flex-1 border-b bg-transparent py-2 text-left text-[16px] outline-none transition-colors placeholder:opacity-60 focus:border-current md:text-[15px]"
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
                disabled={status === "sending" || done}
                tabIndex={visible && !done ? 0 : -1}
                className="shrink-0 rounded-full border px-5 py-2 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors duration-300 hover:bg-[#e3d9c8] hover:text-[#2b3a1e] disabled:opacity-60"
                style={{ borderColor: `${CREAM}80` }}
              >
                {status === "sending" ? "Subscribing…" : <LetterSwap label="Subscribe" />}
              </button>
            </form>

            <p id="dispatch-note" aria-live="polite" className="mt-3 min-h-[1.25em] text-[12px] opacity-80">
              {status === "invalid" && "That email doesn’t look quite right."}
              {status === "error" && "That didn’t go through. Try once more?"}
            </p>
          </div>

          <p
            role="status"
            className={`[grid-area:1/1] flex items-center justify-center px-2 text-[clamp(1.6rem,5.5vw,2.1rem)] leading-snug italic font-[family-name:var(--font-garamond)] transition-opacity duration-700 ease-out ${
              done ? "opacity-100 delay-300" : "pointer-events-none opacity-0"
            }`}
          >
            {done && "Thank you for being a part of our collective."}
          </p>
        </div>
      </div>
    </div>
  );
}
