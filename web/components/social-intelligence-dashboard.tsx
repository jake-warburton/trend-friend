"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  DataStatusPanel,
  formatDataStatusTimestamp,
} from "@/components/data-status-panel";
import { BreakingFeedSection } from "@/components/explorer/breaking-feed-section";
import { TrendingCarousel } from "@/components/explorer/trending-carousel";
import {
  SOCIAL_PREVIEW_HASHTAGS,
  SOCIAL_PREVIEW_TOPICS,
} from "@/lib/premium-previews";
import type { BreakingFeed } from "@/lib/types";

const SocialGeoMap = dynamic(
  () => import("@/components/social-geo-map").then((mod) => mod.SocialGeoMap),
  { ssr: false, loading: () => <div className="skeleton-pulse" style={{ width: "100%", height: 280, borderRadius: 12 }} /> },
);

interface TrendingTopic {
  name: string;
  category: string;
  location: string;
  tweet_volume: number | null;
  domain_context: string | null;
  fetched_at: string;
}

interface HashtagResponse {
  trends?: TrendingTopic[];
  latestFetchedAt?: string | null;
}

function Skeleton() {
  return (
    <div className="social-intel-wrap">
      <div className="social-intel-header">
        <div className="skeleton-pulse" style={{ width: 240, height: 26, borderRadius: 6 }} />
        <div className="skeleton-pulse" style={{ width: 340, height: 14, borderRadius: 4, marginTop: 8 }} />
      </div>
      <div className="skeleton-pulse" style={{ width: "100%", height: 120, borderRadius: 12, marginTop: 24 }} />
      <div className="skeleton-pulse" style={{ width: "100%", height: 200, borderRadius: 12, marginTop: 16 }} />
    </div>
  );
}

export function formatSocialTimestamp(timestamp: string | null | undefined): string | null {
  if (!timestamp) {
    return null;
  }

  const parsed = new Date(timestamp);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(parsed);
}

function SocialPreviewSnapshot() {
  return (
    <section className="social-intel-preview">
      <h2>Preview snapshot</h2>
      <div className="social-intel-preview-tags">
        {SOCIAL_PREVIEW_HASHTAGS.map((tag) => (
          <span className="social-intel-preview-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
      <div className="adi-section" style={{ marginTop: 8 }}>
        <div className="adi-table-wrap">
          <table className="adi-table">
            <thead>
              <tr>
                <th className="adi-th adi-th-left">Topic</th>
                <th className="adi-th adi-th-left">Category</th>
                <th className="adi-th adi-th-left">Location</th>
                <th className="adi-th adi-th-right">Volume</th>
              </tr>
            </thead>
            <tbody>
              {SOCIAL_PREVIEW_TOPICS.map((topic) => (
                <tr className="adi-row" key={topic.name}>
                  <td className="adi-td">{topic.name}</td>
                  <td className="adi-td">{topic.category}</td>
                  <td className="adi-td">{topic.location}</td>
                  <td className="adi-td adi-td-right adi-td-mono">{topic.volume}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function SocialIntelligenceDashboard() {
  const [trendingTopics, setTrendingTopics] = useState<TrendingTopic[] | null>(null);
  const [breakingFeed, setBreakingFeed] = useState<BreakingFeed | null>(null);
  const [latestFetchedAt, setLatestFetchedAt] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch("/api/trends/hashtags").then((r) => r.ok ? r.json() : null),
      fetch("/api/breaking").then((r) => r.ok ? r.json() : null),
    ])
      .then(([hashtagData, feedData]: [HashtagResponse | null, BreakingFeed | null]) => {
        setTrendingTopics(hashtagData?.trends ?? []);
        setLatestFetchedAt(hashtagData?.latestFetchedAt ?? null);
        setBreakingFeed(feedData);
        setHasError(false);
      })
      .catch(() => {
        setHasError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <>
        <style>{`.social-intel-teaser { display: none !important; }`}</style>
        <Skeleton />
      </>
    );
  }

  const hasTrendingTopics = (trendingTopics?.length ?? 0) > 0;
  const hasBreakingItems = (breakingFeed?.items?.length ?? 0) > 0;
  const lastUpdatedLabel = formatSocialTimestamp(latestFetchedAt ?? breakingFeed?.updatedAt ?? null);
  const fallbackTimestamp = formatDataStatusTimestamp("2026-03-25T22:37:00Z");

  if (hasError) {
    return (
      <>
        <style>{`.social-intel-teaser { display: none !important; }`}</style>
        <div className="social-intel-wrap">
          <div className="social-intel-header">
            <h1>Social Intelligence</h1>
            <p>Real-time trending topics and breaking news from curated X accounts.</p>
          </div>
          <DataStatusPanel
            badge="Fallback snapshot"
            title="Live social feeds are temporarily unavailable."
            copy="Signal Eye is showing a preview snapshot instead of a dead page so you can still review the shape of the dataset."
            meta={
              fallbackTimestamp
                ? `Last successful preview reference: ${fallbackTimestamp}.`
                : null
            }
            tone="fallback"
            actionHref="/explore?lens=content"
            actionLabel="Open content lens"
          />
          <SocialPreviewSnapshot />
        </div>
      </>
    );
  }

  if (!hasTrendingTopics && !hasBreakingItems) {
    return (
      <>
        <style>{`.social-intel-teaser { display: none !important; }`}</style>
        <div className="social-intel-wrap">
          <div className="social-intel-header">
            <h1>Social Intelligence</h1>
            <p>Real-time trending topics and breaking news from curated X accounts.</p>
          </div>
          <DataStatusPanel
            badge="Fallback snapshot"
            title="No fresh social publish is available right now."
            copy="The live social and breaking feed publish is quiet, so this page is falling back to a preview snapshot instead of hiding the workflow."
            meta={
              lastUpdatedLabel
                ? `Last successful social refresh: ${lastUpdatedLabel}.`
                : fallbackTimestamp
                  ? `Last successful preview reference: ${fallbackTimestamp}.`
                  : null
            }
            tone="warning"
            actionHref="/explore?lens=content"
            actionLabel="Open content lens"
          />
          <SocialPreviewSnapshot />
        </div>
      </>
    );
  }

  return (
    <>
      <style>{`.social-intel-teaser { display: none !important; }`}</style>
      <div className="social-intel-wrap">
        <div className="social-intel-header">
          <h1>Social Intelligence</h1>
          <p>Real-time trending topics and breaking news from curated X accounts.</p>
        </div>
        <DataStatusPanel
          badge="Live feed"
          title="Current published social data is available."
          copy="This view is using the latest published social and breaking-news snapshot."
          meta={
            lastUpdatedLabel
              ? `Last successful social refresh: ${lastUpdatedLabel}.`
              : null
          }
          tone="live"
        />
        <SocialGeoMap
          trends={trendingTopics ?? []}
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />
        <TrendingCarousel trends={trendingTopics} selectedLocation={selectedLocation} />
        <BreakingFeedSection feed={breakingFeed} />
      </div>
    </>
  );
}
