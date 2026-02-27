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
    <nav className="flex justify-center gap-8 mb-12">
      {sections.map((section) => (
        <button
          key={section.key}
          onClick={() => onSectionChange(section.key)}
          className={`text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-300 pb-2 border-b-2 font-[family-name:var(--font-anzeigen)] ${
            activeSection === section.key
              ? "text-brand-green border-brand-green"
              : "text-brand-text-muted border-transparent hover:text-brand-green"
          }`}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
