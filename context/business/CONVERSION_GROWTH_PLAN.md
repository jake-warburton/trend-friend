# Conversion & Monetization Plan

This plan turns the current product into something that is easier to trust,
easier to adopt, and easier to justify paying for.

It is based on inspection of the live localhost product surfaces:

- landing page
- explorer
- trend detail
- AI Use Cases
- Social Intelligence
- Ad Intelligence
- community watchlists

## Goals

1. Increase visitor-to-signup conversion.
2. Increase signup-to-activation conversion.
3. Increase free-to-paid conversion.
4. Increase week-1 retention by making Signal Eye a monitoring product, not
   just a dashboard.

## North Star Metrics

- Landing page CTA click-through rate
- Signup completion rate
- Percentage of new users who create a watchlist in first session
- Percentage of new users who enable at least one alert or digest
- Free-to-Pro conversion rate
- Weekly active users
- Percentage of premium pages that show live or credible fallback data

## Core Problems

### 1. The homepage sells capability more than proof

The current site explains what Signal Eye is, but does not prove early enough
that the product helps users make better decisions.

### 2. The product is insight-rich but action-light

Trend detail pages explain what is happening, but they do not yet convert that
insight into concrete next steps for creators, founders, marketers, or
investors.

### 3. Some premium surfaces weaken trust

If a paid page lands on an empty state or stale data, the user reads it as a
product reliability issue rather than a temporary data issue.

### 4. Activation is too passive

Users can browse, but the product does not immediately help them define what to
track or what they want to be notified about.

### 5. Monetization is feature-based rather than outcome-based

The current packaging is closer to "extra tabs and exports" than "a system that
helps me spot and act on opportunities before competitors do."

## Plan

## Phase 1: Trust And Proof

Timeline: 1-2 weeks

Objective:
Make the product feel credible and useful within the first 30 seconds.

Ticket breakdown:

- [PHASE_1_TRUST_AND_PROOF_TICKETS.md](/Users/jakewarburton/Documents/repos/trend-friend/context/business/PHASE_1_TRUST_AND_PROOF_TICKETS.md)

Scope:

- Replace the homepage hero support content with 2-3 concrete "caught early"
  examples
- Add visible freshness metadata to premium pages and key trend surfaces
- Add source-health and last-successful-refresh language where data may be
  missing
- Replace empty premium states with curated fallback data or a recent published
  snapshot
- Add one visible proof section for each buyer type:
  creators, founders, marketers, investors

Acceptance:

- A new visitor can see a real example of Signal Eye value without scrolling
  deep into the site
- No premium page feels dead, broken, or abandoned when live data is missing
- Data recency is understandable without reading documentation

Success metrics:

- Higher homepage CTA click-through
- Lower bounce rate from premium teaser pages

## Phase 2: Activation And Monitoring

Timeline: 1-2 weeks

Objective:
Turn signups into users with something worth coming back for.

Scope:

- Add role-based onboarding:
  creator, founder, marketer, investor, researcher
- Ask new users which markets, categories, or topics they want to track
- Create a default watchlist during onboarding
- Prompt for alert or digest delivery during first-run setup
- Add a visible "follow this trend" action on explorer cards and trend detail
  pages

Acceptance:

- A new user can finish setup with a saved watchlist in one guided flow
- Alert setup is part of activation, not buried in settings
- The app has a clear reason to contact the user again

Success metrics:

- Higher watchlist creation rate in session one
- Higher alert or digest setup rate
- Higher week-1 retention

## Phase 3: Actionable Outputs

Timeline: 2-3 weeks

Objective:
Make users feel that Signal Eye helps them decide what to do next.

Scope:

- Add an "Act on this trend" block to trend detail pages
- Generate structured outputs by lens:
  discovery, SEO, content, product, investment
- Include:
  content angles, keyword ideas, startup/problem ideas, ad hooks, audience
  notes, and risk notes
- Add lightweight teaser outputs on explorer cards to encourage detail-page
  clicks
- Promote AI Use Cases as a concrete workflow, not just another intelligence
  page

Acceptance:

- A user can leave any top trend page with 3-5 next actions
- Each persona sees practical value, not just analysis
- Paid upsell can point to outcomes instead of abstract features

Success metrics:

- Higher trend-detail engagement
- Higher click-through from explorer to detail
- Higher free-to-paid conversion on action-gated outputs

## Phase 4: Monetization Packaging

Timeline: 1 week

Objective:
Make the paid plan easy to understand and easy to justify.

Scope:

- Rewrite pricing around outcomes, not module names
- Reframe Pro as:
  alerts, recurring briefs, actionable outputs, deeper intelligence, export,
  and monitoring
- Add contextual upgrade moments at the point of intent:
  export, follow, alert, save more, unlock deeper outputs
- Add proof to pricing:
  sample brief, sample alert, sample action output
- Revisit price positioning after value presentation is stronger

Acceptance:

- A user can explain in one sentence why Pro exists
- Upgrade prompts appear when value is obvious, not randomly
- Pricing page demonstrates delivered value, not just access control

Success metrics:

- Higher pricing-page conversion
- Higher upgrade initiation rate from in-product gates

## Phase 5: Social Proof And Growth Loops

Timeline: 1-2 weeks

Objective:
Make the product feel alive and worth sharing.

Scope:

- Surface community watchlists on the homepage and in main navigation
- Add "popular this week" and "most-followed" proof blocks
- Let users clone shared watchlists into their own workspace
- Highlight recent wins, shared collections, and public theses
- Use community artifacts as marketing proof for what people are tracking

Acceptance:

- Users can discover community watchlists without hunting for them
- Shared collections support both acquisition and retention
- The product feels active even before a user creates their own system

Success metrics:

- Higher share activity
- Higher watchlist clone rate
- More returning users via shared or public collections

## Recommended Order

1. Phase 1: Trust And Proof
2. Phase 2: Activation And Monitoring
3. Phase 3: Actionable Outputs
4. Phase 4: Monetization Packaging
5. Phase 5: Social Proof And Growth Loops

This order is intentional:

- trust problems block conversion immediately
- activation problems block retention immediately after signup
- actionable outputs make the paid product more defensible
- pricing works better after the value story is sharper
- growth loops amplify the system after the core experience is credible

## Explicit Non-Goals

- adding more data sources before trust and packaging improve
- enterprise features
- broad redesign work that does not improve proof, activation, or monetization
- deep ML work for the sake of sophistication

## Immediate Next Actions

1. Define the 3 homepage proof stories to feature.
2. Specify the freshness and fallback pattern for every premium page.
3. Design the onboarding flow that creates a watchlist and digest in one pass.
4. Define the first version of the "Act on this trend" output schema.
5. Rewrite pricing copy around outcomes and recurring value.
