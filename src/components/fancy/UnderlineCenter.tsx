/*
 * A line that grows out from the middle of a link's text on hover or focus.
 * Put it inside a link that has the `group` class, so the whole link (arrow
 * and padding included) sets it off.
 * Adapted from Fancy Components' Underline Center (MIT, Daniel Petho), as
 * CSS so it needs no JavaScript.
 */
export default function UnderlineCenter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1/2 -bottom-[0.3em] h-[max(1px,0.1em)] w-0 -translate-x-1/2 bg-current transition-[width] duration-300 ease-in-out group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none"
      />
    </span>
  );
}
