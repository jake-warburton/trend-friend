import { readFileSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import { PricingTable } from "@/components/pricing-table";
import {
  DARK_THEME,
  LIGHT_THEME,
} from "@/lib/settings";

type ScreenshotManifest = Record<string, string>;

function loadScreenshotManifest(): ScreenshotManifest | null {
  try {
    const manifestPath = join(
      process.cwd(),
      "public",
      "screenshots",
      "manifest.json",
    );
    return JSON.parse(readFileSync(manifestPath, "utf-8"));
  } catch {
    return null;
  }
}

export const metadata = {
  title: "Signal Eye — Trend, Social and Ad intelligence",
  description:
    "See the signals that move before the market reacts. Signal Eye tracks live cross-source momentum so creators, founders, marketers, and investors can spot breakout trends with proof, freshness, and action-ready context.",
  keywords: [
    "trend intelligence platform",
    "emerging trends tool",
    "trend tracking software",
    "breakout topic detection",
    "trend forecasting",
    "market trend analysis",
    "content trend discovery",
    "startup trend signals",
    "exploding topics alternative",
    "treendly alternative",
  ],
  openGraph: {
    title: "Signal Eye — Spot Emerging Trends Before They Peak",
    description:
      "Monitor 24+ data sources for emerging trends. Momentum scoring, breakout predictions, and market signals — all in one dashboard.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Signal Eye — Spot Emerging Trends Before They Peak",
    description:
      "Monitor 24+ data sources for emerging trends. Momentum scoring, breakout predictions, and market signals.",
  },
};

const HOMEPAGE_PROOF_STORIES = [
  {
    id: "ai-agents",
    audience: "Founder signal",
    surfacedOn: "11 Mar 2026",
    coverage: "5 sources · 31 captured signals",
    sources: ["Product Hunt", "Reddit", "GitHub", "Hacker News", "X"],
    headline:
      "AI Agents showed up as a cross-source breakout, not a one-platform spike.",
    copy:
      "Use this kind of multi-source pattern to validate product and investment conviction before the category hardens.",
  },
  {
    id: "ai-memory",
    audience: "Builder signal",
    surfacedOn: "12 Mar 2026",
    coverage: "2 sources · 3 captured signals",
    sources: ["Product Hunt", "Reddit"],
    headline:
      "AI Memory surfaced as an earlier workflow signal while the conversation was still narrow.",
    copy:
      "This is the shape of idea you validate before it becomes a crowded, consensus category.",
  },
  {
    id: "data-leak",
    audience: "Operator signal",
    surfacedOn: "12 Mar 2026",
    coverage: "2 sources · 2 captured signals",
    sources: ["Hacker News", "Reddit"],
    headline:
      "Data Leak is a fast-moving discussion signal with immediate operational relevance.",
    copy:
      "Signal Eye is not only for idea discovery. It also helps teams spot conversations that can change risk, messaging, or product priority quickly.",
  },
] as const;

const LANDING_PERSONA_LINKS = [
  {
    href: "/explore?lens=content",
    label: "For creators",
    description: "See content-ready topics before they flatten out.",
  },
  {
    href: "/explore?lens=product",
    label: "For founders",
    description: "Find product demand before the market crowds in.",
  },
  {
    href: "/explore?lens=seo",
    label: "For marketers",
    description: "Prioritize topics with real momentum behind them.",
  },
  {
    href: "/explore?lens=investment",
    label: "For investors",
    description: "Filter for conviction signals, not just noise.",
  },
] as const;

const FALLBACK_SCREENSHOT_SETS = {
  [LIGHT_THEME]: {
    explorer: "/screenshots/explorer-light-v2.png",
    trendDetail: "/screenshots/trend-detail-light-v2.png",
    adIntelligence: "/screenshots/ad-intelligence-light-v2.png",
    socialIntelligence: "/screenshots/social-intelligence-light-v2.png",
  },
  [DARK_THEME]: {
    explorer: "/screenshots/explorer-dark-v2.png",
    trendDetail: "/screenshots/trend-detail-dark-v2.png",
    adIntelligence: "/screenshots/ad-intelligence-dark-v2.png",
    socialIntelligence: "/screenshots/social-intelligence-dark-v2.png",
  },
} as const;

type ScreenshotSet = {
  explorer: string;
  trendDetail: string;
  adIntelligence: string;
  socialIntelligence: string;
};

function getScreenshotSet(
  themeKey: typeof LIGHT_THEME | typeof DARK_THEME,
): ScreenshotSet {
  const manifest = loadScreenshotManifest();
  if (!manifest) return FALLBACK_SCREENSHOT_SETS[themeKey];
  const suffix = themeKey === DARK_THEME ? "dark" : "light";
  return {
    explorer:
      manifest[`explorer-${suffix}`] ??
      FALLBACK_SCREENSHOT_SETS[themeKey].explorer,
    trendDetail:
      manifest[`trend-detail-${suffix}`] ??
      FALLBACK_SCREENSHOT_SETS[themeKey].trendDetail,
    adIntelligence:
      manifest[`ad-intelligence-${suffix}`] ??
      FALLBACK_SCREENSHOT_SETS[themeKey].adIntelligence,
    socialIntelligence:
      manifest[`social-intelligence-${suffix}`] ??
      FALLBACK_SCREENSHOT_SETS[themeKey].socialIntelligence,
  };
}

export default async function Page() {
  const screenshotSet = getScreenshotSet(LIGHT_THEME);

  return (
    <main className="landing-page">
      <section className="landing-hero">
        <div className="landing-hero-content">
          <p className="landing-kicker">Proof-first trend intelligence</p>
          <h1>
            See the signals that move
            <br />
            <span className="landing-hero-accent">
              before the market reacts.
            </span>
          </h1>
          <p className="landing-subheadline">
            Signal Eye surfaced AI Agents on 11 Mar 2026 across 5 sources and
            31 captured signals. Use the same workflow to spot breakout creator,
            product, SEO, and investment opportunities with proof instead of
            hype.
          </p>
          <div className="landing-cta-group">
            <Link href="/signup" className="landing-cta-primary">
              Start for free
            </Link>
            <Link href="/explore" className="landing-cta-secondary">
              See live trends
            </Link>
          </div>
          <p className="landing-cta-note">
            No credit card required. Free tier available.
          </p>
          <div className="landing-persona-links" aria-label="Primary workflows">
            {LANDING_PERSONA_LINKS.map((persona) => (
              <Link
                key={persona.href}
                href={persona.href}
                className="landing-persona-link"
              >
                <strong>{persona.label}</strong>
                <span>{persona.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-hero-screenshot">
        <LandingScreenshot
          alt="Signal Eye explorer dashboard"
          height={1024}
          priority
          src={screenshotSet.explorer}
          width={1440}
        />
      </section>

      <section className="landing-proof-section">
        <div className="landing-proof-intro">
          <p className="landing-kicker">Three recent signals</p>
          <h2>Real topics from the feed, with dates and source coverage.</h2>
          <p className="landing-features-lead">
            These are not abstract claims about what Signal Eye might catch.
            They are examples of what the product has already surfaced and how
            different buyers could act on it.
          </p>
        </div>
        <div className="landing-proof-grid">
          {HOMEPAGE_PROOF_STORIES.map((story) => (
            <article className="landing-proof-card" key={story.id}>
              <div className="landing-proof-card-top">
                <span className="landing-proof-audience">{story.audience}</span>
                <span className="trend-date-chip">{story.coverage}</span>
              </div>
              <h3>
                <Link href={`/trends/${story.id}`}>{story.headline}</Link>
              </h3>
              <p>{story.copy}</p>
              <dl className="landing-proof-meta">
                <div>
                  <dt>First surfaced</dt>
                  <dd>{story.surfacedOn}</dd>
                </div>
                <div>
                  <dt>Sources</dt>
                  <dd>{story.sources.join(", ")}</dd>
                </div>
              </dl>
              <Link className="landing-proof-link" href={`/trends/${story.id}`}>
                Review trend detail
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-stats">
        <div className="landing-stats-grid">
          <div className="landing-stat-item">
            <strong>24+</strong>
            <span>data sources monitored</span>
          </div>
          <div className="landing-stat-item">
            <strong>Real-time</strong>
            <span>signal aggregation</span>
          </div>
          <div className="landing-stat-item">
            <strong>6</strong>
            <span>trend stages tracked</span>
          </div>
          <div className="landing-stat-item">
            <strong>Free</strong>
            <span>to start</span>
          </div>
        </div>
      </section>

      <section className="landing-problem">
        <div className="landing-problem-content">
          <h2>
            By the time a trend is obvious, you&apos;ve already missed it.
          </h2>
          <p>
            Everyone uses the same tools. Everyone watches the same feeds. So
            everyone reacts at the same time — too late to get ahead.
          </p>
          <p>
            Signal Eye tracks weak signals across developer forums, research
            papers, package registries, prediction markets, and social platforms
            to find what&apos;s gaining momentum <em>now</em>, not next month.
          </p>
        </div>
      </section>

      <section className="landing-how-it-works">
        <h2>From raw signal to actionable insight.</h2>
        <div className="landing-steps-grid">
          <article className="landing-step">
            <span className="landing-step-number">01</span>
            <h3>Aggregate</h3>
            <p>
              We continuously ingest data from 18+ sources: Reddit, Hacker News,
              GitHub, arXiv, npm, PyPI, Product Hunt, YouTube, Google Trends,
              Polymarket, Wikipedia and more.
            </p>
          </article>
          <article className="landing-step">
            <span className="landing-step-number">02</span>
            <h3>Score</h3>
            <p>
              Every topic gets a transparent trend score based on growth
              velocity, cross-source validation, and stage classification:
              Nascent, Rising, Breakout, Validated, Cooling.
            </p>
          </article>
          <article className="landing-step">
            <span className="landing-step-number">03</span>
            <h3>Act</h3>
            <p>
              Filter by use case — SEO, content, product ideas, investment — and
              get directly to what matters for you.
            </p>
          </article>
        </div>
      </section>

      <section className="landing-features">
        <div className="landing-features-intro">
          <h2>Everything you need to move first.</h2>
          <p className="landing-features-lead">
            A complete toolkit for discovering, tracking, and acting on emerging
            trends across the internet.
          </p>
        </div>
        <div className="landing-features-showcase">
          <div className="landing-showcase-screenshot">
            <LandingScreenshot
              alt="Signal Eye trend detail view"
              className="landing-screenshot-frame-sm"
              height={1080}
              src={screenshotSet.trendDetail}
              width={1440}
            />
          </div>
          <div className="landing-features-list">
            <article className="landing-feature-card">
              <h3>Multi-source explorer</h3>
              <p>
                Browse and filter ranked trends across every source, stage,
                audience, market, and language.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>Trend score & history</h3>
              <p>
                See not just where a trend is, but where it&apos;s been — score
                history charts, seasonality analysis, geo distribution.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>Lens presets</h3>
              <p>
                Switch between Discovery, SEO, Content, Product, and Investment
                views with one click.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>Watchlists & alerts</h3>
              <p>
                Save topics to watchlists and get notified when a trend crosses
                your score threshold.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>Market footprint</h3>
              <p>
                See real-world evidence: top Google results, YouTube coverage,
                and search volume data.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>Shareable collections</h3>
              <p>
                Publish watchlists to the community or share private links with
                an expiry date.
              </p>
            </article>
            <article className="landing-feature-card">
              <h3>API & CSV export</h3>
              <p>
                Integrate trend data into your own tools and workflows.{" "}
                <em className="landing-pro-badge">Pro</em>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="landing-use-cases">
        <h2>Choose the lens that matches how you make decisions.</h2>
        <div className="landing-personas-grid">
          <article className="landing-persona-card">
            <h3>Content creators</h3>
            <p>
              Know what your audience will care about next week, not last week.
              Plan content around trends that are rising, not already peaking.
            </p>
            <Link className="landing-persona-card-link" href="/explore?lens=content">
              Open content lens
            </Link>
          </article>
          <article className="landing-persona-card">
            <h3>Indie hackers & builders</h3>
            <p>
              Spot underserved problems before the market gets crowded. Signal
              Eye&apos;s Build Ideas lens surfaces developer trends with low
              competition and rising demand.
            </p>
            <Link className="landing-persona-card-link" href="/explore?lens=product">
              Open product lens
            </Link>
          </article>
          <article className="landing-persona-card">
            <h3>Founders & investors</h3>
            <p>
              Get a read on emerging categories and market momentum before it
              shows up in TechCrunch. Validate thesis ideas with cross-source
              signal data.
            </p>
            <Link className="landing-persona-card-link" href="/explore?lens=investment">
              Open investment lens
            </Link>
          </article>
          <article className="landing-persona-card">
            <h3>Marketers & SEO teams</h3>
            <p>
              Find keywords and topics with genuine momentum behind them. Move
              before your competitors even know the trend exists.
            </p>
            <Link className="landing-persona-card-link" href="/explore?lens=seo">
              Open SEO lens
            </Link>
          </article>
        </div>
      </section>

      <section className="landing-app-preview">
        <div className="landing-preview-content">
          <h2>See it in action</h2>
          <p>
            Real-time trend scoring, Social and Ad intelligence, all in one
            tool.
          </p>
        </div>
        <div className="landing-preview-screenshots">
          <LandingScreenshot
            alt="Signal Eye ad intelligence dashboard"
            className="landing-screenshot-frame-sm"
            height={1080}
            src={screenshotSet.adIntelligence}
            width={1440}
          />
          <LandingScreenshot
            alt="Signal Eye social intelligence dashboard"
            className="landing-screenshot-frame-sm"
            height={1080}
            src={screenshotSet.socialIntelligence}
            width={1440}
          />
        </div>
      </section>

      <PricingTable />

      <section className="landing-final-cta">
        <div className="landing-final-cta-inner">
          <h2>The next big thing is already showing up in the data.</h2>
          <p>Signal Eye is watching. Are you?</p>
          <Link href="/signup" className="landing-cta-primary">
            Start for free
          </Link>
          <p className="landing-final-note">
            Join founders, creators, and investors who spotted their next
            opportunity in the signal, not the noise.
          </p>
        </div>
      </section>
    </main>
  );
}

function LandingScreenshot({
  alt,
  src,
  width,
  height,
  className,
  priority = false,
}: {
  alt: string;
  src: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  const frameClassName = className
    ? `landing-screenshot-frame ${className}`
    : "landing-screenshot-frame";

  return (
    <div className={frameClassName}>
      <div className="landing-screenshot-bar">
        <span />
        <span />
        <span />
      </div>
      <Image
        alt={alt}
        className="landing-screenshot-image"
        height={height}
        priority={priority}
        src={src}
        width={width}
      />
    </div>
  );
}
