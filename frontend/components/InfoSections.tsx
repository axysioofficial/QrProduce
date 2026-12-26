import React from "react";

export interface InfoSection {
  title: string;
  body: string[];
  bullets?: string[];
}

// Renders a list of titled text cards (used by About, Disclaimer, Cookie Policy).
export const InfoSections: React.FC<{ sections: InfoSection[] }> = ({ sections }) => (
  <div className="space-y-5">
    {sections.map((section) => (
      <section
        key={section.title}
        className="rounded-2xl border border-brand-border bg-brand-card p-6"
      >
        <h2 className="text-lg font-semibold text-brand-text">{section.title}</h2>
        <div className="mt-2 space-y-3 text-sm leading-relaxed text-brand-muted">
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {section.bullets ? (
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-brand-muted">
            {section.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        ) : null}
      </section>
    ))}
  </div>
);
