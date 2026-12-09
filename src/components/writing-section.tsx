"use client";

import { useState } from "react";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { WritingRow } from "@/components/writing-row";
import { writing, type WritingSection as WritingSectionName } from "@/data/writing";

const sectionOrder: WritingSectionName[] = [
  "Life, Work & Ideas",
  "Products",
  "Newsletter coming soon",
  "Grad School Applications",
  "Featured Mentions",
];

const sectionDescriptions: Record<WritingSectionName, string> = {
  "Grad School Applications":
    "Guides for choosing programs, preparing materials, financing study abroad, and making the application process feel less opaque.",
  "Life, Work & Ideas":
    "Short reflections from X on work, creativity, burnout, and the little systems that shape a life.",
  Products:
    "Notes on product discovery, customer problems, and the decisions behind what gets built.",
  "Newsletter coming soon":
    "I’m planning to start a newsletter about living in the moment, and the ordinary moments, choices, and questions that stay with us.",
  "Featured Mentions":
    "Press, interviews, and articles where my work, posts, or story have been referenced.",
};

export function WritingSection() {
  const [activeSection, setActiveSection] = useState<WritingSectionName>(sectionOrder[0]);
  const entries = writing.filter((entry) => entry.section === activeSection);

  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Writing"
          title="Thoughts worth writing down."
          description="Grad school guides, short reflections, and a few places where my work or story has been featured."
        />

        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line dark:border-line-dark" role="tablist" aria-label="Writing categories">
            {sectionOrder.map((section) => (
              <button
                key={section}
                type="button"
                role="tab"
                aria-selected={activeSection === section}
                onClick={() => setActiveSection(section)}
                className={`border-b-2 pb-3 font-mono text-sm transition-colors ${activeSection === section ? "border-accent text-accent dark:border-accent-dark dark:text-accent-dark" : "border-transparent text-ink-soft hover:text-accent dark:text-bone-soft dark:hover:text-accent-dark"}`}
              >
                {section}
              </button>
            ))}
          </div>

          <section className="flex flex-col gap-5" role="tabpanel">
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-2xl font-medium text-ink dark:text-bone sm:text-3xl">
                {activeSection}
              </h3>
              <p className="max-w-3xl text-sm leading-relaxed text-ink-soft dark:text-bone-soft">
                {sectionDescriptions[activeSection]}
              </p>
            </div>
            <div className="flex flex-col">
              {entries.map((entry, index) => (
                <WritingRow key={entry.slug} entry={entry} index={index} />
              ))}
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}
