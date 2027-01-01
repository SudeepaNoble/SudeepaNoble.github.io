"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import {
  alongTheWaySections,
  type AlongTheWaySection,
} from "@/data/along-the-way";

const sectionOrder: AlongTheWaySection[] = [
  "Products",
  "Perspectives",
  "Recipes",
  "Small Things",
];

const BEEHIIV_FORM_ID = "86db69bf-3d74-47ce-8d47-01af10439b8a";
const NEWSLETTER_URL = "https://sudeepas-newsletter.beehiiv.com/";

function NewsletterSignup() {
  const formContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = formContainer.current;
    if (!container || container.childNodes.length > 0) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://subscribe-forms.beehiiv.com/v3/loader.js";
    script.dataset.beehiivForm = BEEHIIV_FORM_ID;
    container.appendChild(script);
  }, []);

  return (
    <div>
      <div ref={formContainer} className="w-full max-w-[480px]" aria-label="Newsletter signup" />
      <p className="mt-3 text-xs leading-relaxed text-ink-soft dark:text-bone-soft">
        Subscribe to While We’re Here with Sudeepa. Unsubscribe anytime. {" "}
        <a
          href={NEWSLETTER_URL}
          className="underline underline-offset-4 hover:text-accent dark:hover:text-accent-dark"
        >
          Open the newsletter ↗
        </a>
      </p>
    </div>
  );
}

export function AlongTheWaySection() {
  const [activeSection, setActiveSection] = useState<AlongTheWaySection>(sectionOrder[0]);
  const content = alongTheWaySections[activeSection];

  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="While We’re Here"
          title="Oh, I knew you would like this."
          description="Product lessons, tools worth trying, ideas from books, easy recipes, and a few things that made me see the day differently."
        />

        <NewsletterSignup />

        <div className="flex flex-col gap-8">
          <div
            className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line dark:border-line-dark"
            role="tablist"
            aria-label="While We’re Here categories"
          >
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
              <h2 className="font-display text-2xl font-medium text-ink dark:text-bone sm:text-3xl">
                <span>{activeSection}</span>
                {content.items.length === 0 ? (
                  <span className="ml-3 align-middle font-mono text-xs font-medium text-accent dark:text-accent-dark sm:text-sm">
                    Coming Soon
                  </span>
                ) : null}
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-ink-soft dark:text-bone-soft">
                {content.description}
              </p>
            </div>

            <div className={content.items.length ? "flex flex-col" : "hidden"}>
              {content.items.map((item) => {
                const className = "group flex flex-col gap-4 border-b border-line py-7 transition-colors hover:border-accent/50 dark:border-line-dark dark:hover:border-accent-dark/50 sm:flex-row sm:items-center sm:justify-between sm:gap-8";
                const body = (
                  <>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-display text-lg font-medium text-ink transition-colors group-hover:text-accent dark:text-bone dark:group-hover:text-accent-dark sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="max-w-2xl text-sm text-ink-soft dark:text-bone-soft">
                        {item.description}
                      </p>
                    </div>
                    {item.action ? (
                      <span className="whitespace-nowrap font-mono text-sm text-accent transition-transform duration-300 group-hover:translate-x-1 dark:text-accent-dark sm:text-right">
                        {item.action}
                      </span>
                    ) : null}
                  </>
                );

                return item.href?.startsWith("/") ? (
                  <Link key={item.title} href={item.href} className={className}>
                    {body}
                  </Link>
                ) : item.href ? (
                  <a key={item.title} href={item.href} className={className}>
                    {body}
                  </a>
                ) : (
                  <div key={item.title} className={className}>
                    {body}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </Container>
    </section>
  );
}
