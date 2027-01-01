"use client";

import type { CSSProperties } from "react";
import { createElement, useEffect, useState } from "react";
import { DeveloperApiCard } from "../components/DeveloperApiCard";
import { socialLinks as profileLinks } from "../data/portfolioData";
import { COLORS, TYPOGRAPHY } from "../theme/tokens";
import styles from "./Hero.module.css";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const anim = (
    delay: number,
    targetTransform = "translateY(0)",
  ): CSSProperties => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? targetTransform : "translateY(40px)",
    transition: `all 1s ${delay}s cubic-bezier(0.22,1,0.36,1)`,
  });

  return (
    <section
      id="home"
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "128px clamp(24px, 4vw, 56px) 24px",
        position: "relative",
        overflow: "hidden",
        background: "#000000",
      }}
    >
      <div
        className={`hero-content ${styles.content}`}
        style={{
          width: "100%",
          maxWidth: "1400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "40px",
          position: "relative",
          zIndex: 2,
          flexWrap: "nowrap",
        }}
      >
        {/* LEFT */}
        <div className={`hero-text ${styles.text}`}>
          <h1
            style={{
              ...anim(0.2),
              fontFamily: TYPOGRAPHY.body,
              fontSize: "clamp(72px, 9.6vw, 142px)",
              lineHeight: 0.88,
              letterSpacing: "-0.065em",
              margin: 0,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            <span style={{ color: COLORS.white }}>Sem</span>
            <br />
            <span style={{ color: COLORS.accent }}>Bunly</span>
          </h1>

          <p
            className="hero-role"
            style={{
              ...anim(0.35),
              marginTop: "24px",
              color: COLORS.white,
              fontSize: "clamp(15px, 1.5vw, 19px)",
              lineHeight: 1.6,
              maxWidth: "520px",
              fontWeight: 500,
              letterSpacing: "0.01em",
            }}
          >
            Software developer and software engineering student, building APIs
            and the databases behind them.
          </p>

          <div
            className="hero-actions"
            style={{
              ...anim(0.5),
              display: "flex",
              gap: "14px",
              flexWrap: "wrap",
              marginTop: "28px",
            }}
          >
            <a
              className="hero-action hero-action-primary"
              href="#projects"
              style={{
                padding: "13px 25px",
                borderRadius: "999px",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "15px",
                letterSpacing: "0.02em",
              }}
            >
              View Work <span aria-hidden="true">→</span>
            </a>
            {/* <a
              className="hero-action hero-action-secondary"
              href="https://docs.sembunly.site/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "13px 25px",
                borderRadius: "999px",
                fontWeight: 700,
                textDecoration: "none",
                fontSize: "15px",
                letterSpacing: "0.02em",
              }}
            >
              Project <span aria-hidden="true">↗</span>
            </a> */}
          </div>
        </div>
        <DeveloperApiCard />
      </div>
      <div className="hero-socials" aria-label="Social profiles">
        {profileLinks.map(({ label, value, href, Icon }, index) => {
          return (
            <a
              key={label}
              className="hero-social-card"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...anim(0.58 + index * 0.06) }}
            >
              <span className="hero-social-icon">
                {createElement(Icon, { "aria-hidden": true })}
              </span>
              <span className="hero-social-copy">
                <strong>{label}</strong>
                <small>{value}</small>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
