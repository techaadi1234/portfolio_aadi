"use client";

import { useEffect, useState } from "react";
import {
  buildContributionSnapshot,
  defaultContributionSnapshot,
  profile,
  REPO_MILESTONE_DATES,
  type ContributionSnapshot,
  type RawContributionDay,
} from "@/data/portfolio";

interface ContributionsApiResponse {
  total?: { lastYear?: number };
  contributions?: RawContributionDay[];
}

interface RepoApiItem {
  name: string;
  created_at?: string;
  fork?: boolean;
}

/**
 * Hydrates GitHub contributions & newly created repo markers in real time on mount,
 * while rendering the bundled static snapshot immediately with zero loading flicker.
 */
export function useGithubActivity(): ContributionSnapshot {
  const [snapshot, setSnapshot] = useState<ContributionSnapshot>(
    defaultContributionSnapshot
  );

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const username = encodeURIComponent(profile.githubUsername);
        const [contribRes, reposRes] = await Promise.all([
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
            { cache: "no-store" }
          ),
          fetch(
            `https://api.github.com/users/${username}/repos?per_page=100&sort=created`,
            { cache: "no-store" }
          ).catch(() => null),
        ]);

        if (!contribRes.ok) return;
        const contribData =
          (await contribRes.json()) as ContributionsApiResponse;
        const days = contribData.contributions;
        if (!Array.isArray(days) || days.length === 0) return;

        let repoDates: Record<string, string> = { ...REPO_MILESTONE_DATES };
        if (reposRes && reposRes.ok) {
          const repos = (await reposRes.json()) as RepoApiItem[];
          if (Array.isArray(repos)) {
            const dynamicDates: Record<string, string> = {};
            for (const repo of repos) {
              if (!repo.created_at || repo.fork) continue;
              const dateKey = repo.created_at.slice(0, 10);
              dynamicDates[dateKey] = dynamicDates[dateKey]
                ? `${dynamicDates[dateKey]} & ${repo.name}`
                : repo.name;
            }
            if (Object.keys(dynamicDates).length > 0) {
              repoDates = dynamicDates;
            }
          }
        }

        const nextSnapshot = buildContributionSnapshot(
          days,
          repoDates,
          contribData.total?.lastYear
        );

        if (!cancelled) {
          setSnapshot(nextSnapshot);
        }
      } catch {
        // Keep static snapshot gracefully when offline or rate-limited
      }
    }

    void refresh();
    return () => {
      cancelled = true;
    };
  }, []);

  return snapshot;
}
