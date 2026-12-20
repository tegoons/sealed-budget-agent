# Terminal 3 Build+Scale — research notes (checked 19 Dec 2026)

## Official / primary URLs
- Grant page: https://dorahacks.io/hackathon/t3-build-scale-grant
  (direct text fetch failed in this lane; content verified via mirror below +
  multiple aggregators quoting it — parent should eyeball the live page before submit)
- Mirror of grant text: https://www.hackathonradar.com/database/hackathon/terminal-3-build-scale-agent-micro-grant-2026
- Claim key + credits: https://docs.terminal3.io/developers/adk/get-started/prerequisites/request-test-tokens
- Quickstart: https://docs.terminal3.io/developers/adk/get-started/quickstart
- Create organisation: https://docs.terminal3.io/developers/adk/get-started/create-organisation
- ADK overview: https://docs.terminal3.io/developers/adk/overview/what-is-adk
- Member delegation: https://docs.terminal3.io/developers/adk/get-started/member-delegation
- SDK reference: https://docs.terminal3.io/developers/adk/reference
- Developer Telegram: https://t.me/terminal3developer · X: https://x.com/terminal3io

## Rules as published
- Window: 10 Nov 2026 06:00 UTC → **24 Dec 2026 15:59 UTC (22:59 WIB)**.
- Prize: **US$1,800 cash micro-grant pool for top 2** builders (split not stated).
- All T3 credits consumed during the program are covered by Terminal 3;
  scale-up credits after; top teams referred to Google Cloud startup program
  (>$100k GCP credits if eligible); Agent Directory listing; co-marketing support.
- **Traction 80%**: highest user adoption wins — gauged by *credits consumed
  across your set of unique DIDs* + submitted user dashboard/analytics/proof.
- **Visibility 20%**: follow @terminal3io, participate in Developer TG,
  social impressions/engagement (tag @terminal3io for amplification).
- Existing builds allowed; success = integrating T3 SDK so an existing user
  base counts. AI-built code allowed, but "refrain from simply submitting AI
  generated code [without] actual execution for user adoption."
- **Explicitly not for**: "Bounty hunters and anyone who just spams projects by
  using AI to build hopefully to get some prizes. This is not for you."
- Submission (per aggregators quoting DoraHacks): code repository link
  (GitHub/GitLab/Bitbucket) + demo video. Exact form fields not verified —
  parent must check live form (this lane cannot live-browser).
- Eligibility/geography/solo: no restriction stated on mirrored text;
  "people looking to build real products and ideally scale into a company."

## Developer key / credits (official docs)
- **Free, self-serve, no approval/waitlist.** Sign in with a **work email** on
  the claim page; developer key + test credits issued instantly; campaign code
  may add credits. Key shown **once**, cannot be retrieved — copy immediately.
  `did:t3n` + credits auto-linked. Open question for parent: whether a Gmail
  address is accepted as "work email" (docs don't say; a competitor repo says
  "sign in with a work email" too). If Gmail is rejected, that is a hard blocker
  unless user has a work-domain email — do NOT fabricate one.
- Sandbox: 20,000 free testnet credits per account (product page).
- Organisation required even solo: only org admin can create/fund agents;
  agents pay for their own calls, balance starts at zero; fund from own
  balance (`fundAgent`, 1 credit = 1,000,000 base units).
- SDK: `npm install @terminal3/t3n-sdk` (latest; frequent breaking minors).
  `T3nClient` requires `trustAnchor` (`resolveTrustAnchor(env)`);
  handshake → authenticate → read `tenantDid` from session.
- TEE contract: Rust→WASM, `tenant.contracts.register({tail,version,wasm})`;
  invoke via `executeAndDecode` or stateless `invoke()` with org agent API key.
- Delegation: data owner grants agent access per function (one function per
  grant row); no grant = refused before contract runs.

## Field size / competition signal
- HackathonRadar (third-party): **241 participants, ~21 estimated projects**.
  Not an official DoraHacks count; actual submitted BUIDLs not verified.
- At least one competitor is already live on T3 since 24–25 Nov
  (github.com/catalysdrop/escrowlens: TEE contract registered, demo video,
  traction push planned weekly to 24 Dec) — i.e. ~4 weeks head start.
- Entries have been open since 10 Nov; we would enter with ~5 days left.

## Honest win assessment (19 → 24 Dec)
- Traction is 80% and is measured in **unique DIDs consuming credits** — that
  means every counted user must onboard a Terminal 3 identity (work-email
  claim / delegation flow), not just visit a webpage. That is heavy friction
  for cold organic users in 5 days, especially with a small X following
  (~10 followers) and no existing product user base to migrate.
- Realistic lawful outcome: a working T3-integrated demo + maybe a handful to
  low-tens of genuine users if the TG/X posts land; top-2 vs teams running
  since November (some with existing users, explicitly advantaged) is
  **unlikely — estimate <5%**, and only plausible if most of the ~21 estimated
  projects never actually shipped traction. Visibility 20% is the more
  attainable slice but cannot carry an 80%-traction score.
- Organizer explicitly warns bounty-hunter/spam entries are not wanted:
  fake users/DIDs would be both against lane rules and likely detectable
  (credits-per-DID pattern). Do not attempt.
- Value case for still submitting: free credits, Agent Directory listing,
  a real portfolio piece with a personal story (cafe worker, phone-only),
  possible co-marketing. Cost: parent time for key claim + TEE port + video.
  Treat $1,800 as a long shot, not expected income.
