import { DocsSidebar } from "@/src/components/DocsSidebar";
import { getPublicRepositories, getRepositoryReadme, type DocsRepository } from "@/src/services/githubDocs";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./docs.module.css";

export const metadata = {
  title: "Developer Docs | Sem Bunly",
  description: "README documentation for Sem Bunly's public GitHub repositories.",
};

type PageProps = { searchParams: Promise<{ repo?: string }> };

export default async function DocsPage({ searchParams }: PageProps) {
  let repositories: DocsRepository[];
  let repositoryError: "rate-limit" | "error" | null = null;

  try {
    repositories = await getPublicRepositories();
  } catch (error) {
    repositoryError = error instanceof Error && error.message === "GITHUB_RATE_LIMIT" ? "rate-limit" : "error";
    repositories = [];
  }

  const { repo: requestedRepo } = await searchParams;
  const selected = repositories.find((item) => item.name === requestedRepo) ?? repositories[0];
  const readme = selected ? await getRepositoryReadme(selected.name) : null;

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Project <strong>Repositories</strong></h1>
      <div className={styles.layout}>
        <DocsSidebar repositories={repositories} selected={selected?.name ?? null} error={repositoryError} />
        <article className={styles.content}>
          {!selected && <State title="No repositories found" detail="There are no public, non-fork repositories to display." />}
          {selected && <>
            <div className={styles.repoHeading}>
              <div><p>Repository README</p><h2>{selected.name}</h2>{selected.description && <span>{selected.description}</span>}</div>
              <a href={selected.html_url} target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
            {readme?.kind === "ok" && <div className={styles.readme}><ReactMarkdown remarkPlugins={[remarkGfm]}>{readme.content}</ReactMarkdown></div>}
            {readme?.kind === "missing" && <State title="README not found" detail="This repository does not contain a README.md file." />}
            {readme?.kind === "rate-limit" && <State title="GitHub rate limit reached" detail="Please try again later. Configure GITHUB_TOKEN on the server for a higher API limit." />}
            {readme?.kind === "error" && <State title="Could not load README" detail="GitHub did not return this repository's README. Please try again later." />}
          </>}
        </article>
      </div>
    </main>
  );
}

function State({ title, detail }: { title: string; detail: string }) {
  return <div className={styles.state}><h2>{title}</h2><p>{detail}</p></div>;
}
