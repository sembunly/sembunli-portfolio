"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { DocsRepository } from "../services/githubDocs";
import styles from "../../app/docs/readme/docs.module.css";

export function DocsSidebar({
  repositories,
  selected,
  error,
}: {
  repositories: DocsRepository[];
  selected: string | null;
  error: "rate-limit" | "error" | null;
}) {
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      repositories.filter((repository) =>
        `${repository.name} ${repository.description ?? ""}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [repositories, query],
  );

  return (
    <aside className={styles.sidebar}>
      <label className={styles.searchLabel} htmlFor="repo-search">
        Repositories
      </label>
      <input
        id="repo-search"
        className={styles.search}
        type="search"
        placeholder="Search repositories..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {error && (
        <p className={styles.sidebarError}>
          {error === "rate-limit"
            ? "GitHub rate limit reached."
            : "Could not load repositories."}
        </p>
      )}
      <nav aria-label="GitHub repositories" className={styles.repoList}>
        {filtered.map((repository) => (
          <Link
            key={repository.id}
            href={`/docs/readme?repo=${encodeURIComponent(repository.name)}`}
            aria-current={selected === repository.name ? "page" : undefined}
            className={`${styles.repoLink} ${selected === repository.name ? styles.active : ""}`}
          >
            <strong>{repository.name}</strong>
            {repository.description && <span>{repository.description}</span>}
          </Link>
        ))}
        {!error && filtered.length === 0 && (
          <p className={styles.empty}>No matching repositories.</p>
        )}
      </nav>
    </aside>
  );
}
