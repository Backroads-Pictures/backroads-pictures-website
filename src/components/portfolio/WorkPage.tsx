"use client";

import { useState } from "react";
import type { Project, WorkSection } from "@/types";
import WorkNav from "./WorkNav";
import ProjectGrid from "./ProjectGrid";

interface WorkPageProps {
  projectsBySection: Record<WorkSection, Project[]>;
  deckSlugs?: string[];
}

export default function WorkPage({ projectsBySection, deckSlugs = [] }: WorkPageProps) {
  const [activeSection, setActiveSection] = useState<WorkSection>("featured");

  const projects = projectsBySection[activeSection];

  return (
    <>
      <WorkNav
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      {projects.length > 0 ? (
        <ProjectGrid key={activeSection} projects={projects} deckSlugs={deckSlugs} />
      ) : (
        <p className="text-brand-text-muted text-lg font-[family-name:var(--font-anzeigen)]">
          Coming soon.
        </p>
      )}
    </>
  );
}
