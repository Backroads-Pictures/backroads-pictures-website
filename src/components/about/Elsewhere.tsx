import { InstagramIcon, LinkedInIcon, MailIcon } from "@/components/ui/SocialIcons";
import { labelClass } from "@/components/work-with-us/styles";
import LetterSwap from "@/components/fancy/LetterSwap";

export const CONTACT_EMAIL = "contact@backroadspictures.com";

const links = [
  { label: "Instagram", href: "https://www.instagram.com/backroadspictures", Icon: InstagramIcon, external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/backroads-pictures/posts/?feedView=all",
    Icon: LinkedInIcon,
    external: true,
  },
  { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, Icon: MailIcon, external: false },
];

const pill =
  "tap-target group inline-flex items-center gap-2.5 rounded-full border border-brand-green/25 px-5 py-3 text-brand-green transition-colors duration-300 hover:border-brand-green hover:bg-brand-green hover:text-brand-bg";

/* Where else to find us: Instagram, LinkedIn and email */
export default function Elsewhere({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-1 items-center gap-6 md:grid-cols-12 ${className}`}>
      <p className={`${labelClass} md:col-span-4`}>Elsewhere</p>
      <ul className="flex flex-wrap gap-3 md:col-span-8 md:justify-end">
        {links.map(({ label, href, Icon, external }) => (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`${pill} ${external ? "text-[12px] uppercase tracking-[0.14em]" : "text-[14px]"}`}
            >
              <Icon />
              <LetterSwap label={label} />
              {external && (
                <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  &#8599;
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
