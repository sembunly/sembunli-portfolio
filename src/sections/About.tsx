"use client";

import { useState } from "react";
import {
    Counter,
    Reveal,
    ScrollText,
} from "../components/portfolio/Animations";
import { COLORS, TYPOGRAPHY } from "../theme/tokens";

export function About() {
  const stats = [
    { num: "Year 4 · Semester 1", label: "Education", fontSize: 21 },
    {
      num: "BELTEI University",
      label: "University",
      fontSize: 21,
    },
    {
      num: "Backend · Mobile · Learning",
      label: "Interests",
      fontSize: 21,
    },
    { num: "Phnom Penh, KH", label: "Location", fontSize: 21 },
  ];
  return (
    <section
      id="about"
      className="about-section section-padding"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "clamp(42px, 7vw, 96px)",
        alignItems: "center",
      }}
    >
      <Reveal>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 20,
          }}
        >
          <span style={{ width: 28, height: 1, background: COLORS.accent }} />
          <span
            style={{
              color: COLORS.accent,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            About Me
          </span>
        </div>
        <h2
          style={{
            fontFamily: TYPOGRAPHY.body,
            fontSize: "clamp(54px,7vw,88px)",
            lineHeight: 0.98,
            letterSpacing: "-0.055em",
            color: COLORS.white,
            marginBottom: 30,
          }}
        >
          <ScrollText text="About" />
        </h2>
        <p
          style={{
            fontFamily: TYPOGRAPHY.body,
            fontSize: 15,
            lineHeight: 1.85,
            color: COLORS.white,
            marginBottom: 18,
            maxWidth: 620,
          }}
        >
          I&apos;m Sem Bunly (Sembunly), a Year 4, Semester 1 Software
          Engineering student at BELTEI International University and a Backend
          Developer at UDAYA Technology. I build PHP and MySQL applications,
          APIs, and Electronic Medical Record (EMR) systems for public hospitals
          and clinics.
        </p>
        <p
          style={{
            fontFamily: TYPOGRAPHY.body,
            fontSize: 15,
            lineHeight: 1.85,
            color: COLORS.muted,
            marginBottom: 0,
            maxWidth: 620,
          }}
        >
          I&apos;m expanding my Java, Spring Boot, and Flutter skills and
          seeking a Software Developer opportunity to contribute to a team and
          learn from experienced developers. My interests include backend and
          web development, database management, mobile applications,
          microservices architecture, and learning new technologies.
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <div
          className="about-stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: 12,
          }}
        >
          {stats.map((s, i) => (
            <StatCard key={i} {...s} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

interface StatCardProps {
  num: string | number;
  icon?: string;
  label: string;
  fontSize?: number;
}

export function StatCard({ num, icon, label, fontSize = 44 }: StatCardProps) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="interactive"
      style={{
        background: hov
          ? "linear-gradient(145deg,rgba(77,240,192,0.09),rgba(255,255,255,0.025))"
          : "rgba(255,255,255,0.025)",
        border: `1px solid ${hov ? "rgba(77,240,192,0.42)" : "rgba(220,228,240,0.12)"}`,
        padding: "24px 22px",
        minHeight: 158,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transition: "all 0.3s",
      }}
    >
      <div
        style={{
          fontFamily: TYPOGRAPHY.body,
          fontSize,
          color: COLORS.accent,
          lineHeight: 1,
          display: "flex",
          alignItems: "center",
          minHeight: 48,
          fontWeight: 800,
          letterSpacing: fontSize <= 22 ? "0.01em" : "-0.04em",
        }}
      >
        {icon ? (
          <span className="material-symbols-outlined" style={{ fontSize: 34 }}>
            {icon}
          </span>
        ) : (
          <Counter target={num} />
        )}
      </div>
      <div
        style={{
          fontFamily: TYPOGRAPHY.body,
          fontSize: 12,
          letterSpacing: "0.02em",
          color: COLORS.muted,
          lineHeight: 1.5,
          marginTop: 12,
        }}
      >
        {label}
      </div>
    </div>
  );
}
