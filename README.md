# Sealed Budget Agent 🔒

**Ask an AI about your money without telling it your salary.**

Gig and cafe workers ask chatbots "can I afford this?" — and paste their exact
income, expenses, and savings into a chat log to do it. Sealed Budget Agent
seals those exact numbers and only ever answers **yes/no** and **coarse bands**
(savings-rate band, runway band). The assistant helping you never sees the figures.

Built for the **Terminal 3 Build+Scale Agent Micro Grant** (DoraHacks, closes
24 Dec 2026 15:59 UTC). Terminal 3's Agent Developer Kit lets an agent work with
sensitive private data inside a TEE without exposing it — this agent is designed
so the sealed profile lives in a T3 tenant map and the yes/no logic runs as a
TEE contract.

> **Live status (20 Dec 2026):** connected to Terminal 3 sandbox with
> `@terminal3/t3n-sdk` 5.49.0 (`src/t3-live.mjs`, key from env only).
> Authenticated user DID `did:t3n:4c2a415195ad7efb9e3242f66015dbb5cfe16710`
> (20,000 test credits claimed), organisation
> `did:t3n:4e79eaf6d29c7f6ebc74293df3458f08d28a7a90`, agent
> `did:t3n:e5be09a5faa630d8949b6a83644963a2fd8fe420` created and funded with
> 1,000 credits (fund seq 39708). Remaining production step: port
> `askSealed()` to a Rust/WASM TEE contract + member delegation so end users'
> DIDs consume credits. Traction so far is honest: 1 unique DID (the builder),
> ~100 credits consumed in org/agent setup fees + 1,000 transferred to the agent.

## Try the demo / give feedback

- Demo: https://tegoons.github.io/sealed-budget-agent/
- Video: https://youtu.be/oFOkP0s76dM

The public demo runs the same yes/no + band logic locally in your browser.
It does **not** create a Terminal 3 DID or consume credits yet — demo
testers and T3 usage are counted separately, never merged. Please use
sample numbers only, not real financial details. Blunt feedback on
usefulness and privacy wording is welcome in this repo's issues.

## Run it (zero dependencies, Node ≥ 18)

```bash
node --test        # 6/6 unit tests
node src/server.js # http://localhost:3000
```

## How it works

```
user seals profile ──► vault (mock locally; T3 tenant map + TEE contract in prod)
                            │  exact numbers never leave
chat / app asks ─────► askSealed(): can_afford | savings_rate_band |
                       runway_band | meets_goal
                            │
                            ▼
                    yes/no or band only
```

- `can_afford(amount, months)` — protects a 1-month-expenses emergency buffer.
- `savings_rate_band`, `runway_band` — coarse bands, never exact ratios.
- `meets_goal(goal, months)` — yes/no goal feasibility.
- `/api/stats` — demo analytics (local sessions; **not** T3 DIDs, labelled as such).

## Roadmap to live on T3N

1. Claim developer key + test credits (self-serve, work email):
   https://docs.terminal3.io/developers/adk/get-started/prerequisites/request-test-tokens
2. `npm install @terminal3/t3n-sdk`, authenticate per Quickstart.
3. Create organisation (required even solo), create + fund the agent.
4. Port `src/agent.js` to a Rust/WASM TEE contract; register it; store profiles
   in a contract-only tenant map.
5. Users grant the agent individual functions (member delegation); agent
   invokes via `invoke()`. Traction = credits consumed across unique DIDs.

## License
MIT
