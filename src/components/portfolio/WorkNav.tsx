"use client";

import type { WorkSection } from "@/types";

interface WorkNavProps {
  activeSection: WorkSection;
  onSectionChange: (section: WorkSection) => void;
}

const sections: { key: WorkSection; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "branded", label: "Branded" },
  { key: "tv-film", label: "TV/Film" },
  { key: "originals", label: "Originals" },
];

export default function WorkNav({
  activeSection,
  onSectionChange,
}: WorkNavProps) {
  return (
    <nav className="flex justify-center gap-8 stack-b">
      {sections.map((section) => (
        <button
          key={section.key}
          onClick={() => onSectionChange(section.key)}
          className={`tap-target text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-300 pb-2 border-b-2 font-[family-name:var(--font-anzeigen)] ${
            activeSection === section.key
              ? "text-brand-cream border-brand-cream"
              : "text-brand-cream/45 border-transparent hover:text-brand-cream"
          }`}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
