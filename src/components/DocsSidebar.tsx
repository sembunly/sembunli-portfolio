"use client";

import Link, { useLinkStatus } from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { DocsRepository } from "../services/githubDocs";
import { DocsLoadingDialog } from "../../app/docs/readme/DocsLoadingDialog";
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
            prefetch={false}
            aria-current={selected === repository.name ? "page" : undefined}
            className={`${styles.repoLink} ${selected === repository.name ? styles.active : ""}`}
          >
            <strong>
              {repository.name}
              <LinkPending />
            </strong>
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

function LinkPending() {
  const { pending } = useLinkStatus();
  const [visible, setVisible] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    if (pending) {
      startedAt.current = Date.now();
      setVisible(true);
      return;
    }

    if (!startedAt.current) return;

    const remaining = Math.max(0, 1000 - (Date.now() - startedAt.current));
    const timeout = window.setTimeout(() => {
      setVisible(false);
      startedAt.current = 0;
    }, remaining);

    return () => window.clearTimeout(timeout);
  }, [pending]);

  return (
    visible ? (
      <DocsLoadingDialog title="Opening project" />
    ) : null
  );
}
