# DoraHacks submission draft — Sealed Budget Agent
(Parent: verify exact form fields on the live page; fill traction numbers
only with real, measured values at submit time. Never invent users.)

**Project name:** Sealed Budget Agent

**Tagline:** Ask an AI about your money without telling it your salary.

**Description:**
Gig and cafe workers ask chatbots "can I afford this?" — and paste their exact
income, expenses, and savings into a chat log to get an answer. Sealed Budget
Agent seals those exact numbers and only ever answers yes/no and coarse bands:
can I afford X in N months (with an emergency buffer protected), my
savings-rate band, my runway band, and whether a savings goal is reachable.
The assistant helping you never sees the figures.

I'm Tegoons, a drink maker at a cafe in Malaysia building phone-first with no
PC. This is the agent I actually want for my own budgeting, designed for
Terminal 3's Agent Developer Kit: the sealed profile lives in a T3 tenant map,
the yes/no logic runs as a TEE contract, and users grant the agent only the
individual functions they allow (member delegation), revocable at any time.

**What's built:** working demo (zero-dependency Node, 6/6 tests) with the full
seal → ask flow and an analytics endpoint; T3 integration boundary documented
step-by-step from the official ADK docs. [PARENT: update this paragraph with
the true live status — contract id / DID / credits consumed / unique DIDs —
once the key is claimed and the TEE contract is registered. If not live, say
so plainly here.]

**Traction:** [real numbers only: unique DIDs, credits consumed, dashboard
screenshot, X/TG post links with impressions]

**Links:**
- Repo: [GitHub URL after parent pushes]
- Demo: [live URL]
- Video: [video URL]

**Tech:** Node.js (demo), Terminal 3 ADK (`@terminal3/t3n-sdk`), Rust/WASM TEE
contract (production path), member delegation.
