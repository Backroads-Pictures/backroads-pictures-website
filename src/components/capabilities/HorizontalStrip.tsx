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
}

export default function HorizontalStrip({ children }: HorizontalStripProps) {
  return (
    <section className="relative">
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
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative w-full min-h-svh shrink-0 overflow-hidden md:h-svh md:min-h-0 ${className}`}>{children}</div>
  );
}
