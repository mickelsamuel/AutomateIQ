# Account Setup Checklist & Integration Guide — AutomateIQ

## Phase 1: Core Accounts (Do First)

### 1. Stripe — Payment Processing
- [ ] Sign up at https://stripe.com
- [ ] Complete identity verification (need: ID, address, bank account)
- [ ] Create 3 products with recurring pricing:
  - AI Receptionist: $199/month
  - Workflow Automation: $499/month
  - Full AI Suite: $999/month
- [ ] Create payment links for each product
- [ ] Set up customer portal for self-service billing management
- [ ] Connect bank account for payouts (2-day rolling payouts)
- **Timeline**: 15 minutes + 1-2 days for verification

### 2. Cal.com — Scheduling
- [ ] Sign up at https://cal.com (free tier)
- [ ] Create event types:
  - "Free Consultation" — 15 min, Mon-Fri 10AM-4PM
  - "Client Onboarding" — 30 min, by request
  - "Weekly Check-in" — 15 min, recurring
- [ ] Connect Google Calendar for availability sync
- [ ] Set timezone to America/Montreal
- [ ] Customize booking page with AutomateIQ branding
- [ ] Add confirmation email templates
- [ ] Get API key for n8n integration (Settings → Developer → API Keys)
- **Timeline**: 10 minutes

### 3. HubSpot CRM — Client Management
- [ ] Sign up at https://hubspot.com (free CRM)
- [ ] Set up pipeline stages:
  - Lead → Contacted → Demo Scheduled → Proposal Sent → Won → Onboarding → Active Client
- [ ] Create custom properties:
  - plan_tier (dropdown: Tier 1/2/3/Custom)
  - monthly_revenue (currency)
  - setup_date (date)
  - industry (dropdown: Dental/Legal/Real Estate/Home Services/Restaurant/Other)
- [ ] Import any existing contacts
- [ ] Set up deal tracking
- [ ] Connect email for tracking opens/clicks
- **Timeline**: 20 minutes

### 4. Google Workspace — Email
- [ ] Sign up at https://workspace.google.com ($7/month)
- [ ] Set up: hello@automateiq.com (once domain is purchased)
- [ ] Create email signatures with branding
- [ ] Set up email forwarding rules
- [ ] Enable 2FA
- **Timeline**: 15 minutes (after domain purchase)

---

## Phase 2: AI & Automation (Do Second)

### 5. Retell AI — Voice Agent
- [ ] Sign up at https://www.retellai.com
- [ ] Add payment method for per-minute billing
- [ ] Purchase 1 demo phone number ($2/month)
- [ ] Create demo agent with template prompt (see ai-receptionist-setup-guide.md)
- [ ] Test 5+ calls with different scenarios
- [ ] Set up webhook URL for call notifications → n8n
- **Timeline**: 30 minutes

### 6. n8n — Workflow Automation (Already Running)
- [ ] Access at http://localhost:5678
- [ ] Login: admin / changeme123 (CHANGE THIS!)
- [ ] Import workflows from /workflows/ folder:
  - lead-generation.json
  - ai-email-responder.json
  - client-onboarding.json
  - content-repurposing.json
- [ ] Configure credentials:
  - SMTP (Gmail app password or Google Workspace)
  - HubSpot API key
  - Cal.com API key
  - Retell AI webhook secret
- [ ] Test each workflow end-to-end
- [ ] Enable workflows in production mode
- **Timeline**: 1 hour

### 7. Ollama — Local AI (Already Running)
- [ ] Verify qwen2.5:14b is downloaded: `ollama list`
- [ ] Test: `ollama run qwen2.5:14b "Summarize what AI automation agencies do"`
- [ ] Note API endpoint: http://localhost:11434
- [ ] Connect to n8n via HTTP Request nodes for local AI processing
- **Timeline**: 5 minutes (after download completes)

---

## Phase 3: Marketing & Web (Do Third)

### 8. Domain & Hosting
- [ ] Purchase domain (automateiq.ca or automateiq.com) at Namecheap/Cloudflare (~$12/year)
- [ ] Point DNS to Vercel (for website)
- [ ] Set up email DNS records (SPF, DKIM, DMARC) for Google Workspace
- **Timeline**: 15 minutes + up to 48 hours DNS propagation

### 9. Vercel — Website Hosting
- [ ] Sign up at https://vercel.com (free tier)
- [ ] Connect GitHub repo
- [ ] Deploy website from /website folder
- [ ] Connect custom domain
- [ ] Verify SSL/HTTPS is active
- **Timeline**: 10 minutes

### 10. LinkedIn — Primary Outreach Channel
- [ ] Update profile with optimized headline/about (see outreach-templates.md)
- [ ] Add Featured section with website link
- [ ] Connect with 20-30 local business owners daily
- [ ] Use connection request templates from outreach-templates.md
- [ ] Set up daily posting schedule (3x/week minimum)
- **Timeline**: 30 minutes initial, 30 min/day ongoing

### 11. Buffer — Social Media Scheduling
- [ ] Sign up at https://buffer.com (free: 3 channels, 10 posts/channel)
- [ ] Connect LinkedIn profile
- [ ] Schedule first 2 weeks of posts from content calendar
- **Timeline**: 15 minutes

---

## Phase 4: Integration Connections

### n8n ↔ Retell AI
```
Retell calls webhook → n8n receives call data →
  → Logs to HubSpot CRM
  → Sends email summary to client
  → Updates internal dashboard
```

### n8n ↔ Website Contact Form
```
Website form submits → n8n webhook receives lead →
  → Scores lead (Hot/Warm/Cold)
  → Creates HubSpot contact
  → Sends notification email
  → Hot leads: immediate Slack/SMS alert
```

### n8n ↔ Stripe
```
Stripe webhook (new subscription) → n8n receives →
  → Triggers onboarding workflow
  → Creates HubSpot deal
  → Sends welcome email
  → Schedules setup call via Cal.com
```

### n8n ↔ Cal.com
```
Cal.com webhook (new booking) → n8n receives →
  → Sends confirmation + prep email
  → Creates/updates HubSpot activity
  → Adds to internal tracking
```

---

## Budget Summary

| Service | Monthly Cost | Notes |
|---------|-------------|-------|
| Google Workspace | $7 | Professional email |
| Retell AI (demo) | ~$5 | 1 number + minimal test usage |
| Domain | ~$1 | Annual cost amortized |
| Stripe | 2.9% + $0.30 | Per transaction, no monthly fee |
| n8n | $0 | Self-hosted |
| HubSpot | $0 | Free CRM |
| Cal.com | $0 | Free tier |
| Buffer | $0 | Free tier |
| Ollama | $0 | Local, free |
| Vercel | $0 | Free tier |
| **Total** | **~$13/month** | **Before first client** |

After first client at $199/month: **+$186/month profit** (net of ~$13 overhead + ~$37 Retell costs per client)

---

## Critical First Week Tasks

1. **Day 1**: Set up Stripe, Cal.com, HubSpot, deploy website
2. **Day 2**: Set up Retell AI demo agent, test thoroughly
3. **Day 3**: Import n8n workflows, configure integrations
4. **Day 4**: Optimize LinkedIn profile, start connecting
5. **Day 5**: Send first 20 LinkedIn connection requests
6. **Day 6-7**: Refine demo, practice pitch, schedule local networking events
