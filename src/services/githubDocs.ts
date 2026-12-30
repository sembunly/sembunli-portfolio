import "server-only";

export interface DocsRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  fork: boolean;
  html_url: string;
}

export type ReadmeResult =
  | { kind: "ok"; content: string }
  | { kind: "missing" }
  | { kind: "rate-limit" }
  | { kind: "error" };

const API = "https://api.github.com";
const token = process.env.GITHUB_TOKEN;

function headers(accept = "application/vnd.github+json"): HeadersInit {
  return {
    Accept: accept,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    "X-GitHub-Api-Version": "2022-11-28",
  };
}

export async function getPublicRepositories(): Promise<DocsRepository[]> {
  const response = await fetch(
    `${API}/users/sembunly/repos?type=owner&sort=updated&per_page=100`,
    {
      headers: headers(),
      next: { revalidate: 3600 },
    },
  );

  if (!response.ok)
    throw new Error(
      response.status === 403
        ? "GITHUB_RATE_LIMIT"
        : "GITHUB_REPOSITORIES_ERROR",
    );

  const repositories = (await response.json()) as DocsRepository[];
  return repositories.filter((repo) => !repo.fork);
}

export async function getRepositoryReadme(
  repository: string,
): Promise<ReadmeResult> {
  const response = await fetch(
    `${API}/repos/sembunly/${encodeURIComponent(repository)}/readme`,
    {
      headers: headers("application/vnd.github.raw+json"),
      next: { revalidate: 3600 },
    },
  );

  if (response.status === 404) return { kind: "missing" };
  if (response.status === 403 || response.status === 429)
    return { kind: "rate-limit" };
  if (!response.ok) return { kind: "error" };

  return { kind: "ok", content: await response.text() };
}
