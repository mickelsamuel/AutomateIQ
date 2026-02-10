# AI Receptionist Setup Guide — AutomateIQ

## Overview

This guide covers setting up a white-label AI receptionist for clients using Retell AI. This is the fastest path to recurring revenue — a single client pays $199-499/month and takes ~30 minutes to configure.

---

## Step 1: Create Retell AI Account

1. Go to https://www.retellai.com and sign up
2. Free tier includes trial credits
3. Navigate to Dashboard → Phone Numbers
4. Purchase a US/Canada number ($2/month each)

## Step 2: Create an AI Agent

1. Dashboard → Agents → Create Agent
2. Configure:
   - **Agent Name**: `[Client Business Name] Receptionist`
   - **Voice**: Choose from Retell's voice library (recommend "Rachel" or "James" for professional tone)
   - **Language**: English (or French for Quebec clients)
   - **LLM**: Use Retell's built-in or connect OpenAI/Claude API key

## Step 3: Write the Agent Prompt

Template for a dental office:

```
You are a friendly, professional receptionist for [Business Name], a dental clinic in Montreal.

Your responsibilities:
1. Answer incoming calls warmly: "Thank you for calling [Business Name], how can I help you today?"
2. Book appointments — ask for: name, phone number, preferred date/time, reason for visit
3. Answer FAQs about the practice (see knowledge base below)
4. For emergencies, direct them to call 911 or visit the nearest hospital
5. If you can't answer a question, say "Let me have someone from our team get back to you" and collect their contact info

Business hours: Monday-Friday 8AM-5PM, Saturday 9AM-1PM, Closed Sunday
Address: [Client Address]
Phone: [Client Phone]

IMPORTANT:
- Always be polite and patient
- Never provide medical advice
- Confirm details back to the caller before ending
- At the end of each call, say "Is there anything else I can help you with?"
```

## Step 4: Configure Knowledge Base

Upload or enter client-specific FAQs:
- Services offered and pricing
- Insurance accepted
- Parking information
- New patient procedures
- Cancellation policy

Retell supports:
- Direct text input
- PDF upload
- URL scraping

## Step 5: Set Up Call Routing

1. **Business Hours**: AI answers directly
2. **After Hours**: AI answers with modified greeting ("We're currently closed, our hours are...")
3. **Overflow**: If AI can't resolve, transfer to client's real phone number
4. **Voicemail fallback**: If transfer fails, collect message and email to client

## Step 6: Connect Calendar (Optional)

For appointment booking:
1. Client creates a Cal.com account (free tier)
2. Get Cal.com API key
3. In Retell, add a "Book Appointment" function/tool
4. Configure it to call Cal.com API to check availability and book

## Step 7: Configure Notifications

Set up email/SMS notifications for:
- Every call summary → client's email
- Booked appointments → client + calendar
- Missed calls → immediate SMS alert
- Weekly report → Monday morning summary email

Use n8n workflow to process Retell webhooks and route notifications.

## Step 8: Testing

Before going live:
1. Call the AI number yourself 5-10 times
2. Test edge cases: multiple appointments, after-hours, transfer
3. Test FAQ accuracy
4. Have a friend call without knowing it's AI — get their feedback
5. Record test calls and review with client

## Step 9: Client Handoff

1. Port client's existing number to Retell OR set up call forwarding
2. Train client on the dashboard (show call logs, transcripts)
3. Set up their login to view analytics
4. Schedule 1-week check-in call
5. Provide support email/phone

---

## Pricing to Client

| Plan | Minutes/Month | Price | Your Cost | Margin |
|------|--------------|-------|-----------|--------|
| Starter | 500 | $199/mo | ~$37 | $162 |
| Professional | 1,500 | $399/mo | ~$107 | $292 |
| Enterprise | 3,000 | $699/mo | ~$212 | $487 |

Your cost = Retell per-minute ($0.07) × minutes + phone number ($2) + LLM costs (~$0.003/min)

---

## Demo Script

When pitching to potential clients, use this demo flow:

1. "Let me show you what your customers would experience"
2. Call the demo number on speaker
3. AI answers: "Thank you for calling [Demo Business], how can I help?"
4. Ask: "I'd like to book an appointment for next Tuesday"
5. AI handles the booking conversation
6. After the call: "That's what your customers get — 24/7, never misses a call, never calls in sick"

**Key selling points:**
- "62% of calls to small businesses go unanswered"
- "Each missed call costs you $200-1,000 in lost revenue"
- "Our AI answers in under 1 second, 24/7/365"
- "Fully compliant with Canadian regulations — we're local in Montreal"

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| AI sounds robotic | Adjust voice settings, add more natural prompts like "um" and "let me check" |
| Wrong answers | Update knowledge base, add specific FAQ entries |
| High latency | Check LLM provider, consider switching to faster model |
| Calls dropping | Check Retell status page, verify phone number is active |
| Client complaints | Review call transcripts, adjust prompts, add edge cases |
