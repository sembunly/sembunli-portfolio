export interface GitHubRepository {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  private: boolean;
  stargazers_count: number;
  forks_count: number;
}

export interface GitHubContribution {
  date: string;
  count: number;
  level?: number;
}

export interface GitHubIssue {
  id: number;
  title: string;
  html_url: string;
  repository_url?: string;
}

export interface GitHubActivityData {
  contributions: GitHubContribution[];
  totalContributions: number;
  publicRepositories: number | null;
  pullRequests: number | null;
  recentPullRequests: GitHubIssue[] | null;
  codeReviews: number | null;
  recentReviews: GitHubIssue[] | null;
  repositories: GitHubRepository[] | null;
}

export type RequestStatus = "loading" | "success" | "error";
