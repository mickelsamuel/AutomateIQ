# AI Voice Agent Phone Number & Voice Capabilities: Comprehensive Research Report

## 1. How to Get a Dedicated Phone Number for an AI Agent

Three main paths:

### Path A: Platform-Provided Numbers (Easiest)
- **Vapi** — free US phone numbers in dashboard. Canada/international requires Twilio import.
- **Bland AI** — numbers as part of platform (add-on cost).
- **Retell AI** — $2/month per number, directly in platform.
- **Synthflow** and **My AI Front Desk** — provision numbers automatically.

### Path B: Twilio (Most Flexible)
- $15 free trial credits. ~$1/month for US/Canada local numbers.
- Connect to any AI platform via SIP trunking or webhooks.
- Full control: port numbers, use existing business numbers, toll-free, international.

### Path C: OpenClaw Voice Call Plugin
- Install `voice-call` plugin via npm on OpenClaw Gateway.
- Configure provider (Twilio, Telnyx, or Plivo).
- Set up publicly reachable webhook URL (ngrok, Tailscale funnel, or direct).
- Supports both inbound (with allowlist) and outbound calls.

---

## 2. Platform Comparison (10,000 minutes/month)

| Platform | Per-Minute Rate | Total for 10K min | Billing Model |
|----------|----------------|-------------------|---------------|
| **Retell AI** | $0.07 (all-inclusive base) | ~$700 + LLM costs | Pay-as-you-go |
| **Vapi** | $0.05 platform + add-ons | ~$1,443 total | Modular (STT + LLM + TTS + telephony separate) |
| **Bland AI** | $0.09/min + $0.015/failed | ~$900 + monthly plan | Plan + per-minute |
| **Twilio (DIY)** | ~$0.14/min total | ~$1,405 | Unbundled, requires dev |

### Retell AI — Best Value
- $0.07-$0.08/min base + LLM ($0.003-$0.06/min). Cheapest with Gemini Flash ($0.076/min total).
- Sub-800ms latency. 20 free concurrent calls. Phone numbers at $2/month.
- Fastest to deploy (~3 minutes to live).

### Vapi — Most Customizable
- $0.05/min platform + Deepgram STT + ElevenLabs TTS + LLM + Twilio = **$0.13-$0.31/min actual**.
- Enterprise: $40,000-$70,000/year. HIPAA: $1,000/month.
- Real-world: **6-7 second latency** under load. 140+ languages.

### Bland AI — Best for Outbound
- $0.09/min + plans: Free (100 calls/day), Build ($299/mo), Scale ($499/mo).
- SOC 2 + HIPAA + GDPR. Voice cloning (up to 15 clones on Scale).
- ~800-950ms average latency.

### Twilio (DIY) — Maximum Control
- ~$0.14/min combining all services. 2-8 weeks engineering time.
- No built-in AI agent logic. You build everything.

---

## 3. Autonomous Call Handling

**Both inbound AND outbound are fully solved in 2026.**

- All platforms support 24/7 autonomous inbound answering.
- Bland AI: up to 5K outbound calls/day. Retell: batch outbound at $0.005/dial.
- AI agents handle 10+ concurrent calls, integrate with CRMs/calendars in real-time.
- Real example: AI system **converted 64% of incoming calls into booked appointments** (humans averaged 60%).

---

## 4. Voice Quality

- **ElevenLabs:** Best raw voice. Most human-sounding. Voice cloning.
- **Bland AI:** "Outstanding call quality, almost no delay." Voice cloning available.
- **Vapi:** Can sound robotic under high concurrency load.
- **Synthflow:** Best balance of realism + latency + native actions.

Main killer is **latency** — 3-4 second delays ruin trust. Most platforms achieve 700-950ms (usable but noticeable). For appointment booking and FAQ, quality is production-ready.

---

## 5. What Agencies Charge Clients

| Service Tier | Monthly Price | What's Included |
|-------------|---------------|-----------------|
| Basic AI Receptionist | $99-$199/month | Inbound, message taking, FAQ |
| Mid-Tier | $300-$500/month | + scheduling + CRM integration |
| Premium | $500-$1,500/month | + outbound + lead qualification |
| Enterprise | $2,000-$5,000+/month | Custom workflows, multi-agent |

### Agency Costs (White-Label)
- My AI Front Desk wholesale: ~$45-$49/month per client
- Retell AI: ~$70 for 1,000 minutes
- **Margins: 70-90% gross**

### Real Examples
- Agency: $0 to **$38,000/month** selling voice agents to service businesses.
- Another: **15 clients within 3 months** using white-label AI receptionist.

---

## 6. Canada Legal (CASL, DNCL)

**Inbound (AI receptionist answering):** Fully legal, no consent issues.

**Outbound:**
- Express consent required for automated/AI calls (ADAD ban without consent).
- DNCL scrubbing every **31 days**. Internal DNC list honored within **14 days**, kept **3 years**.
- Calling hours: Weekdays 9AM-9:30PM, Weekends 10AM-6PM (recipient's time).
- Must display valid callback number. Must disclose AI involvement.
- **Cold calling with AI without consent = illegal in Canada.**

---

## 7. OpenClaw Integration

### Voice Call Plugin
- Providers: Twilio, Telnyx, Plivo (+ mock for dev).
- Inbound with allowlist, outbound in "notify" and "conversation" modes.
- Gateway must be running and publicly accessible 24/7.

### OpenClaw + ElevenLabs (Alternative)
- ElevenLabs handles voice quality/turn-taking/phone.
- OpenClaw handles tools, memory, skills.
- Connected via OpenAI-compatible `/chat/completions` protocol.
- Best of both worlds: ElevenLabs voice quality + OpenClaw agent capabilities.

---

## 8. Best Target Markets

- **Dental/medical offices** — appointment booking, after-hours
- **Law firms** — intake, qualification, scheduling
- **Real estate** — lead qualification, showing scheduling
- **Home services** — plumbing, HVAC, electrical booking + dispatch
- **Restaurants** — reservations, delivery coordination

Small businesses miss **62% of incoming calls**. AI receptionists reduce costs by **up to 32%**.

---

## 9. Setup Timelines

| Approach | Time to Launch | Skill Level |
|----------|---------------|-------------|
| White-label (My AI Front Desk) | 5 minutes | None |
| Synthflow / Goodcall | 1-2 hours | Minimal |
| Retell AI | 3 minutes | Low-code |
| Vapi (basic) | 1-2 days | Developer |
| OpenClaw + Twilio | 1-3 days | Moderate |
| Twilio DIY | 4-8 weeks | Full-stack |

---

## Recommendations

1. **Fastest to revenue:** White-label My AI Front Desk. Buy ~$45/mo, sell $300-$500/mo. Launch in hours.
2. **Best quality:** Retell AI ($0.07/min) or ElevenLabs + OpenClaw.
3. **Best for outbound:** Bland AI (high-volume, SOC 2/HIPAA).
4. **For Canada:** Inbound AI receptionist is fully legal and safest. Outbound requires express consent + DNCL compliance.
5. **Sweet spot:** $300-$500/month to small businesses. Your cost: $45-$100/month. **$200-$455 profit per client.**
