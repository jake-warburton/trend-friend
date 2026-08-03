"use client";

import { useEffect, useState } from "react";

import { useAuth } from "@/components/auth-provider";
import { AiUseCasesContent } from "@/components/ai-use-cases-content";
import {
  DataStatusPanel,
  formatDataStatusTimestamp,
} from "@/components/data-status-panel";
import { useProfile } from "@/components/profile-provider";
import type { AiUseCaseIntelligence } from "@/lib/ai-use-cases";
import { AI_USE_CASE_PREVIEW_CLUSTERS } from "@/lib/premium-previews";
import { useScreenshotMode } from "@/lib/use-screenshot-mode";

export function canAccessAiUseCasesDashboard({
  isScreenshot,
  isPro,
  authLoading,
  profileLoading,
}: {
  isScreenshot: boolean;
  isPro: boolean;
  authLoading: boolean;
  profileLoading: boolean;
}) {
  return isScreenshot || (isPro && !authLoading && !profileLoading);
}

function AiUseCasesSkeleton() {
  return (
    <div className="detail-page ai-use-cases-page">
      <div className="detail-hero ai-use-cases-hero">
        <div>
          <div className="skeleton-pulse" style={{ width: 120, height: 16, borderRadius: 999 }} />
          <div className="skeleton-pulse" style={{ width: 240, height: 40, borderRadius: 12, marginTop: 16 }} />
          <div className="skeleton-pulse" style={{ width: "100%", maxWidth: 560, height: 72, borderRadius: 12, marginTop: 16 }} />
        </div>
      </div>
      <div className="skeleton-pulse" style={{ width: "100%", height: 420, borderRadius: 24, marginTop: 24 }} />
    </div>
  );
}

export function AiUseCasesDashboard() {
  const { loading: authLoading } = useAuth();
  const { isPro, loading: profileLoading } = useProfile();
  const isScreenshot = useScreenshotMode();
  const [data, setData] = useState<AiUseCaseIntelligence | null>(null);
  const [hasError, setHasError] = useState(false);

  const shouldShow = canAccessAiUseCasesDashboard({
    isScreenshot,
    isPro,
    authLoading,
    profileLoading,
  });

  useEffect(() => {
    if (!shouldShow) {
      return;
    }

    let cancelled = false;
    fetch("/api/ai-use-cases")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: AiUseCaseIntelligence | null) => {
        if (cancelled) {
          return;
        }

        setData(payload);
        setHasError(payload === null);
      })
      .catch(() => {
        if (!cancelled) {
          setHasError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [shouldShow]);

  if (!shouldShow) {
    return null;
  }

  if (!data) {
    const fallbackTimestamp = formatDataStatusTimestamp("2026-03-25T22:37:00Z");

    return (
      <>
        <style>{`.ai-use-cases-teaser { display: none !important; }`}</style>
        {hasError ? (
          <main className="detail-page ai-use-cases-page">
            <section className="detail-grid" style={{ marginTop: 24 }}>
              <section className="detail-panel detail-panel-wide">
                <DataStatusPanel
                  badge="Fallback snapshot"
                  title="Live AI use-case data is temporarily unavailable."
                  copy="Signal Eye is keeping the workflow visible with a preview snapshot so this page still demonstrates the shape of the product."
                  meta={
                    fallbackTimestamp
                      ? `Last successful preview reference: ${fallbackTimestamp}.`
                      : null
                  }
                  tone="fallback"
                  actionHref="/explore?lens=product"
                  actionLabel="Open product lens"
                />
                <div className="ai-use-case-cluster-grid" style={{ marginTop: 16 }}>
                  {AI_USE_CASE_PREVIEW_CLUSTERS.map((label) => (
                    <article className="ai-use-case-cluster-card" key={label}>
                      <div className="ai-use-case-cluster-top">
                        <div>
                          <p className="ai-use-case-cluster-kicker">Preview cluster</p>
                          <h3>{label}</h3>
                        </div>
                        <span className="trend-date-chip">Preview</span>
                      </div>
                      <p className="ai-use-case-cluster-copy">
                        Live tool associations and evidence-backed workflow
                        breakdowns appear here when the latest payload is
                        available.
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            </section>
          </main>
        ) : (
          <AiUseCasesSkeleton />
        )}
      </>
    );
  }

  return (
    <>
      <style>{`.ai-use-cases-teaser { display: none !important; }`}</style>
      <main className="detail-page ai-use-cases-page">
        <section className="detail-grid" style={{ marginBottom: 24 }}>
          <section className="detail-panel detail-panel-wide">
            <DataStatusPanel
              badge="Live dataset"
              title="This page is using the latest published AI use-case payload."
              copy="Clusters, tools, and evidence are derived from the current explorer publish, not a static marketing example."
              meta="Refresh state follows the published explorer payload cadence."
              tone="live"
            />
          </section>
        </section>
        <AiUseCasesContent intelligence={data} />
      </main>
    </>
  );
}
