import Image from "next/image";
import type { ReactNode } from "react";
import { FiExternalLink } from "react-icons/fi";
import classFeedbackImage from "../assets/biu-se/class-feedback.jpg";
import { education, experience, type CareerEntry } from "../data/cv";
import { Reveal } from "../components/portfolio/Animations";
import { SectionLabel } from "../components/portfolio/Primitives";
import "../styles/career.css";

function CareerSection({
  id,
  title,
  label,
  entries,
  children,
}: {
  id: string;
  title: string;
  label: string;
  entries: readonly CareerEntry[];
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      className="career-section section-padding"
      aria-labelledby={`${id}-title`}
    >
      <Reveal>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={`${id}-title`} className="career-title">
          {title}
        </h2>
      </Reveal>
      <div
        className={`career-list${id === "experience" ? " career-list-experience" : ""}`}
      >
        {entries.map((entry, index) => (
          <Reveal
            key={`${entry.organization}-${entry.title}`}
            delay={index * 0.08}
          >
            <article className="career-card">
              <div className="career-logo">
                {entry.logo ? (
                  <Image
                    src={entry.logo}
                    alt={`${entry.organization} logo`}
                    width={96}
                    height={64}
                    sizes="96px"
                  />
                ) : (
                  <span className="career-logo-fallback" aria-label="School">
                    HSS
                  </span>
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
                      <FiExternalLink
                        size={16}
                        aria-hidden="true"
                        focusable="false"
                      />
                    </a>
                  )}
                </p>
                <ul>
                  {entry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      {children}
    </section>
  );
}

export function Experience() {
  return (
    <CareerSection
      id="experience"
      title="Experience"
      label="Professional journey"
      entries={experience}
    />
  );
}

export function Education() {
  return (
    <CareerSection
      id="education"
      title="Education"
      label="Learning & foundations"
      entries={education}
    >
      <Reveal>
        <article
          className="education-highlight"
          aria-labelledby="education-class-visit-title"
        >
          <div className="education-highlight-aside">
            <p className="education-highlight-meta">
              Education
              <span>Classroom visit</span>
            </p>
            <div className="education-highlight-media">
              <Image
                src={classFeedbackImage}
                alt="The Dean visiting students in a university classroom"
                sizes="(max-width: 600px) calc(100vw - 100px), (max-width: 1024px) 44vw, 480px"
                placeholder="blur"
              />
            </div>
          </div>
          <div className="education-highlight-content">
            <h3 id="education-class-visit-title">Class Visit by the Dean</h3>
            <p className="education-highlight-school">
              BELTEI International University
            </p>
            <ul className="education-highlight-details">
              <li>
                A memorable classroom visit by the Dean, engaging with students
                and discussing academic experiences.
              </li>
            </ul>
          </div>
        </article>
      </Reveal>
    </CareerSection>
  );
}
