# Demo video script (~90 seconds, phone-recordable / screen-record)

Format: screen recording of the live demo + voiceover (or captions). 1080p if
possible; captions burned in. Do not show any real salary/key on screen —
use the sample numbers.

1. **Hook (0:00–0:10)** — "I work making drinks at a cafe in Malaysia. Like a
   lot of people, I ask AI: can I afford this? But that means pasting my exact
   salary into a chat log. I built an agent that answers without ever seeing it."
2. **Seal (0:10–0:30)** — Show entering income/expenses/savings, tap
   "Seal my profile". Caption: "Exact numbers sealed — in production inside a
   Terminal 3 TEE; the agent only gets yes/no questions."
3. **Ask (0:30–0:55)** — Tap "Can I afford it in 3 months?" → `{"answer": true}`.
   Tap savings-rate band → `"25-50%"`, runway → `"1-3 months"`.
   Caption: "Yes/no and coarse bands only. The exact figures never leave the vault."
4. **How (0:55–1:15)** — Show README architecture diagram / code briefly.
   "Same logic ports to a Terminal 3 TEE contract; users grant the agent only
   the functions they allow, and can revoke. Credits consumed across unique
   DIDs is how traction is measured — so try it and tell me what breaks."
5. **Close (1:15–1:30)** — Live link + GitHub on screen. "Sealed Budget Agent,
   built phone-first for people like me. Link below — feedback welcome in the
   Terminal 3 developer Telegram."

Parent notes: if T3 wiring is live by recording time, add one shot of the real
`did:t3n` / credit consumption and say so; if not, keep the honest "TEE wiring
in progress" caption — do not imply live T3 usage that hasn't happened.
