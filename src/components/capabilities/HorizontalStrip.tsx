/* ------------------------------------------------------------------ */
/*  A run of full-screen panels in the capabilities deck.              */
/*  They used to slide sideways as you scrolled on desktop; now they   */
/*  stack top to bottom on every screen, so the deck reads by          */
/*  scrolling straight down.                                           */
/* ------------------------------------------------------------------ */

interface HorizontalStripProps {
  children: React.ReactNode;
  /** Kept so existing callers don't change; the panels simply stack */
  slideCount?: number;
  /** Deck tracking: this run of panels counts as one section (id + name) */
  track?: string;
  label?: string;
}

export default function HorizontalStrip({ children, track, label }: HorizontalStripProps) {
  return (
    <section className="relative" data-track-section={track} data-track-label={label}>
      <div className="flex flex-col">{children}</div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Slide — one screen-tall panel. On desktop it's exactly a screen    */
/*  tall, as the panels were designed (their content centres in it).   */
/* ------------------------------------------------------------------ */

export function Slide({
  children,
  className = "",
  track,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  /** Deck tracking: this panel counts as its own section (id + name) */
  track?: string;
  label?: string;
}) {
  return (
    <div
      className={`relative w-full min-h-svh shrink-0 overflow-hidden md:h-svh md:min-h-0 ${className}`}
      data-track-section={track}
      data-track-label={label}
    >
      {children}
    </div>
  );
}
