"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { campaignId, type ImpactCampaign, type ImpactPlace } from "@/data/impact";
import NumberTicker from "@/components/fancy/NumberTicker";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";
import LetterSwap from "@/components/fancy/LetterSwap";
import { isVimeoThumb, vimeoThumbLoader } from "@/lib/imageLoaders";

/*
 * The films and their campaigns as an index, like a photographer's archive of
 * contact sheets: one row per film (number, title, place and its coordinates,
 * year, issue) with a strip of frames on the right. Moving across a row picks
 * out the frame nearest the pointer; a small tag follows the pointer. Click a
 * row to open the film's campaign beneath it; one open at a time.
 * After the Archivio index on cristinagottardi.com/paparazza.
 *
 * Clicking a place on the globe opens its row here (the "impact:open" event,
 * or the address's #campaign-… on arrival).
 */

const anzeigen = "font-[family-name:var(--font-anzeigen)]";
const garamond = "font-[family-name:var(--font-garamond)]";
const mono = "text-[11px] uppercase tracking-[0.12em]";

/* 0.3, 36.9 → 00°18′N 36°54′E */
function dms(lat: number, lng: number) {
  const part = (v: number, pos: string, neg: string, pad: number) => {
    const a = Math.abs(v);
    const d = Math.floor(a);
    const m = Math.round((a - d) * 60);
    return `${String(d).padStart(pad, "0")}°${String(m).padStart(2, "0")}′${v >= 0 ? pos : neg}`;
  };
  return `${part(lat, "N", "S", 2)} ${part(lng, "E", "W", 2)}`;
}

function where(film: string, places: ImpactPlace[]) {
  const here = places.filter((p) => p.film === film);
  if (here.length === 1) return dms(here[0].lat, here[0].lng);
  if (here.length > 1) return `${here.length} places`;
  return "";
}

function Still({ src, className, sizes }: { src: string; className?: string; sizes: string }) {
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={sizes}
      className={className ?? "object-cover"}
      {...(isVimeoThumb(src) ? { loader: vimeoThumbLoader } : {})}
    />
  );
}

