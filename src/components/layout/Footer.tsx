import Link from "next/link";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/backroadspictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Vimeo",
    href: "https://vimeo.com/backroadspictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609C15.9 20.48 12.96 22.5 10.567 22.5c-1.473 0-2.72-1.362-3.747-4.09l-2.04-7.5C3.998 8.185 3.167 6.82 2.28 6.82c-.187 0-.84.394-1.96 1.18L0 7.434A318 318 0 0 0 3.508 4.15c1.583-1.368 2.765-2.09 3.558-2.162 1.868-.18 3.017 1.096 3.45 3.838.467 2.953.79 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.793 2.263-2.383 1.005-1.59 1.544-2.8 1.617-3.63.144-1.37-.395-2.06-1.614-2.06-.575 0-1.167.132-1.777.394 1.18-3.868 3.434-5.746 6.762-5.63 2.471.076 3.634 1.674 3.463 4.714z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@backroadspictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-green/10 bg-brand-bg-alt">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row md:px-10">
        <p className="text-xs uppercase tracking-[0.15em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
          &copy; {new Date().getFullYear()} Backroads Pictures. All rights reserved.
        </p>

        <div className="flex items-center gap-6">
          {socialLinks.map((social) => (
            <Link
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-brand-text-muted hover:text-brand-green transition-colors duration-300"
            >
              {social.icon}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
