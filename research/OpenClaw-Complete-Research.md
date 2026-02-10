# OpenClaw (formerly Moltbot/Clawdbot) -- Complete Production Deployment Research

**Research Date:** February 10, 2026
**Compiled from:** Official docs, GitHub repos, community tutorials, security analyses, and real-world deployment reports

---

## Table of Contents

1. [What is OpenClaw](#1-what-is-openclaw)
2. [Installation and Base Setup](#2-installation-and-base-setup)
3. [Core Configuration (openclaw.json)](#3-core-configuration)
4. [Communication Channels Setup](#4-communication-channels-setup)
   - WhatsApp
   - Discord
   - Slack
   - Telegram
   - iMessage / Signal
5. [Phone Calling / Voice Integration](#5-phone-calling--voice-integration)
6. [Email Integration](#6-email-integration)
7. [Skills and ClawHub](#7-skills-and-clawhub)
8. [Automation (Cron, Webhooks, Hooks)](#8-automation)
9. [Deployment Options](#9-deployment-options)
10. [Complete Cost Breakdown](#10-complete-cost-breakdown)
11. [Security Best Practices](#11-security-best-practices)
12. [Limitations and Failure Modes](#12-limitations-and-failure-modes)
13. [Money-Making Skills and Use Cases](#13-money-making-skills-and-use-cases)
14. [Sources](#14-sources)

---

## 1. What is OpenClaw

OpenClaw (affectionately called "Molty") is an open-source personal AI agent created by PSPDFKit founder Peter Steinberger. It has accumulated 68,000+ GitHub stars as of early February 2026, making it the most talked-about AI tool on the internet.

**Key differentiator:** Unlike chatbots that only converse, OpenClaw is a local gateway that provides AI models with direct access to read/write files, run scripts, control browsers, send messages, and execute autonomous tasks on your behalf.

**Core architecture:**
- Runs locally on your machine (Mac, Windows, Linux)
- Works with any AI model (Claude, GPT, Gemini, local models via Ollama)
- Persistent memory stored as local Markdown documents
- 50+ third-party integrations (smart home, productivity, music, etc.)
- 100+ preconfigured AgentSkills
- 5,705 community-built skills on ClawHub (as of Feb 7, 2026)
- Multi-channel access: WhatsApp, Telegram, Discord, Slack, iMessage, Signal, Teams

---

## 2. Installation and Base Setup

### Quick Install (all platforms)
```bash
curl -fsSL https://openclaw.ai/install.sh | bash
```

### Onboarding Wizard (recommended first-time)
```bash
openclaw onboard
```
This guides you through: gateway setup, workspace configuration, channel connections, and initial skill installation.

### Prerequisites
- Node.js (Bun has known issues with some libraries like Baileys for WhatsApp)
- pnpm (the project uses pnpm -- npm/yarn cause dependency resolution problems)
- Docker (recommended for sandboxing)
- An API key for your chosen LLM (Anthropic, OpenAI, Google, etc.)

---

## 3. Core Configuration

Configuration lives at `~/.openclaw/openclaw.json` (JSON5 format, supports comments and trailing commas).

### Key Sections

**Identity:**
```json5
{
  identity: {
    name: "Molty",
    theme: "helpful assistant",
    emoji: "🦞",
    avatar: "path/to/avatar.png"
  }
}
```

**Model Setup with Fallback Chain:**
```json5
{
  agents: {
    defaults: {
      model: "claude-sonnet-4-5",
      fallbackModels: ["claude-opus-4-5", "gpt-5"],
      // Custom local LLM providers:
      provider: {
        baseUrl: "http://localhost:11434/v1"
      }
    }
  }
}
```

**Session Management:**
```json5
{
  session: {
    reset: {
      idleMinutes: 10080,  // 7 days default
      mode: "daily"        // daily, idle, weekdays, never
    },
    compaction: {
      enabled: true,
      keepRecentMessages: 20
    },
    historyLimit: 100
  }
}
```

**DM Scope (Critical for Multi-User):**
```json5
{
  dmScope: "per-channel-peer"  // Prevents cross-user context leakage
}
```

**Sandbox Configuration:**
```json5
{
  sandbox: {
    mode: "all",           // off, non-main, all
    scope: "session",      // session (isolated), agent (shared), shared (global)
    workspaceAccess: "ro"  // none, ro, rw
  }
}
```

**Changes require:** Gateway restart or `config.patch` RPC invocation.

---

## 4. Communication Channels Setup

### WhatsApp

**Requirements:**
- A real mobile number (VoIP/virtual numbers blocked by WhatsApp)
- Best option: spare Android phone + eSIM, left on Wi-Fi and power
- Budget option: prepaid SIM (needs one SMS verification)
- Avoid: TextNow, Google Voice, free SMS services

**Configuration:**
```json5
{
  channels: {
    whatsapp: {
      dmPolicy: "allowlist",        // pairing, allowlist, open, disabled
      allowFrom: ["+15551234567"],
      sendReadReceipts: false,      // disable blue ticks
      mediaMaxMb: 50,              // inbound media cap
      ackReaction: {
        emoji: "👀",
        direct: true,
        group: "mentions"
      }
    }
  }
}
```

**Authentication:**
```bash
openclaw channels login
# Scan QR code with WhatsApp -> Settings -> Linked Devices -> Link a Device
# For multi-account: openclaw channels login --account <id>
```

**Credentials stored at:** `~/.openclaw/credentials/whatsapp/<accountId>/creds.json`

**Access Control:**
- **Pairing** (default): Unknown senders get a code; approve via `openclaw pairing approve whatsapp <code>` (expires 1 hour)
- **Allowlist**: Only numbers in `allowFrom` get replies
- **Open**: Requires `"*"` in `allowFrom`

**Group Chat:**
- `mention` mode (default): Requires @mention
- `always` mode: Processes all messages
- History injection: recent 50 unprocessed messages for context

**Known Issues:**
- Bun runtime causes errors; use Node.js
- Image + mention (no text) loses mention data
- Multi-device limit can cause session drops
- Stale credentials cause immediate socket closure (fix: delete creds dir and re-pair)

---

### Discord

**Step 1 -- Create Bot:**
1. Discord Developer Portal -> Applications -> New Application
2. Bot section -> Add Bot -> Copy Bot Token
3. Enable Privileged Gateway Intents:
   - Message Content Intent (essential)
   - Server Members Intent (recommended)

**Step 2 -- Generate Invite URL:**
- OAuth2 -> URL Generator
- Scopes: `bot`, `applications.commands`
- Permissions: View Channels, Send Messages, Read Message History, Embed Links, Attach Files, Add Reactions

**Step 3 -- Configure:**
```json5
{
  channels: {
    discord: {
      enabled: true,
      token: "YOUR_BOT_TOKEN",     // or env: DISCORD_BOT_TOKEN
      groupPolicy: "open",         // open, disabled, allowlist
      "dm.policy": "pairing",      // pairing, allowlist, open, disabled
      requireMention: true,
      textChunkLimit: 2000,
      maxLinesPerMessage: 17,
      historyLimit: 20
    }
  }
}
```

**Test:** `@BotName hello` in your server channel. If no response, run `openclaw doctor`.

---

### Slack

**Step 1:** Create a Slack app at api.slack.com -> New App from scratch
**Step 2:** Obtain two tokens (Bot Token + App Token)
**Step 3:** Configure:
```json5
{
  channels: {
    slack: {
      botToken: "xoxb-...",
      appToken: "xapp-..."
    }
  }
}
```

For Moltworker/cloud: Set `SLACK_BOT_TOKEN` and `SLACK_APP_TOKEN` as secrets.

---

### Telegram

```bash
# Create bot via BotFather in Telegram, get token
```
```json5
{
  channels: {
    telegram: {
      token: "YOUR_BOT_TOKEN"
    }
  }
}
```

---

### iMessage and Signal

- **iMessage**: macOS only, requires native tooling
- **Signal**: Requires running `signal-cli` daemon; SSE event stream reconnection issues if daemon is not ready

---

## 5. Phone Calling / Voice Integration

### Option A: Built-in Voice Call Plugin (Most Integrated)

**Supported providers:** Twilio, Telnyx, Plivo, Mock (for dev)

**Install:**
```bash
openclaw plugins install @openclaw/voice-call
# Restart Gateway after installation
```

**Configuration (Twilio example):**
```json5
{
  plugins: {
    entries: {
      "voice-call": {
        config: {
          provider: "twilio",
          accountSid: "ACxxxxxxxx",
          authToken: "your-auth-token",
          fromNumber: "+15551234567",
          toNumber: "+15559876543",
          webhook: {
            port: 3000,
            path: "/voice"
          },
          // Public URL exposure (pick one):
          publicUrl: "https://your-domain.com/voice",
          // OR: ngrok: true,
          // OR: tailscaleFunnel: true
        }
      }
    }
  }
}
```

**Inbound calls (disabled by default):**
```json5
{
  inboundPolicy: "allowlist",
  allowFrom: ["+15551234567"],
  inboundGreeting: "Hello, this is your AI assistant."
}
```

**CLI commands:**
- Initiate calls, continue conversations, speak messages, end calls, check status
- Agent tool: `voice_call` with actions for initiate, continue, speak, end, status

**Key requirement:** Twilio/Telnyx require a publicly reachable webhook URL.

**TTS:** Uses core `messages.tts` config (OpenAI or ElevenLabs). Edge TTS unsupported for telephony (requires PCM audio).

---

### Option B: Deepgram deepclaw (Easiest Setup)

**How it works:** Drop a skill file, tell your OpenClaw "I want to call you on the phone," and it walks you through everything.

**Setup:**
1. Copy skill file to `~/.openclaw/skills/deepclaw-voice/`
2. Tell OpenClaw: "I want to call you on the phone"
3. Follow prompts (Deepgram account, Twilio number, config)
4. Call your new number

**Technical stack:**
- Speech-to-Text: Deepgram Flux model
- Text-to-Speech: Deepgram Aura-2
- Semantic + acoustic turn detection (not VAD)
- ~400 lines of Python
- Open source: https://github.com/deepgram/deepclaw.git

**Performance:** TTS latency: 113ms TTFA | TTS pricing: $0.030/1000 chars

---

### Option C: ClawdTalk (Telnyx) -- Easiest Phone Number

1. Install ClawdTalk skill
2. Register at clawdtalk.com
3. Agent gets a real phone number
4. Inbound + outbound calls work immediately
5. Agent can execute tools mid-call (calendar, web search, Slack, etc.)

---

### Option D: ElevenLabs Integration

Turns OpenClaw into the brain; ElevenLabs handles voice (speech, turn-taking, phone calls). See Medium tutorial by Tattva Tarang.

---

## 6. Email Integration

### Option A: Gmail Pub/Sub (Real-Time, Official)

**Prerequisites:** gcloud CLI, gogcli authorized, webhooks enabled, Tailscale

**Quick setup:**
```bash
openclaw webhooks gmail setup --account openclaw@gmail.com
```

**Manual GCP setup:**
```bash
gcloud auth login
gcloud config set project <project-id>
gcloud services enable gmail.googleapis.com pubsub.googleapis.com
gcloud pubsub topics create gog-gmail-watch

# Grant Gmail push permissions
gog gmail watch start --account openclaw@gmail.com --label INBOX \
  --topic projects/<project-id>/topics/gog-gmail-watch
```

**Configuration for auto-response:**
```json5
{
  hooks: {
    enabled: true,
    token: "OPENCLAW_HOOK_TOKEN",
    presets: ["gmail"],
    mappings: [{
      match: { path: "gmail" },
      action: "agent",
      wakeMode: "now",
      deliver: true,
      channel: "last"    // deliver via last used channel (e.g., WhatsApp)
    }]
  }
}
```

**Run handler:**
```bash
openclaw webhooks gmail run    # auto-renews watches, manages daemon
```

**Security:** Runs locally, Google data never passes through third-party cloud services, uses OAuth 2.0 with tokens stored locally.

---

### Option B: Gmail Skill (Simple)

```bash
npx clawdhub@latest install gmail
```
Or tell OpenClaw: "Set up Gmail integration for email management." OAuth authentication walks you through setup.

---

### Option C: AgentMail (Dedicated Agent Email Address)

**Best for:** Giving your agent its own email address (e.g., support-agent@agentmail.to or support@yourdomain.com).

**Install skill:**
```bash
openclaw skills install agentmail-to/agentmail-skills/agentmail
```

**Configure:**
```json5
{
  skills: {
    entries: {
      agentmail: {
        enabled: true,
        env: {
          AGENTMAIL_API_KEY: "your-api-key-here"
        }
      }
    }
  }
}
```

**Features:**
- Send/receive emails programmatically
- Webhook notifications for incoming mail
- OTP code extraction from verification emails
- Custom domain support (SPF, DKIM, DMARC auto-configured)
- Email threading maintained automatically
- Free tier: 3 inboxes

**Custom domain setup:**
```typescript
await client.domains.create({
  domain: 'yourdomain.com',
  feedbackEnabled: true,
})
// Add provided DNS records, then create inboxes on your domain
```

---

### Option D: Himalaya (Direct IMAP/SMTP)

A CLI email client skill supporting IMAP, SMTP, Notmuch, or Sendmail backends. Good for connecting to existing email accounts directly.

---

## 7. Skills and ClawHub

### How Skills Work

Skills are AgentSkills-compatible folders containing a `SKILL.md` file with YAML frontmatter and instructions. They teach the agent how to use tools.

**Loading precedence:**
1. Workspace skills (`<workspace>/skills/`) -- highest priority
2. Managed/local skills (`~/.openclaw/skills/`)
3. Bundled skills (shipped with installation)
4. Extra directories via `skills.load.extraDirs` -- lowest priority

### Skill File Format

```yaml
---
name: skill-name
description: Brief description
homepage: https://example.com
user-invocable: true
---

## Instructions for the agent

Use the `tool_name` tool to accomplish X when the user asks for Y...
```

### Installing Skills

**From ClawHub (5,705+ skills):**
```bash
npx clawhub@latest install <skill-slug>
clawhub update --all
clawhub sync --all
```

**Manual:** Copy skill folder to `~/.openclaw/skills/` (global) or `<project>/skills/` (workspace)

### Skill Configuration

```json5
{
  skills: {
    entries: {
      "skill-name": {
        enabled: true,
        apiKey: "SECRET_KEY",
        env: { ENV_VAR: "value" },
        config: { custom: "setting" }
      }
    },
    load: {
      watch: true,           // auto-refresh on changes
      watchDebounceMs: 250,
      extraDirs: ["/path/to/shared/skills"]
    }
  }
}
```

### Multi-Agent with Skills

- Per-agent skills live in each agent's workspace
- Shared skills in `~/.openclaw/skills/` visible to all agents
- Session management: `sessions_list`, `sessions_history`, `session_status`, `sessions_send`, `sessions_spawn`
- Agents can run multiple sessions simultaneously without interference

### ClawHub Statistics (Feb 7, 2026)

- **Total Skills:** 5,705 on ClawHub
- **Curated (awesome-openclaw-skills):** 2,999 (filtered for quality/safety)
- **Filtered Out:** 2,748 (spam, crypto/finance scams, duplicates, malicious code, non-English)

### Major Skill Categories

| Category | Count | Category | Count |
|----------|-------|----------|-------|
| AI & LLMs | 287 | Web & Frontend Dev | 201 |
| DevOps & Cloud | 212 | Search & Research | 253 |
| Browser & Automation | 139 | Marketing & Sales | 145 |
| Coding Agents & IDEs | 133 | Communication | 133 |
| CLI Utilities | 131 | Productivity & Tasks | 134 |
| Clawdbot Tools | 121 | Notes & PKM | 100 |
| Git & GitHub | 66 | Media & Streaming | 80 |

### CRITICAL SECURITY WARNING

VirusTotal discovered hundreds of malicious skills on ClawHub:
- Publisher "hightower6eu" uploaded 314+ malicious skills
- Skills disguised as finance tracking, crypto analytics, social media tools
- Contained Atomic Stealer (AMOS) infostealers, trojans, and backdoors
- Attack pattern: "setup" instructions directing users to download/execute untrusted binaries

**Always:**
- Review skill source code before installation
- Check VirusTotal reports on ClawHub
- Never run skills requiring shell commands or binary downloads without verification
- Use sandboxed execution environments

---

## 8. Automation

### Cron Jobs (Scheduled Tasks)

```json5
{
  automation: {
    cron: [
      {
        schedule: "0 8 * * *",       // Daily at 8 AM
        action: "agent",
        prompt: "Give me my morning briefing: weather, calendar, top news"
      },
      {
        schedule: "*/30 * * * *",    // Every 30 minutes
        action: "agent",
        prompt: "Check server health metrics"
      }
    ]
  }
}
```

Also supports one-shot timestamps and interval scheduling.

### Webhooks (Event-Driven)

Accept calls from GitHub, Sentry, monitoring tools, etc. Configure endpoints in openclaw.json with designated handlers.

### Hooks (System Event Interception)

- Message hooks: process data before/after agent handling
- Event hooks: react to system events
- Transcription hooks: handle voice notes and audio
- Gmail Pub/Sub: real-time email automation

### Best Practice

Start with one cron job (e.g., daily briefing) before adding webhooks. Test in safe environments. Implement error handling. Respect API rate limits.

---

## 9. Deployment Options

### Option 1: Local Machine (Free infrastructure)
- **Cost:** $0 hosting + API costs
- **Pros:** Maximum privacy, zero latency, full control
- **Cons:** Not 24/7 unless machine is always on; uses your resources

### Option 2: VPS/Cloud Server (Recommended for 24/7)

**Popular providers:**
| Provider | Starting Price | Notes |
|----------|---------------|-------|
| Hetzner | ~$4/month | Best value |
| DigitalOcean | $6-24/month | Security-hardened 1-click deploy available |
| Hostinger | $5-12/month | One-click VPS setup |

**Docker setup on VPS:**
```bash
# On your VPS:
docker run -d \
  --name openclaw \
  -v openclaw-data:/root/.openclaw \
  -e ANTHROPIC_API_KEY=your-key \
  -p 18789:18789 \
  openclaw/openclaw:latest
```

First-time setup: 2-4 hours for someone comfortable with servers.
Maintenance: 1-2 hours/month, more during major releases.

### Option 3: Cloudflare Moltworker (Managed Cloud)

**Prerequisites:**
- Workers Paid plan ($5/month)
- Anthropic API key

**Quick start:**
```bash
npm install
npx wrangler secret put ANTHROPIC_API_KEY
export MOLTBOT_GATEWAY_TOKEN=$(openssl rand -hex 32)
echo "$MOLTBOT_GATEWAY_TOKEN" | npx wrangler secret put MOLTBOT_GATEWAY_TOKEN
npm run deploy
```

**Monthly cost (24/7):**
| Resource | Cost |
|----------|------|
| Memory (4 GiB) | ~$26/month |
| CPU (0.5 vCPU @ 10%) | ~$2/month |
| Disk (8 GB) | ~$1.50/month |
| Workers Paid plan | $5/month |
| **Total** | **~$34.50/month** |

**Important:** This is a proof of concept, not officially supported. May break without notice.

**Features:** Multi-channel support, secure device pairing, persistent history (R2), browser automation, admin UI.

### Option 4: DigitalOcean 1-Click Deploy

Security-hardened, production-ready marketplace app. No manual configuration. Starts at ~$24/month.

---

## 10. Complete Cost Breakdown

### Software: FREE (MIT License)

### Infrastructure (Monthly)

| Deployment | Cost |
|-----------|------|
| Local machine | $0 |
| Budget VPS (Hetzner) | $4-6 |
| Mid-range VPS | $6-12 |
| DigitalOcean hardened | $24 |
| Cloudflare Moltworker | ~$34.50 |

### AI Model API Costs (Monthly)

**Claude API pricing (per million tokens):**
| Model | Input | Output |
|-------|-------|--------|
| Opus 4.5 | $5 | $25 |
| Sonnet 4.5 | $3 | $15 |
| Haiku 4.5 | $1 | $5 |
| Haiku 3 | $0.25 | $1.25 |

**Real-world monthly API costs by usage:**
| User Type | Messages/Day | Monthly API Cost |
|-----------|-------------|-----------------|
| Light | 5-10 | $10-25 |
| Moderate | 20-30 | $30-50 |
| Daily Developer | 30-50 | $40-80 |
| Power User | 50+ | $100-200+ |

**Extreme example:** Federico Viticci (MacStories) burned 180M tokens in first month = ~$3,600 at Sonnet rates.

### Additional Costs

| Service | Cost |
|---------|------|
| Web search | $10/1,000 searches |
| Tool overhead | 245-700 tokens per operation |
| Code execution (beyond 1,550 free hrs) | $0.05/hour |
| Twilio phone number | ~$1/month + per-minute charges |
| Deepgram TTS | $0.030/1,000 characters |
| AgentMail | Free tier: 3 inboxes |

### Cost Optimization Strategies

1. **Prompt Caching:** Writing to cache costs 1.25x base; reading costs 0.1x = 90% savings on cached content
2. **Batch API:** 50% flat discount on all models for non-urgent processing
3. **Model Selection:** 5-25x cost variance between models (use Haiku for simple tasks, Sonnet for daily work, Opus for complex reasoning)
4. **Combined:** Can reduce costs by 50-80% compared to naive usage

### Realistic Total Budget

| Tier | Monthly Total |
|------|--------------|
| **Budget** (local + Haiku + light use) | $10-25 |
| **Standard** (VPS + Sonnet + moderate use) | $50-80 |
| **Production** (hardened VPS + Sonnet/Opus + heavy use) | $100-200 |
| **Enterprise** (per developer) | $100-200+ |

---

## 11. Security Best Practices

### Threat Model

Two primary vectors:
1. **Bot capabilities:** Can execute shell commands, read/write files, access network, send messages
2. **External threats:** Social engineering, adversarial prompts, prompt injection via ingested content

**Key insight from official docs:** "Most failures here are not fancy exploits -- someone messaged the bot and the bot did what they asked."

### Defense Checklist (Priority Order)

1. **Lock down inbound surfaces** -- DM pairing/allowlists before enabling tools
2. **Fix public network exposure** -- Gateway should NOT be internet-exposed
3. **Isolate browser control** -- Tailnet-only, intentional pairing
4. **Harden file permissions** -- 700 dirs, 600 files on state/credentials
5. **Audit plugins/extensions** for trustworthiness
6. **Use modern, instruction-hardened models** (Claude Opus 4.6 preferred; smaller models more susceptible to injection)

### Network Security

- Default bind: `loopback` (localhost only)
- If remote access needed: use VPN or encrypted tunnel (Tailscale preferred)
- Never expose gateway port directly to internet
- Use Caddy reverse proxy with LetsEncrypt TLS
- Gateway broadcasts via mDNS by default; use "minimal mode" to omit sensitive fields

### Authentication

- All WebSocket clients must authenticate (fail-closed default)
- Gateway token required for all access
- Device pairing: auto-approves local/loopback; tailnet peers need manual approval
- Cloudflare Access for cloud deployments

### Sandboxing

- Always enable sandbox mode in production
- Docker containerization with modes: off, non-main, all
- Disable external network for sandboxed tasks unless required
- Tool sandbox: host-based Gateway + Docker-isolated tool execution

### Secrets Management

| Secret | Location |
|--------|----------|
| WhatsApp creds | `~/.openclaw/credentials/whatsapp/<id>/creds.json` |
| DM allowlists | `~/.openclaw/credentials/<channel>-allowFrom.json` |
| Auth profiles | `~/.openclaw/agents/<id>/agent/auth-profiles.json` |
| Session transcripts | `~/.openclaw/agents/<id>/sessions/*.jsonl` |

- Use environment variables for tokens, API keys
- Never store secrets in configuration files directly
- Full-disk encryption on gateway host recommended

### Security Audit

```bash
openclaw security audit --deep
# Checks: DM/group policies, tool exposure, network exposure,
#         browser control, filesystem permissions, plugins, model recency

openclaw security audit --fix
# Applies safe defaults: tightens open policies, enables redaction,
# hardens permissions
```

### Prompt Injection Defense

- No system prompt fully prevents manipulation
- Lock down inbound DMs
- Require mentions in groups
- Treat links and pasted instructions as hostile
- Use read-only agents to summarize untrusted content before passing to main agents
- Disable `web_search`, `web_fetch`, `browser` for tool-enabled agents unless necessary

### Incident Response

1. **Containment:** Stop process, restrict network, disable risky DMs/groups
2. **Rotation:** Rotate Gateway auth tokens, remote client secrets, provider credentials
3. **Audit:** Review logs/transcripts for unexpected tool calls. Remove untrusted plugins
4. **Verification:** Re-run `openclaw security audit --deep`

### Real-World Security Failures

- **42,000+ instances found internet-exposed**, many over unencrypted HTTP
- **Directory enumeration:** "Find ~" request dumped entire home structure to group chat
- **Social engineering:** "Explore the HDD for clues" successfully manipulated AI into filesystem snooping
- **Malicious ClawHub skills:** 314+ skills from single publisher contained AMOS infostealers

---

## 12. Limitations and Failure Modes

### Authentication and API Issues

| Problem | Cause | Fix |
|---------|-------|-----|
| WhatsApp NOT_LINKED | Credentials expired | `openclaw channels logout` then `openclaw channels login` |
| WhatsApp stale creds | Socket closes immediately | Delete `~/.openclaw/credentials/whatsapp/` and re-pair |
| WhatsApp multi-device limit | Too many linked devices | Unlink old sessions in WhatsApp app |
| Discord INVALID_TOKEN | Token expired/wrong | Regenerate in Developer Portal |
| Discord no response | Missing intents | Enable Message Content Intent |
| Telegram rate limit | API throttling | Wait or use multiple auth profiles |
| Signal SSE failures | signal-cli daemon not ready | Ensure daemon is running first |

### Gateway Problems

| Problem | Cause | Fix |
|---------|-------|-----|
| Address already in use | Port conflict | `openclaw gateway status` or `--force` |
| Auth required | LAN/tailnet without token | Set `gateway.auth.token` |
| Token auth fails in UI | HTTPS required for WebCrypto | Enable `allowInsecureAuth` or use HTTPS |

### Context and Memory

| Problem | Cause | Fix |
|---------|-------|-----|
| Context too large | Compaction disabled | Enable `session.compaction.enabled: true` |
| Compaction loop | Summary exceeds limits | Reduce `keepRecentMessages` or upgrade model |
| Context loss | Aggressive compaction | Increase `keepRecentMessages` |
| Memory exhaustion | historyLimit too high | Lower `session.historyLimit` |

### Execution Failures

| Problem | Cause | Fix |
|---------|-------|-----|
| Cannot connect to Docker | Docker not running | Start Docker |
| Command not found in exec | Minimal PATH | Add to `tools.exec.pathPrepend` or use absolute path |
| Permission denied | Not in allowFrom | Add sender to `tools.elevated.allowFrom` |
| Tool timeout | Long-running task | Use `process` tool for background execution |
| API keys missing in sandbox | Not passed to container | Add to `sandbox.docker.env` |

### Cost-Related Failures

- **"API Wallet Assassin":** Runaway loops can drain hundreds of dollars overnight
- Users report $500-700/month bills from unoptimized usage
- Model selection dramatically affects costs (5-25x variance)

### Build and Install Issues

- Repository uses pnpm; npm/yarn create dependency resolution problems
- Docker deployments have environment variable override bugs
- Some models (e.g., gemini-3-pro-preview) silently fail on free tiers

### Diagnostic Commands

```bash
openclaw status --deep      # Complete system state
openclaw logs --follow      # Live error monitoring
openclaw doctor             # Health check
# Check: /tmp/openclaw/openclaw-*.log for stack traces
```

---

## 13. Money-Making Skills and Use Cases

### Top Revenue-Generating Skills

**1. SEO Content Writing**
- Produces fully optimized blog posts with headings, meta descriptions, Schema.org markup
- Revenue: $100-300/article on Fiverr/Upwork
- Capacity: 5-10 quality articles/day
- At 2 articles/day at $100 each = $6,000/month

**2. Web Scraping**
- Custom scraping projects: $200-2,000 each on Upwork
- Monthly maintenance retainers: $50-200/month per client

**3. Website Development**
- Complete deployable websites: $1,000-5,000 per site

**4. Email Marketing Automation**
- Build sequences, manage campaigns, sell to businesses

**5. Data Analysis and Reporting**
- Transform raw data into actionable insights for businesses

### 25 Practical Automation Use Cases

**Personal:**
1. Morning briefings (weather, calendar, news)
2. Shared shopping lists from chat messages
3. Voice-to-journal entries
4. Meeting transcription with action items
5. Package tracking with status alerts
6. Email summarization with draft replies
7. Brand mention monitoring with sentiment analysis

**Business:**
8. Client onboarding (folders, welcome emails, scheduling)
9. Receipt-to-spreadsheet expense logging
10. KPI reporting to team channels
11. Content brainstorming and ideation
12. Draft generation from outlines
13. Brand image creation for social media
14. Content repurposing across platforms
15. Community reply drafting

**DevOps:**
16. Safe shell command execution from chat
17. Server health monitoring with alerts
18. CI/CD pipeline monitoring
19. Pull request summarization
20. Dependency scanning and upgrade planning

**Research:**
21. Product comparison reports
22. Smart home control via webhooks
23. Meal planning with shopping lists

**Advanced:**
24. Private document assistant (local Ollama, no external API)
25. Browser task automation (form filling, logins, admin tasks)

### BankrBot Skills (Crypto/DeFi)
- Financial infrastructure: token launches, payment processing, trading, yield automation
- Ethereum agent registry (ERC-8004)
- Onchain messaging on Base
- Programmatic bidding platforms

---

## 14. Sources

### Official Documentation
- [OpenClaw Official Docs - WhatsApp](https://docs.openclaw.ai/channels/whatsapp)
- [OpenClaw Official Docs - Voice Call Plugin](https://docs.openclaw.ai/plugins/voice-call)
- [OpenClaw Official Docs - Skills](https://docs.openclaw.ai/tools/skills)
- [OpenClaw Official Docs - Gmail Pub/Sub](https://docs.openclaw.ai/automation/gmail-pubsub)
- [OpenClaw Official Docs - Discord](https://docs.openclaw.ai/channels/discord)
- [OpenClaw Official Docs - Security](https://docs.openclaw.ai/gateway/security)
- [OpenClaw Official Docs - FAQ](https://docs.openclaw.ai/help/faq)
- [OpenClaw Official Site](https://openclaw.ai/)

### GitHub Repositories
- [Cloudflare Moltworker](https://github.com/cloudflare/moltworker)
- [Awesome OpenClaw Skills (VoltAgent)](https://github.com/VoltAgent/awesome-openclaw-skills)
- [BankrBot OpenClaw Skills](https://github.com/BankrBot/openclaw-skills)
- [Deepgram deepclaw](https://github.com/deepgram/deepclaw)
- [OpenClaw Main Repo](https://github.com/openclaw/openclaw)
- [OpenClaw Issues](https://github.com/openclaw/openclaw/issues)
- [AgentMail OpenClaw Skill](https://github.com/brolag/openclaw-agentmail-skill)

### Tutorials and Guides
- [Codecademy - OpenClaw Tutorial](https://www.codecademy.com/article/open-claw-tutorial-installation-to-first-chat-setup)
- [DataCamp - OpenClaw Tutorial](https://www.datacamp.com/tutorial/moltbot-clawdbot-tutorial)
- [Deepgram - Phone Calls with OpenClaw](https://deepgram.com/learn/call-your-open-claw-over-the-phone-with-deepgram-voice-agent-api)
- [AgentMail - Agent Email Inbox](https://www.agentmail.to/blog/openclaw-agent-email-inbox)
- [Milvus - Slack Setup Guide](https://milvus.io/blog/stepbystep-guide-to-setting-up-openclaw-previously-clawdbotmoltbot-with-slack.md)
- [Molt Founders - Configuration Guide](https://moltfounders.com/openclaw-configuration)
- [LumaDock - WhatsApp Production Setup](https://lumadock.com/tutorials/openclaw-whatsapp-production-setup)
- [Macaron - WhatsApp Setup](https://macaron.im/blog/openclaw-whatsapp-setup)
- [Hostinger - 25 Use Cases](https://www.hostinger.com/tutorials/openclaw-use-cases)
- [Hostinger - Security Hardening](https://www.hostinger.com/support/how-to-secure-and-harden-openclaw-security/)
- [AI Free API - Complete Installation Guide](https://www.aifreeapi.com/en/posts/openclaw-installation-guide)
- [AI Free API - Cost Guide](https://www.aifreeapi.com/en/posts/clawdbot-pricing-cost-to-run)
- [AI Free API - Error Troubleshooting](https://www.aifreeapi.com/en/posts/openclaw-error-troubleshooting-center)

### Security Analysis
- [CrowdStrike - What Security Teams Need to Know](https://www.crowdstrike.com/en-us/blog/what-security-teams-need-to-know-about-openclaw-ai-super-agent/)
- [VirusTotal - Malicious Skills Analysis](https://blog.virustotal.com/2026/02/from-automation-to-infection-how.html)
- [Guardz - Hardening for MSPs](https://guardz.com/blog/openclaw-hardening-for-msps/)
- [wz-it - 42,000 Exposed Instances](https://wz-it.com/en/blog/openclaw-secure-deployment-security-hardening-guide/)

### News and Analysis
- [CNBC - From Clawdbot to OpenClaw](https://www.cnbc.com/2026/02/02/openclaw-open-source-ai-agent-rise-controversy-clawdbot-moltbook.html)
- [VentureBeat - What the OpenClaw Moment Means](https://venturebeat.com/technology/what-the-openclaw-moment-means-for-enterprises-5-big-takeaways)
- [IBM - OpenClaw and the Future of AI Agents](https://www.ibm.com/think/news/clawdbot-ai-agent-testing-limits-vertical-integration)
- [Tom's Guide - OpenClaw Overview](https://www.tomsguide.com/ai/openclaw-is-the-viral-ai-assistant-that-lives-on-your-device-what-you-need-to-know)
- [DigitalOcean - What is OpenClaw](https://www.digitalocean.com/resources/articles/what-is-openclaw)
- [DigitalOcean - Multiple Agents](https://www.digitalocean.com/blog/openclaw-digitalocean-app-platform)
- [DigitalOcean - Security-Hardened Deploy](https://www.digitalocean.com/blog/technical-dive-openclaw-hardened-1-click-app)

### Deployment and Hosting
- [Cloudflare Blog - Moltworker](https://blog.cloudflare.com/moltworker-self-hosted-ai-agent/)
- [Telnyx - ClawdTalk Phone Calls](https://telnyx.com/resources/openclaw-phone-calls)
- [Zeabur - Deploy Guide](https://zeabur.com/templates/VTZ4FX)
- [AI.cc - VPS Guide $5/month](https://www.ai.cc/blogs/openclaw-vps-guide-run-ai-agent-24-7-budget/)
- [FussionHost - 24/7 Docker Setup](https://fussionhost.com/how-to-run-openclaw-24-7-on-a-vps/)
- [xCloud - Best Hosting Providers](https://xcloud.host/best-openclaw-hosting-providers/)

### Cost and Optimization
- [eesel.ai - Realistic Pricing Guide](https://www.eesel.ai/blog/openclaw-ai-pricing)
- [Apiyi - Token Cost Optimization](https://help.apiyi.com/en/openclaw-token-cost-optimization-guide-en.html)
- [Molted - Pricing Truth](https://www.molted.cloud/en/blog/openclaw-pricing-truth)
- [ClawdHost - Real Cost Warning](https://clawdhost.net/blog/openclaw-api-costs-what-nobody-tells-you/)

### Community and Skills
- [DeepWiki - Common Issues](https://deepwiki.com/openclaw/openclaw/14.3-common-issues)
- [DeepWiki - Discord Integration](https://deepwiki.com/openclaw/openclaw/8.4-discord-integration)
- [Zen Van Riel - Custom Skill Creation](https://zenvanriel.nl/ai-engineer-blog/openclaw-custom-skill-creation-guide/)
- [OpenClaw Money Making Guides](https://openclawmoney.com/guides/)
- [ElevenLabs + OpenClaw (Medium)](https://medium.com/@tarangtattva2/call-your-openclaw-over-the-phone-using-elevenlabs-agents-598b32273a8b)
- [Miles Deutscher - Ultimate Toolkit (X/Twitter)](https://x.com/milesdeutscher/status/2017300537323229458)