function Row({
  c,
  i,
  open,
  onToggle,
  places,
  sans,
}: {
  c: ImpactCampaign;
  i: number;
  open: boolean;
  onToggle: () => void;
  places: ImpactPlace[];
  sans?: boolean;
}) {
  // Titles in Garamond, or in the sans (Impact v2)
  const face = sans ? "font-medium tracking-[-0.03em]" : garamond;
  const reduce = useReducedMotion();
  const strip = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const id = campaignId(c.film);

  // The frame nearest the pointer, across the whole row
  const pick = (x: number) => {
    const frames = strip.current?.children;
    if (!frames?.length) return;
    let best = 0;
    let dist = Infinity;
    for (let k = 0; k < frames.length; k++) {
      const r = frames[k].getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - x);
      if (d < dist) {
        dist = d;
        best = k;
      }
    }
    setActive(best);
  };

  return (
    <li id={id} className="scroll-mt-24 border-b border-brand-green/15">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          onPointerMove={(e) => e.pointerType === "mouse" && pick(e.clientX)}
          onPointerLeave={() => setActive(null)}
          data-no-cursor-grow
          className="group grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-6 gap-y-4 py-5 text-left md:grid-cols-[2.5rem_minmax(0,15rem)_minmax(0,11rem)_4.5rem_minmax(0,9rem)_minmax(0,1fr)] md:items-center md:py-4 lg:grid-cols-[3rem_minmax(0,19rem)_minmax(0,12rem)_5rem_minmax(0,10rem)_minmax(0,1fr)]"
        >
          <span className={`${mono} hidden text-brand-text-muted md:block`}>{String(i + 1).padStart(2, "0")}</span>
          <span className="flex items-baseline justify-between gap-4 md:block">
            <span
              className={`text-[clamp(1.6rem,2.4vw,2.25rem)] leading-none text-brand-green transition-colors duration-300 group-hover:text-[#606c38] ${face}`}
            >
              {c.film}
            </span>
            <span className={`${mono} shrink-0 text-brand-text-muted md:hidden`}>{c.year}</span>
          </span>
          <span className="hidden md:block">
            <span className={`${mono} block text-brand-green`}>{c.place.split(",")[0]}</span>
            <span className={`${mono} mt-1 block text-[10px] text-brand-text-muted`}>{where(c.film, places)}</span>
          </span>
          <span className={`${mono} hidden text-brand-green md:block`}>{c.year}</span>
          <span className={`${mono} hidden text-brand-text-muted md:block`}>{c.issue}</span>

          {/* The contact strip */}
          <motion.span
            ref={strip}
            className="flex justify-start gap-1 overflow-hidden md:justify-end"
            initial={reduce ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ staggerChildren: 0.06, staggerDirection: -1 }}
          >
            {c.stills.map((src, k) => (
              <motion.span
                key={src}
                variants={{ hidden: { opacity: 0, x: 14 }, shown: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`relative aspect-[3/2] h-12 shrink-0 overflow-hidden bg-brand-card outline-offset-2 transition-[outline-color,transform] duration-200 sm:h-14 md:h-[clamp(3.25rem,4.2vw,4.5rem)] ${
                  active === k ? "z-[1] scale-[1.06] outline outline-1 outline-brand-green" : "outline outline-1 outline-transparent"
                } ${k > 3 ? "hidden sm:block" : ""}`}
              >
                <Still src={src} sizes="(max-width: 767px) 90px, 120px" />
              </motion.span>
            ))}
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-label={`${c.film}: the campaign`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-6 pb-10 pt-2 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:pb-14 md:pl-[calc(2.5rem+1.5rem)] lg:pl-[calc(3rem+1.5rem)]">
              <Link href={c.watch} className="group/img relative block aspect-video overflow-hidden bg-brand-card" tabIndex={-1}>
                <Image
                  src={c.image}
                  alt={c.imageAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
                  style={c.imagePosition ? { objectPosition: c.imagePosition } : undefined}
                  {...(isVimeoThumb(c.image) ? { loader: vimeoThumbLoader } : {})}
                />
              </Link>
              <div className="flex flex-col">
                <p className={`${mono} text-brand-text-muted`}>
                  {c.place}
                  {c.partner && <> · with {c.partner}</>}
                </p>
                <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-brand-text md:text-[17px]">{c.story}</p>
                {c.outcome && (
                  <p className={`mt-3 max-w-2xl text-[19px] leading-snug text-brand-green ${sans ? "font-medium tracking-[-0.02em]" : `italic ${garamond}`}`}>
                    {c.outcome}
                  </p>
                )}
                {c.numbers && (
                  <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                    {c.numbers.map((n) => (
                      <div key={n.label} className="flex max-w-[14rem] flex-col-reverse">
                        <dt className="mt-1.5 text-[13px] leading-snug text-brand-text-muted">{n.label}</dt>
                        <dd className={`text-[2rem] leading-none uppercase text-brand-green ${anzeigen}`}>
                          <NumberTicker value={n.value} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
                <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
                  {c.act ? (
                    <a
                      href={c.act.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-target group inline-flex items-center gap-3 rounded-full bg-brand-green px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-bg transition-colors duration-300 hover:bg-[#606c38]"
                    >
                      <LetterSwap label={c.act.label} />
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center rounded-full border border-dashed border-brand-green/35 px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
                      Campaign partner to come
                    </span>
                  )}
                  <Link
                    href={c.watch}
                    className="tap-target group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green"
                  >
                    <UnderlineCenter>
                      {c.watch.startsWith("/case-studies") ? "Read the case study" : "Watch the film"}
                    </UnderlineCenter>
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function ImpactIndex({
  campaigns,
  places,
  sans,
}: {
  campaigns: ImpactCampaign[];
  places: ImpactPlace[];
  sans?: boolean;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const [tag, setTag] = useState<{ on: boolean; film?: string }>({ on: false });

  // Open a film's row from the globe, or from #campaign-… in the address
  const openFrom = useCallback(
    (hash: string) => {
      const id = hash.replace(/^#/, "");
      const c = campaigns.find((x) => campaignId(x.film) === id);
      if (c) setOpen(c.film);
    },
    [campaigns]
  );
  useEffect(() => {
    let timer = 0;
    // Arriving with #campaign-…: open that row (after the first paint, so the
    // page arrives as the server drew it) and bring it into view
    const raf = requestAnimationFrame(() => {
      const hash = window.location.hash;
      if (!hash.startsWith("#campaign-")) return;
      openFrom(hash);
      // A moment later: the opening row measures itself first and would put the
      // scroll back where it found it
      timer = window.setTimeout(() => {
        const el = document.getElementById(hash.slice(1));
        if (!el) return;
        const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - margin, behavior: "auto" });
      }, 120);
    });
    const onOpen = (e: Event) => openFrom((e as CustomEvent<string>).detail);
    window.addEventListener("impact:open", onOpen);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("impact:open", onOpen);
    };
  }, [openFrom]);

  // The tag that follows the pointer over the rows
  const move = (e: ReactPointerEvent) => {
    if (e.pointerType !== "mouse" || !tagRef.current || !listRef.current) return;
    const r = listRef.current.getBoundingClientRect();
    tagRef.current.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 16}px)`;
    const row = (e.target as HTMLElement).closest("li");
    const film = row ? campaigns.find((c) => campaignId(c.film) === row.id)?.film : undefined;
    const on = !!(e.target as HTMLElement).closest("h3 button");
    if (on !== tag.on || film !== tag.film) setTag({ on, film });
  };

  return (
    <div className="relative">
      {/* Column heads */}
      <div
        aria-hidden
        className={`${mono} hidden border-b border-brand-green/15 pb-3 text-[10px] text-brand-text-muted md:grid md:grid-cols-[2.5rem_minmax(0,15rem)_minmax(0,11rem)_4.5rem_minmax(0,9rem)_minmax(0,1fr)] md:gap-x-6 lg:grid-cols-[3rem_minmax(0,19rem)_minmax(0,12rem)_5rem_minmax(0,10rem)_minmax(0,1fr)]`}
      >
        <span>Nº</span>
        <span>Film</span>
        <span>Place</span>
        <span>Year</span>
        <span>Issue</span>
        <span className="text-right">Stills</span>
      </div>

      <ol
        ref={listRef}
        className="relative border-t border-brand-green/15 md:border-t-0"
        onPointerMove={move}
        onPointerLeave={() => setTag({ on: false })}
      >
        {campaigns.map((c, i) => (
          <Row
            key={c.film}
            c={c}
            i={i}
            places={places}
            sans={sans}
            open={open === c.film}
            onToggle={() => setOpen((o) => (o === c.film ? null : c.film))}
          />
        ))}
        <span
          ref={tagRef}
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 z-10 hidden whitespace-nowrap bg-brand-green px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-brand-bg transition-opacity duration-150 md:block ${
            tag.on ? "opacity-100" : "opacity-0"
          }`}
        >
          {tag.film && tag.film === open ? "Close" : "Open the campaign"}
        </span>
      </ol>
    </div>
  );
}
