import type { TrendCoverage, TrendSourceContribution } from "@/lib/types";
import type { SourceContributionInsight, SourceFreshnessBadge } from "@/lib/source-health";
import { formatSourceLabel, getSourceFreshnessBadge } from "@/lib/source-health";

type SourceInsightLike = Pick<SourceContributionInsight, "title" | "status" | "warning">;

export function summarizeTrendCorroboration(
  coverage: TrendCoverage,
  contributions?: TrendSourceContribution[],
) {
  const normalizedContributions = contributions ?? [];
  const supportingSources = normalizedContributions.filter(
    (contribution) => contribution.scoreSharePercent >= 5,
  ).length;

  if (supportingSources >= 2) {
    return `Corroborated by ${supportingSources} contributing sources`;
  }
  if (normalizedContributions.length === 1) {
    return `Driven mainly by ${formatSourceLabel(normalizedContributions[0].source)}`;
  }
  return `Backed by ${coverage.signalCount} signal${coverage.signalCount === 1 ? "" : "s"} across ${coverage.sourceCount} source${coverage.sourceCount === 1 ? "" : "s"}`;
}

export function summarizeSourceInsightHealth(insights: SourceInsightLike[]) {
  if (insights.length === 0) {
    return "Source health telemetry is still building.";
  }

  const healthyCount = insights.filter((insight) => insight.status === "healthy").length;
  const degradedCount = insights.filter((insight) => insight.status === "degraded").length;
  const staleCount = insights.filter((insight) => insight.status === "stale").length;

  if (degradedCount === 0 && staleCount === 0 && healthyCount > 0) {
    return "Top contributing source fetches look healthy.";
  }

  const parts: string[] = [];
  if (healthyCount > 0) {
    parts.push(`${healthyCount} healthy`);
  }
  if (degradedCount > 0) {
    parts.push(`${degradedCount} degraded`);
  }
  if (staleCount > 0) {
    parts.push(`${staleCount} stale`);
  }

  if (parts.length === 0) {
    return "Source health telemetry is still building.";
  }

  return `Top contributing source fetches: ${parts.join(" · ")}`;
}

export function summarizeSourceInsightWarning(insights: SourceInsightLike[]) {
  const warningInsight = insights.find((insight) => insight.warning);
  if (!warningInsight) {
    return null;
  }
  return `Watch ${warningInsight.title}: ${warningInsight.warning}`;
}

export function getSignalFreshnessBadge(
  latestSignalAt: string | null | undefined,
  now?: Date,
): SourceFreshnessBadge | null {
  return getSourceFreshnessBadge(latestSignalAt, now);
}

export function formatSignalFreshnessLabel(
  badge: SourceFreshnessBadge | null,
  noun: string = "signal",
) {
  if (!badge) {
    return `${noun.charAt(0).toUpperCase()}${noun.slice(1)} timing unavailable`;
  }
  if (badge.tone === "fresh") {
    return `Fresh ${noun}`;
  }
  const minutesMatch = badge.label.match(/^(\d+)m old$/);
  if (minutesMatch) {
    const minutes = Number(minutesMatch[1]);
    if (minutes >= 120) {
      return `${Math.round(minutes / 60)}h old ${noun}`;
    }
  }
  return `${badge.label} ${noun}`;
}
