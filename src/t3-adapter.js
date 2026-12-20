// Terminal 3 integration boundary — HONEST STATUS: not live yet.
// No developer key has been claimed for this build (by design in this lane:
// signup/key claim is done by the parent via browser). Until then the app
// runs on MockVault and must be described as a local demo, NOT as running
// on T3N.
//
// Intended production wiring, per official docs (checked 19 Dec 2026):
//  1. Claim key + test credits (self-serve, work email, shown once):
//     https://docs.terminal3.io/developers/adk/get-started/prerequisites/request-test-tokens
//  2. npm install @terminal3/t3n-sdk   (latest, do not pin old)
//     https://docs.terminal3.io/developers/adk/get-started/quickstart
//  3. Authenticate: T3nClient + resolveTrustAnchor(env) (required),
//     handshake() then authenticate(createEthAuthInput(address));
//     read tenantDid from the session — never derive/hardcode it.
//  4. Create an organisation even solo (agents pay for their own calls;
//     only an org admin can create/fund an agent):
//     https://docs.terminal3.io/developers/adk/get-started/create-organisation
//  5. Port src/agent.js askSealed() to a Rust/WASM TEE contract, register
//     via tenant.contracts.register({tail, version, wasm}), store each
//     user's profile in a tenant map readable only by that contract.
//  6. Each user grants the agent exactly the functions they allow
//     (member delegation, one function per grant row); agent invokes via
//     invoke() with its own org-owned API key. Credits consumed across
//     unique user DIDs is the grant's traction metric — so real users
//     must onboard a did:t3n identity; anonymous web visits do NOT count.
//  Key handling: env var only (T3N_API_KEY), never in a file/repo.

import { MockVault } from "./agent.js";

export function createBackend() {
  if (process.env.T3N_API_KEY) {
    // Deliberately not implemented without a real key to test against:
    // faking T3 responses would misrepresent traction. Parent implements
    // steps 3-6 above after claiming the key, then flips this branch.
    throw new Error("T3N_API_KEY set but T3 backend not implemented yet — see src/t3-adapter.js steps 3-6. Unset it to run the mock demo.");
  }
  return { mode: "mock-local", vault: new MockVault() };
}
