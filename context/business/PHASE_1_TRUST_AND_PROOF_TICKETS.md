# Phase 1 Tickets: Trust And Proof

This file breaks Phase 1 of the conversion plan into implementation-ready
tickets.

Source plan:

- [CONVERSION_GROWTH_PLAN.md](/Users/jakewarburton/Documents/repos/trend-friend/context/business/CONVERSION_GROWTH_PLAN.md)

## Phase Goal

Make Signal Eye feel credible and useful within the first 30 seconds for a new
visitor, and make every premium surface feel alive even when live data is
missing.

## Execution Order

1. Define proof content
2. Ship homepage proof modules
3. Ship freshness and fallback UI primitives
4. Apply those primitives to premium pages
5. Instrument and verify conversion changes

## Ticket 1: Define Homepage Proof Stories

Outcome:
Agree on the 3 concrete examples the homepage will use to prove Signal Eye
value.

Scope:

- Select 3 trends already present in product data
- For each trend, write:
  - when Signal Eye first surfaced it
  - which sources drove confidence
  - why it mattered for a buyer type
  - what a user could have done with that signal
- Choose one buyer type for each story:
  creator, founder, marketer, investor

Deliverables:

- Final proof-story copy deck
- Supporting screenshots or data references for each example
- Approved ordering for homepage placement

Acceptance:

- The team can point to 3 proof stories without further research
- Each story maps to a clear user outcome, not just a trend name

Dependencies:

- None

## Ticket 2: Homepage Proof-First Rewrite

Outcome:
The homepage sells proof and use-case fit before feature inventory.

Scope:

- Rewrite hero support content around real proof, not generic capability
- Add a visible proof module above the current feature-heavy sections
- Add persona-specific entry points with distinct CTA copy
- Add one concise "why now" explanation for each proof story
- Preserve the current visual system unless it blocks clarity

Deliverables:

- Updated homepage hero and above-the-fold layout
- Proof-story section
- Persona CTA section

Acceptance:

- A new visitor can understand what the product does and why it matters without
  scrolling to pricing
- Homepage messaging answers "why should I trust this?" within the first screen

Dependencies:

- Ticket 1

## Ticket 3: Freshness And Source-Health UI Primitives

Outcome:
The app has a consistent language for freshness, last successful refresh, and
fallback state.

Scope:

- Define reusable UI patterns for:
  - live
  - delayed
  - stale but available
  - fallback snapshot
  - no data
- Define copy rules for each state
- Add a standard location for freshness metadata on premium pages and other
  high-trust surfaces

Deliverables:

- Freshness badge or status component
- Fallback-state component
- Copy rules for source health messaging

Acceptance:

- Every page can represent freshness and fallback using the same system
- Users can distinguish "temporarily stale" from "broken" from "preview data"

Dependencies:

- None

## Ticket 4: Premium Page Fallback And Empty-State Hardening

Outcome:
No premium page feels dead when live data is unavailable.

Scope:

- Apply the new freshness and fallback primitives to:
  - Social Intelligence
  - Ad Intelligence
  - AI Use Cases where relevant
- Replace hard empty states with:
  - recent published snapshot
  - curated demo payload
  - last successful run metadata
- Add clear copy for what live Pro data unlocks beyond the fallback

Deliverables:

- Updated premium page states
- Demo or fallback payload strategy for each page
- Last-successful-refresh display where applicable

Acceptance:

- A visitor never lands on a premium page that reads as abandoned
- The product stays persuasive even during data gaps

Dependencies:

- Ticket 3

## Ticket 5: Trend Surface Trust Pass

Outcome:
The main trend workflow communicates data recency and evidence quality more
clearly.

Scope:

- Add freshness and source-confidence cues to:
  - explorer top-level surfaces
  - trend detail pages
  - key source-driven modules
- Make it easier to see when evidence is recent and which source families are
  contributing
- Keep the current scoring model intact; this is a trust layer, not a scoring
  change

Deliverables:

- Explorer trust cues
- Trend detail freshness and evidence cues
- Updated copy where source coverage or confidence is not obvious

Acceptance:

- Users can tell whether a trend is current, well-supported, or sparse without
  reading docs
- Trust improves without adding major interaction complexity

Dependencies:

- Ticket 3

## Ticket 6: Proof And Conversion Instrumentation

Outcome:
Phase 1 changes can be measured instead of judged by taste.

Scope:

- Track homepage CTA clicks
- Track proof-module interactions
- Track premium teaser page exits vs progression
- Track signup starts from homepage and premium pages
- Define the before/after comparison window

Deliverables:

- Event list
- Named KPIs for Phase 1 launch
- Launch-readiness checklist for measurement

Acceptance:

- The team can tell whether the trust-and-proof changes helped conversion
- Each new proof module has at least one measurable interaction

Dependencies:

- None

## Ticket 7: QA And Launch Review

Outcome:
Phase 1 ships as one coherent trust upgrade rather than a set of disconnected
patches.

Scope:

- Review all new proof messaging for consistency
- Review all freshness and fallback states using seeded failure scenarios
- Check mobile and desktop presentation
- Confirm no premium page regresses to a dead end
- Confirm analytics are firing for launch KPIs

Deliverables:

- QA checklist
- Launch signoff
- Post-launch metric review plan

Acceptance:

- The homepage, explorer, and premium pages tell the same trust story
- All Phase 1 KPIs can be observed after launch

Dependencies:

- Tickets 2-6

## Suggested Sprint Split

### Sprint A

- Ticket 1: Define Homepage Proof Stories
- Ticket 2: Homepage Proof-First Rewrite
- Ticket 6: Proof And Conversion Instrumentation

### Sprint B

- Ticket 3: Freshness And Source-Health UI Primitives
- Ticket 4: Premium Page Fallback And Empty-State Hardening
- Ticket 5: Trend Surface Trust Pass
- Ticket 7: QA And Launch Review

## Definition Of Done

Phase 1 is done when:

1. The homepage leads with proof instead of feature inventory.
2. Premium pages have trustworthy fallback behavior.
3. Freshness and source-health messaging is consistent across the core product.
4. Conversion changes are measurable.
