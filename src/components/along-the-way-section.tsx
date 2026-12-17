"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import {
  alongTheWaySections,
  type AlongTheWaySection,
} from "@/data/along-the-way";

const sectionOrder: AlongTheWaySection[] = [
  "Newsletter",
  "Recipes",
  "Perspectives",
  "Small Things",
];
const WAITLIST_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbwTfrHqpQtIkSjiTk4x_FwFQu2zj6IMtXOStSMs8dWKX-uZ36kJr083R4yPqQjmRBuV/exec";

export function AlongTheWaySection() {
  const [activeSection, setActiveSection] = useState<AlongTheWaySection>("Newsletter");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);
  const content = alongTheWaySections[activeSection];

  async function saveEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !normalizedEmail.includes("@")) {
      return;
    }

    setSubmitting(true);
    setSaved(false);
    setError(false);

    try {
      await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: new URLSearchParams({
          email: normalizedEmail,
          source: "along-the-way",
        }).toString(),
      });
      setEmail("");
      setSaved(true);
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="py-20 sm:py-28">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Along the Way"
          title="A little more of what I’m paying attention to."
          description="Recipes, perspectives, and ordinary things worth sharing beyond the work itself."
        />

        <div className="flex flex-col gap-8">
          <div
            className="flex flex-wrap gap-x-6 gap-y-3 border-b border-line dark:border-line-dark"
            role="tablist"
            aria-label="Along the Way categories"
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
                <span className="ml-3 align-middle font-mono text-xs font-medium text-accent dark:text-accent-dark sm:text-sm">
                  Coming Soon
                </span>
              </h2>
              <p className="max-w-3xl text-sm leading-relaxed text-ink-soft dark:text-bone-soft">
                {content.description}
              </p>
            </div>

            {activeSection === "Newsletter" ? (
              saved ? (
                <p className="max-w-3xl text-sm leading-relaxed text-accent dark:text-accent-dark">
                  Joined. Thank you so much. You’ll be one of the first to know when the first issue is out.
                </p>
              ) : (
                <form onSubmit={saveEmail} className="max-w-xl">
                  <label className="flex flex-col gap-2 font-mono text-xs text-ink-soft dark:text-bone-soft">
                    Email address
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => {
                        setEmail(event.target.value);
                        setError(false);
                      }}
                      required
                      disabled={submitting}
                      aria-label="Email address"
                      className="min-h-11 border-b border-line bg-transparent px-0 text-sm text-ink outline-none transition-colors focus:border-accent disabled:opacity-60 dark:border-line-dark dark:text-bone dark:focus:border-accent-dark"
                    />
                  </label>
                  <button type="submit" disabled={submitting} className="sr-only">
                    Submit email address
                  </button>
                  {error ? (
                    <p className="mt-3 text-sm leading-relaxed text-accent dark:text-accent-dark">
                      Something went wrong. Please try again.
                    </p>
                  ) : null}
                </form>
              )
            ) : null}

            <div className="flex flex-col">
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
