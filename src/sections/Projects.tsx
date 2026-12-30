"use client";

import Image from "next/image";
import { FaCodeBranch, FaGithub, FaStar } from "react-icons/fa";
import { COLORS, TYPOGRAPHY } from "../theme/tokens";
import { Reveal, ScrollText } from "../components/portfolio/Animations";
import { SectionLabel } from "../components/portfolio/Primitives";
import { useGitHubRepositories } from "../hooks/useGitHubRepositories";
import type { GitHubRepository } from "../types/github";
import { cvProjects } from "../data/cv";

export function Projects() {
  const { repositories, status } = useGitHubRepositories();

  return (
    <section id="projects" className="section-padding">
      <Reveal>
        <SectionLabel>Selected projects & GitHub</SectionLabel>
        <h2
          style={{
            fontFamily: TYPOGRAPHY.body,
            fontSize: "clamp(52px,7vw,100px)",
            lineHeight: 1,
            color: COLORS.white,
            marginBottom: 32,
          }}
        >
          <span style={{ color: COLORS.accent }}>
            <ScrollText text="Projects" />
          </span>
        </h2>
      </Reveal>

      <div className="github-repos-grid cv-projects">
        {cvProjects.map((project) => (
          <article
            className="github-repo-card cv-project-card"
            key={project.name}
          >
            {"image" in project && (
              <a
                className="cv-project-image"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1024px) 46vw, 31vw"
                  placeholder="blur"
                />
              </a>
            )}
            <div className="cv-project-content">
              <h3>{project.name}</h3>
              <p className="cv-project-stack">{project.stack}</p>
              <p className="github-repo-description">{project.description}</p>
              {"url" in project && (
                <a
                  className="github-repo-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
      <h3 style={{ marginBottom: 24 }}>Recent public repositories</h3>
      <div className="github-repos-grid" aria-busy={status === "loading"}>
        {status === "loading" &&
          Array.from({ length: 9 }, (_, index) => (
            <div
              className="github-repo-skeleton"
              key={index}
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>
          ))}

        {status === "success" && repositories.length === 0 && (
          <p className="github-repos-message" role="status">
            No public repositories found.
          </p>
        )}

        {status === "success" &&
          repositories.map((repository, index) => (
            <Reveal key={repository.id} delay={index * 0.06}>
              <GitHubRepositoryCard repository={repository} />
            </Reveal>
          ))}
      </div>
    </section>
  );
}

export function GitHubRepositoryCard({
  repository,
}: {
  repository: GitHubRepository;
}) {
  return (
    <article className="github-repo-card">
      <div className="github-repo-heading">
        <FaGithub aria-hidden="true" className="github-repo-icon" />
        <h3>
          <a
            className="github-repo-title"
            href={repository.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {repository.name}
          </a>
        </h3>
      </div>
      <p className="github-repo-description">
        {repository.description || "A public project on GitHub."}
      </p>
      <div className="github-repo-footer">
        <div className="github-repo-meta" aria-label="Repository details">
          {repository.language && (
            <span
              className="github-repo-language"
              aria-label={`Language: ${repository.language}`}
            >
              {repository.language}
            </span>
          )}
          <span aria-label={`${repository.stargazers_count} stars`}>
            <FaStar aria-hidden="true" />
            {repository.stargazers_count.toLocaleString()}
          </span>
          <span aria-label={`${repository.forks_count} forks`}>
            <FaCodeBranch aria-hidden="true" />
            {repository.forks_count.toLocaleString()}
          </span>
        </div>
        <a
          className="github-repo-link"
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${repository.name} repository on GitHub`}
        >
          View Repository <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
