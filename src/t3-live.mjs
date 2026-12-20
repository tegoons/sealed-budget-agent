// Live Terminal 3 wiring — key from env only (T3N_API_KEY), never in files.
import { T3nClient, loadWasmComponent, createEthAuthInput, eth_get_address, metamask_sign, fetchTrustedManifest, setEnvironment } from "@terminal3/t3n-sdk";

export async function connectT3() {
  const key = process.env.T3N_API_KEY;
  if (!key) throw new Error("T3N_API_KEY env not set");
  setEnvironment("sandbox");
  const address = eth_get_address(key);
  const client = new T3nClient({
    trustAnchor: await fetchTrustedManifest("sandbox"),
    wasmComponent: await loadWasmComponent(),
    handlers: { EthSign: metamask_sign(address, undefined, key) },
  });
  await client.handshake();
  const did = await client.authenticate(createEthAuthInput(address));
  return { client, did, address };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { client, did } = await connectT3();
  console.log("authenticated DID:", did);
  try { console.log("balance:", JSON.stringify(await client.getBalance())); }
  catch (e) { console.log("getBalance error:", e.message); }
  try { const u = await client.getUsage(); console.log("usage balance:", JSON.stringify(u.balance), "history rows:", u.history?.length ?? u.entries?.length ?? "?"); }
  catch (e) { console.log("getUsage error:", e.message); }
}
