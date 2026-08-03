import assert from "node:assert/strict";
import test from "node:test";

import {
  formatSignalFreshnessLabel,
  getSignalFreshnessBadge,
  summarizeSourceInsightHealth,
  summarizeSourceInsightWarning,
  summarizeTrendCorroboration,
} from "@/lib/trend-trust";

test("summarizeTrendCorroboration reports corroborated and single-source cases", () => {
  assert.equal(
    summarizeTrendCorroboration(
      { signalCount: 14, sourceCount: 4 },
      [
        {
          source: "github",
          signalCount: 6,
          latestSignalAt: "2026-03-31T09:00:00Z",
          estimatedScore: 8.1,
          scoreSharePercent: 42,
          score: { total: 8.1, social: 0, developer: 6.4, knowledge: 0, search: 1.7, advertising: 0, diversity: 0 },
        },
        {
          source: "reddit",
          signalCount: 4,
          latestSignalAt: "2026-03-31T08:55:00Z",
          estimatedScore: 4.6,
          scoreSharePercent: 24,
          score: { total: 4.6, social: 4.2, developer: 0, knowledge: 0.4, search: 0, advertising: 0, diversity: 0 },
        },
      ],
    ),
    "Corroborated by 2 contributing sources",
  );

  assert.equal(
    summarizeTrendCorroboration(
      { signalCount: 5, sourceCount: 1 },
      [
        {
          source: "github",
          signalCount: 5,
          latestSignalAt: "2026-03-31T09:00:00Z",
          estimatedScore: 6,
          scoreSharePercent: 100,
          score: { total: 6, social: 0, developer: 6, knowledge: 0, search: 0, advertising: 0, diversity: 0 },
        },
      ],
    ),
    "Driven mainly by GitHub",
  );
});

test("summarizeTrendCorroboration falls back to signal and source counts", () => {
  assert.equal(
    summarizeTrendCorroboration({ signalCount: 9, sourceCount: 3 }, []),
    "Backed by 9 signals across 3 sources",
  );
});

test("summarizeSourceInsightHealth reflects healthy and mixed source telemetry", () => {
  assert.equal(
    summarizeSourceInsightHealth([
      { title: "GitHub", status: "healthy", warning: null },
      { title: "Reddit", status: "healthy", warning: null },
    ]),
    "Top contributing source fetches look healthy.",
  );

  assert.equal(
    summarizeSourceInsightHealth([
      { title: "GitHub", status: "healthy", warning: null },
      { title: "Reddit", status: "degraded", warning: "Latest successful fetch used fallback sample data." },
      { title: "Hacker News", status: "stale", warning: "No recent healthy run for this source." },
    ]),
    "Top contributing source fetches: 1 healthy · 1 degraded · 1 stale",
  );
});

test("summarizeSourceInsightWarning surfaces the first actionable warning", () => {
  assert.equal(
    summarizeSourceInsightWarning([
      { title: "GitHub", status: "healthy", warning: null },
      { title: "Reddit", status: "degraded", warning: "Latest successful fetch used fallback sample data." },
    ]),
    "Watch Reddit: Latest successful fetch used fallback sample data.",
  );
  assert.equal(
    summarizeSourceInsightWarning([
      { title: "GitHub", status: "healthy", warning: null },
    ]),
    null,
  );
});

test("signal freshness helpers reuse the source freshness windows with signal-friendly labels", () => {
  const now = new Date("2026-03-31T12:00:00Z");

  assert.deepEqual(
    getSignalFreshnessBadge("2026-03-31T11:40:00Z", now),
    { tone: "fresh", label: "Fresh" },
  );
  assert.equal(
    formatSignalFreshnessLabel(getSignalFreshnessBadge("2026-03-31T11:40:00Z", now)),
    "Fresh signal",
  );
  assert.equal(
    formatSignalFreshnessLabel(getSignalFreshnessBadge("2026-03-31T09:00:00Z", now)),
    "3h old signal",
  );
});
