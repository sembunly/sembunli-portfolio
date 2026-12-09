import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import { education, experience, type CareerEntry } from "../data/cv";
import { Reveal } from "../components/portfolio/Animations";
import { SectionLabel } from "../components/portfolio/Primitives";
import "../styles/career.css";

function CareerSection({ id, title, label, entries }: {
  id: string;
  title: string;
  label: string;
  entries: readonly CareerEntry[];
}) {
  return (
    <section id={id} className="career-section section-padding" aria-labelledby={`${id}-title`}>
      <Reveal>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-title`} className="career-title">{title}</h2>
      </Reveal>
      <div className="career-list">
        {entries.map((entry, index) => (
          <Reveal key={`${entry.organization}-${entry.title}`} delay={index * 0.08}>
            <article className="career-card">
              <div className="career-logo">
                {entry.logo ? (
                  <Image src={entry.logo} alt={`${entry.organization} logo`} width={96} height={64} sizes="96px" />
                ) : (
                  <span className="career-logo-fallback" aria-label="School">HSS</span>
                )}
              </div>
              <div className="career-content">
                <p className="career-period">{entry.period}</p>
                <h3>{entry.title}</h3>
                <p className="career-organization">
                  {entry.organization}
                  {entry.website && (
                    <a
                      className="career-website-link"
                      href={entry.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${entry.organization} website (opens in a new tab)`}
                      title="Visit website (opens in a new tab)"
                    >
                      <FiExternalLink size={16} aria-hidden="true" focusable="false" />
                    </a>
                  )}
                </p>
                <ul>{entry.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return <CareerSection id="experience" title="Experience" label="Professional journey" entries={experience} />;
}

export function Education() {
  return <CareerSection id="education" title="Education" label="Learning & foundations" entries={education} />;
}
