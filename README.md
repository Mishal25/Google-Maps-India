# TurnBuffer
Mishal Patel · Independent Google Maps India product study · #ProveItWithIRYS

**A route can win on average and lose on interview day.** A useful thing to show before a deadline-sensitive trip is whether the cost of one missed turn exceeds the time the traveler has to spare.

Open index.html in a browser. It runs offline without keys, tracking or installation. Run `node test.cjs` for model and rendering checks. The page can be hosted as a static site.

## A reproducible example
Assume one junction on each route, a 10% chance of missing it, and no other delays. These are invented inputs for a sensitivity analysis.

| Route | Normal | With miss | Mean | On time by 24 min | By 25 min | By 32 min |
|---|---:|---:|---:|---:|---:|---:|
| Flyover |20|32|21.2|90%|90%|100%|
| Local road |22|25|22.3|90%|100%|100%|

Adding just one minute to a 24-minute budget changes the ranking. Only the local road can now absorb a mistake. At 32 minutes both can. With equal miss probability p, the flyover wins on mean time when 20 + 12p < 22 + 3p, or p < 2/9. Throughout 25 to under 32 minutes, the local route wins on punctuality for any positive p. A deadline-aware cue should appear selectively. A permanent “simpler route” preference would miss that distinction.

## Evidence and boundaries
- [Google India, 2024](https://blog.google/intl/en-in/products/explore-communicate/six-ways-were-enabling-more-efficient-and-sustainable-journeys-on-google-maps-in-india-powered-by-ai-and-local-partners/) discusses Indian road constraints and flyover guidance.
- [Google India, subsequent update](https://blog.google/intl/en-in/products/explore-communicate/google-maps-in-india-enhancing-every-way-you-travel-with-india-first-features/) describes adding voice support for flyovers. These announcements establish product context. They do not quantify missed turns.
- [Duckham and Kulik, Simplest Paths](https://duckham.org/wp-content/uploads/2020/05/Simplest-paths-automated-route-selection-for-navigation.pdf) explores route simplicity. The proposed contribution is a deadline-specific comparison shown at route selection. No claim of worldwide novelty or access to proprietary routing logic.

## Go to market
Start with Ahmedabad placement cells. Share a free English/Gujarati trip-planning exercise via interview reminder messages. Measure invitations → completed simulations → voluntary reuse for a second appointment. If useful, offer the comparison to campus transport apps through a pilot integration.

Randomly assign participants to standard ETA cards or ETA plus missed-exit times, counterbalance route order and give both groups identical scenario assumptions. Measure the difference in the proportion choosing the more punctual route at 25 minutes. Report confidence intervals. Proposed decision rule: seek at least a 10-point lift with a positive lower 95% confidence bound and under five seconds of additional median decision time. Check whether users unnecessarily avoid the faster route at 32 minutes. A null result would weaken the case for shipping.

Before any live pilot, estimate detours by comparing permitted onward routes from each branch at matched departure times. Validate against consented trips, account for traffic and multiple errors, and suppress low-confidence estimates. Never induce missed turns in traffic. A simulation cannot establish actual arrival improvements.

## AI workflow
ChatGPT with web search located product announcements and related academic work. Comparing them helped separate guidance from recovery costs. Codex built the simulator and checked boundary cases. No IRYS account or API was used. No interviews or field trials have been conducted.
