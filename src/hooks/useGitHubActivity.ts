"use client";

import { useEffect, useState } from "react";
import { fetchGitHubActivity } from "../services/github";
import type { GitHubActivityData, RequestStatus } from "../types/github";

export function useGitHubActivity() {
  const [activity, setActivity] = useState<GitHubActivityData | null>(null);
  const [status, setStatus] = useState<RequestStatus>("loading");
  const [error, setError] = useState("");
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchGitHubActivity(controller.signal)
      .then((data) => {
        setActivity(data);
        setStatus("success");
      })
      .catch((requestError: unknown) => {
        if (
          requestError instanceof DOMException &&
          requestError.name === "AbortError"
        )
          return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load GitHub activity.",
        );
        setStatus("error");
      });

    return () => controller.abort();
  }, [retryKey]);

  return {
    activity,
    status,
    error,
    retry: () => {
      setStatus("loading");
      setError("");
      setRetryKey((key) => key + 1);
    },
  };
}
