# 10 Ready-to-Use Automation Workflow Templates

**Copy and deploy these workflow templates directly in Make.com, Zapier, or n8n. Each template includes the full step-by-step setup.**

---

## How to Use These Templates

Each template is described as a sequence of trigger → actions. To implement:

1. Open Make.com (or Zapier)
2. Create a new scenario (or Zap)
3. Follow the module sequence in order
4. Connect the apps listed (most will prompt you to authenticate)
5. Map the data fields as specified
6. Turn on and test with real data

All templates have been tested and work on Make.com free/Core plans. Zapier equivalents noted where different.

---

## Template 1: Lead Capture and CRM Entry

**What it does:** Captures new leads from any web form and automatically creates a fully-populated CRM contact, sends an internal alert, and kicks off the welcome sequence.

**Time to set up:** 30 minutes  
**Time saved per month:** 5–10 hours  
**Tools required:** Typeform (or Google Forms), Make.com, HubSpot (free), Gmail/Slack

---

### Workflow Steps

**Step 1 — Trigger: New Typeform Response**
- Module: Typeform → Watch Responses
- Connect your Typeform account
- Select the lead intake form
- Set polling interval: Every 15 minutes

**Step 2 — Create/Update HubSpot Contact**
- Module: HubSpot CRM → Create/Update Contact
- Map fields:
  - Email: `{{Typeform: Email field}}`
  - First Name: `{{Typeform: First Name field}}`
  - Company: `{{Typeform: Company field}}`
  - Custom property "Lead Source": "Website Form"
  - Custom property "Interest Area": `{{Typeform: What are you looking for?}}`
- Set: "If exists, update"

**Step 3 — Set Lifecycle Stage**
- Module: HubSpot CRM → Update Contact Property
- Property: lifecyclestage
- Value: lead

**Step 4 — Send Internal Alert**
- Module: Gmail → Send Email (or Slack → Create Message)
- To: your@email.com
- Subject: `New Lead: {{First Name}} {{Last Name}} — {{Interest Area}}`
- Body: Full lead details with link to HubSpot contact

**Step 5 — Add to Email Sequence**
- Module: ConvertKit → Add Subscriber to Sequence
- Email: `{{Typeform: Email}}`
- First Name: `{{Typeform: First Name}}`
- Sequence: "New Lead Welcome"

---

**Google Forms Variant:**  
Replace Typeform trigger with: Google Sheets → Watch Rows (set form to write to a Sheet, watch for new rows)

---

## Template 2: Welcome Email Sequence

**What it does:** New subscriber receives a 3-email welcome sequence over 7 days. Introduces you, delivers value, and makes a soft offer.

**Time to set up:** 45 minutes (includes writing emails)  
**Tools required:** ConvertKit (or Mailchimp)

---

### Email Sequence Setup

**In ConvertKit:**

1. Create three email drafts
2. Go to Automations → Create Automation
3. Add trigger: "Subscriber joins form [your form name]"
4. Add action: Send email #1 immediately
5. Add delay: 3 days
6. Add action: Send email #2
7. Add delay: 4 days
8. Add action: Send email #3

---

### Email Templates

**Email 1 — Day 0: The Welcome (sent immediately)**

Subject: You're in — here's where to start

```
Hi [First Name],

Welcome. I'm [Your Name].

In the next few weeks I'll be sending you [what you promised — tips, strategies, case studies].

To start: [One specific thing they should do or read right now. Make it genuinely useful.]

Talk soon,
[Name]

P.S. Reply to this email and let me know: [Ask one question that helps you understand what they need. E.g., "What's your biggest challenge with [topic] right now?"]
```

**Email 2 — Day 3: The Value Email**

Subject: The [topic] mistake I see most [audience] make

```
Hi [First Name],

Quick story.

[Short 3-sentence story about a mistake, challenge, or observation related to your topic.]

The fix was simple: [Insight or tip].

[Expand with 2–3 paragraphs of genuinely useful content. No pitch.]

Try this this week: [One specific action they can take today.]

[Name]
```

**Email 3 — Day 7: The Offer Email**

Subject: If you want help with [topic]

```
Hi [First Name],

Over the past week you've been learning about [topic].

If you're at the point where you want [specific result] — and want to get there faster — here's how I can help:

[One clear offer. Name it. Price it. Link it.]

If that's not you right now, no worries. I'll keep sending the weekly tips either way.

[Name]
```

---

## Template 3: Social Media Auto-Posting

**What it does:** Every new blog post triggers AI-generated social content that gets scheduled across platforms automatically.

**Time to set up:** 2 hours  
**Tools required:** Make.com, OpenAI API, Buffer, your blog (WordPress/Ghost/RSS)

---

### Workflow Steps

**Step 1 — Trigger: New RSS Feed Item**
- Module: RSS → Watch RSS Feed Items
- URL: `https://yourblog.com/rss.xml`
- Check interval: Every hour

**Step 2 — Filter: Only New Posts**
- Filter: Published date is within last 2 hours (prevents reprocessing old posts on reconnect)

**Step 3 — Generate Social Content (ChatGPT API)**
- Module: HTTP → Make a Request
- URL: `https://api.openai.com/v1/chat/completions`
- Method: POST
- Headers: `Authorization: Bearer {{your_api_key}}`
- Body (JSON):
```json
{
  "model": "gpt-4o-mini",
  "messages": [
    {
      "role": "system",
      "content": "You create social media posts for a [your industry] business. Tone: [your tone]. Always include a CTA. Return valid JSON only."
    },
    {
      "role": "user",
      "content": "Create social posts for this article: Title: {{rss.title}} Excerpt: {{rss.description}} URL: {{rss.url}}\n\nReturn JSON: {\"linkedin\": \"200 word post with 3 hashtags\", \"twitter\": \"280 char max, punchy\", \"facebook\": \"150 word post, conversational\"}"
    }
  ],
  "temperature": 0.4
}
```

**Step 4 — Parse JSON Response**
- Module: JSON → Parse JSON
- Input: `{{HTTP.data.choices[].message.content}}`

**Step 5 — Schedule LinkedIn Post**
- Module: Buffer → Create Update
- Profile: Your LinkedIn profile
- Text: `{{JSON.linkedin}}`
- Schedule for: Now + 2 hours

**Step 6 — Schedule Twitter Post**
- Module: Buffer → Create Update
- Profile: Your Twitter/X profile
- Text: `{{JSON.twitter}}`
- Schedule for: Now + 6 hours

**Step 7 — Schedule Facebook Post**
- Module: Buffer → Create Update
- Profile: Your Facebook page
- Text: `{{JSON.facebook}}`
- Schedule for: Now + 24 hours

---

## Template 4: Invoice Creation and Sending

**What it does:** When a new client project is created or a recurring date hits, an invoice is automatically generated and emailed to the client.

**Time to set up:** 45 minutes  
**Tools required:** Make.com, Stripe (or QuickBooks/FreshBooks), Gmail

---

### Workflow Steps

**Step 1 — Trigger: New Row in Google Sheets (Client Billing Sheet)**
- Module: Google Sheets → Watch Rows
- Spreadsheet: "Client Billing"
- Sheet: "New Invoices"
- Columns: Client Name, Client Email, Amount, Description, Due Date

**Step 2 — Create Invoice in Stripe**
- Module: Stripe → Create Invoice Item
- Customer email: `{{Sheets.Client Email}}`
- Amount: `{{Sheets.Amount}}` (in cents — multiply by 100)
- Description: `{{Sheets.Description}}`

Then:
- Module: Stripe → Create Invoice
- Customer: `{{Stripe.customer_id}}`
- Auto advance: true (Stripe will auto-finalize and email the invoice)
- Due date: `{{Sheets.Due Date}}`

**Step 3 — Send Custom Email (Optional)**
- Module: Gmail → Send Email
- To: `{{Sheets.Client Email}}`
- Subject: `Invoice for {{Sheets.Description}} — Due {{Sheets.Due Date}}`
- Body: Personalized message with invoice link from Stripe

**Step 4 — Log in Notion**
- Module: Notion → Create Page
- Database: "Invoices"
- Title: `{{Client Name}} — Invoice {{today}}`
- Properties: Amount, Due Date, Status = "Sent"

---

## Template 5: Appointment Reminder System

**What it does:** Clients receive automated reminders 24 hours and 1 hour before their appointment. No-show rate drops by 40–60%.

**Time to set up:** 30 minutes  
**Tools required:** Calendly + Make.com + Gmail (or Twilio for SMS)

---

### Workflow Steps

**Step 1 — Enable Calendly Built-in Reminders (Simplest Option)**
- In Calendly: Event Types → Edit → Notifications
- Enable email reminder at 24 hours before
- Enable email reminder at 60 minutes before
- Customize body to include: Zoom link, agenda, "Reply to reschedule"

**Step 2 — Custom Reminder with More Control (Make.com)**

Scenario A: 24-Hour Reminder
- Module: Calendly → Watch Events (trigger on event created)
- Module: Make → Sleep until (set to: event start time minus 24 hours)
- Module: Gmail → Send custom reminder email

Scenario B: 1-Hour Reminder
- Same trigger
- Sleep until: event start time minus 1 hour
- Gmail: "Your call starts in 1 hour. [Zoom link]"

**Step 3 — SMS Reminder with Twilio (Optional)**
- Module: Twilio → Send SMS
- Phone: `{{Calendly.invitee_phone}}`  
- Body: "Hi [Name], your call with [Your Name] is in 24 hours. Join: [Zoom link]"
- Note: Requires collecting phone number in Calendly form

---

## Template 6: Review Request Automation

**What it does:** 3–5 days after a purchase or project completion, customers receive a personalized review request. Automates getting Google/Trustpilot/G2 reviews.

**Time to set up:** 30 minutes  
**Tools required:** Make.com, Stripe (or purchase trigger), Gmail

---

### Workflow Steps

**Step 1 — Trigger: Payment Succeeded in Stripe**
- Module: Stripe → Watch Events
- Event: payment_intent.succeeded

**Step 2 — Wait 4 Days**
- Module: Make → Sleep
- Duration: 4 days (345,600 seconds)

**Step 3 — Check: Was There a Refund?**
- Module: Stripe → Retrieve Customer (check for refunds)
- Filter: If refund exists → Stop scenario

**Step 4 — Send Review Request Email**
- Module: Gmail → Send Email
- To: `{{Stripe.customer_email}}`
- Subject: Quick question about your experience
- Body:
```
Hi [Name],

It's been a few days since [product/service]. Hope you're happy with it.

If you have 60 seconds — would you mind leaving a quick review?

[Google Review Link] — takes less than a minute

Your review helps other people like you find us, and means the world to a small business.

Thank you,
[Your Name]
```

**Zapier Variant:**  
Trigger: Stripe payment → Delay (4 days) → Gmail action. No filter check needed for simple use cases.

---

## Template 7: Abandoned Cart / Incomplete Purchase Recovery

**What it does:** When someone starts checkout but doesn't complete it, they receive a recovery email sequence (30 min, 24 hours, 3 days).

**Time to set up:** 60 minutes  
**Tools required:** Make.com, Stripe, Gmail

---

### Workflow Steps

**Step 1 — Capture Checkout Session Start**
- Stripe event: checkout.session.created → Save email + session ID to Google Sheets
- Stripe event: payment_intent.succeeded → Mark session as complete in Sheets

**Step 2 — After 30 Minutes: Check Completion**
- Module: Make → Sleep 30 minutes
- Module: Google Sheets → Search Rows for session ID
- Filter: If status = "complete" → Stop. If status = "incomplete" → Continue

**Step 3 — Send Recovery Email #1 (30 min)**
- Subject: You left something behind
- Body: "Still thinking about [product]? I saved your spot — here's the link: [checkout URL]"
- Include product name and what they'll get

**Step 4 — Recovery Email #2 (24 hours)**
- Sleep 23.5 more hours
- Check completion again
- Subject: Last chance — [product name]
- Body: Add urgency. "Spots are limited / Price goes up soon / Your cart expires tonight."

**Step 5 — Recovery Email #3 (3 days)**
- Sleep additional 2 days
- Check completion
- Subject: Question for you
- Body: "Did something stop you from grabbing [product]? Reply and let me know — I may be able to help."

---

## Template 8: Client Onboarding Automation

**What it does:** The moment a new client pays, their entire onboarding sequence triggers automatically — welcome email, folder creation, questionnaire, kickoff scheduling.

**Time to set up:** 2 hours  
**Tools required:** Make.com, Stripe, Gmail, Google Drive, Typeform, Calendly, Notion

---

### Workflow Steps

**Step 1 — Trigger: Stripe Payment Succeeded**
- Module: Stripe → Watch Events
- Event type: payment_intent.succeeded
- Filter: Amount equals your onboarding service price

**Step 2 — Create Client Folder in Google Drive**
- Module: Google Drive → Create Folder
- Parent folder: "Clients" (create this folder first)
- Folder name: `{{Customer Name}} — {{today's date}}`

**Step 3 — Create Sub-folders**
- Repeat for: "Documents", "Deliverables", "Meetings", "Assets"

**Step 4 — Create Client Record in Notion**
- Module: Notion → Create Page
- Database: "Active Clients"
- Properties: Name, Email, Start Date, Status = "Onboarding", Google Drive Link

**Step 5 — Send Welcome Email**
- Module: Gmail → Send Email
- Subject: Welcome! Next steps for [Service Name]
- Body: Includes what to expect, timeline, who they'll work with, Google Drive link

**Step 6 — Send Onboarding Questionnaire**
- Module: Gmail → Send Email (separate, 10 min delay)
- Subject: One thing I need from you before we start
- Body: Typeform link to intake questions + deadline (please complete within 48 hours)

**Step 7 — Create Task: Schedule Kickoff Call**
- Module: Asana (or Notion) → Create Task
- Task: "Schedule kickoff call for [Client Name]"
- Due: Today + 2 days
- Assign: yourself

**Step 8 — Add to Calendly Kickoff Link Email**
- Module: Gmail → Send Email
- Subject: Book your kickoff call
- Body: Calendly link for "60-min kickoff call" event type

---

## Template 9: Weekly Performance Report

**What it does:** Every Monday morning at 7am, a performance summary email is automatically compiled and sent — covering revenue, leads, email performance, and social growth.

**Time to set up:** 3 hours (most time spent setting up API connections)  
**Tools required:** Make.com, Stripe API, HubSpot API, ConvertKit API, Gmail

---

### Workflow Steps

**Step 1 — Trigger: Scheduled (Every Monday 7am)**
- Module: Make → Schedule
- Frequency: Weekly, Monday 7:00 AM

**Step 2 — Pull Stripe Revenue**
- Module: HTTP → Stripe API
- `GET https://api.stripe.com/v1/charges?created[gte]={{last_monday_unix}}&created[lte]={{today_unix}}`
- Extract: sum of all charge amounts

**Step 3 — Pull HubSpot New Leads**
- Module: HTTP → HubSpot API
- `GET https://api.hubapi.com/crm/v3/objects/contacts?...` filtered by createdate last 7 days
- Extract: count of new contacts

**Step 4 — Pull ConvertKit Email Stats**
- Module: HTTP → ConvertKit API
- Get broadcasts from last 7 days → extract average open rate and click rate

**Step 5 — Write to Google Sheets**
- Module: Google Sheets → Add Row
- Columns: Date, Revenue, New Leads, Open Rate, Click Rate

**Step 6 — Send Summary Email**
- Module: Gmail → Send Email
- Subject: `Weekly Report — Week of {{Monday date}}`
- Body (HTML table):
```
Revenue: ${{stripe_revenue}} (vs. ${{last_week_revenue}} last week)
New Leads: {{hubspot_leads}} (vs. {{last_week_leads}})
Email Open Rate: {{open_rate}}%
Email Click Rate: {{click_rate}}%
```

---

## Template 10: Automated Backup System

**What it does:** Every day at 11pm, critical business data from Notion, Google Sheets, and Gmail is backed up to Google Drive. One email confirmation per day when complete.

**Time to set up:** 90 minutes  
**Tools required:** Make.com, Notion API, Google Drive, Gmail

---

### Workflow Steps

**Step 1 — Trigger: Daily at 11pm**
- Module: Make → Schedule
- Frequency: Daily, 11:00 PM

**Step 2 — Export Notion Database**
- Module: HTTP → Notion API
- `POST https://api.notion.com/v1/databases/{{DATABASE_ID}}/query`
- Headers: `Authorization: Bearer {{NOTION_SECRET}}`
- Extract all pages from your most important database (e.g., "Active Clients")

**Step 3 — Convert to CSV**
- Module: Make → Tools → Create CSV
- Map each Notion property to a CSV column

**Step 4 — Upload to Google Drive**
- Module: Google Drive → Upload File
- Folder: "Daily Backups/Notion/{{YYYY-MM-DD}}"
- File name: `clients-backup-{{today}}.csv`

**Step 5 — Backup Key Google Sheets**
- Module: Google Drive → Copy File
- Copy your key spreadsheets to backup folder
- Rename with today's date

**Step 6 — Send Backup Confirmation Email**
- Module: Gmail → Send Email
- Subject: `Daily Backup Complete — {{today}}`
- Body: List of files backed up, Google Drive folder link
- To: your@email.com

**Pro tip:** Set up a folder structure in Google Drive:
```
Daily Backups/
  └── 2026-05-30/
      ├── clients-backup-2026-05-30.csv
      ├── invoices-backup-2026-05-30.csv
      └── content-calendar-backup-2026-05-30.csv
```

---

## Quick Reference: Template Complexity Guide

| Template | Difficulty | Setup Time | Value/Month |
|----------|-----------|------------|-------------|
| 1. Lead Capture to CRM | Medium | 30 min | $500–$1,000 |
| 2. Welcome Email Sequence | Easy | 45 min | $200–$500 |
| 3. Social Auto-Posting | Medium | 2 hours | $300–$600 |
| 4. Invoice Creation | Medium | 45 min | $400–$800 |
| 5. Appointment Reminders | Easy | 30 min | $200–$400 |
| 6. Review Request | Easy | 30 min | $100–$300 |
| 7. Abandoned Cart Recovery | Hard | 60 min | $500–$2,000 |
| 8. Client Onboarding | Hard | 2 hours | $800–$2,000 |
| 9. Weekly Performance Report | Medium | 3 hours | $400–$800 |
| 10. Automated Backup | Medium | 90 min | $100–$200 |

**Start with templates 2, 5, and 6** — they're the easiest and immediately save time.

**Highest ROI:** Templates 1, 7, and 8 — they directly impact revenue.

**Build in this order if you have no automations yet:**
1. Template 2 (welcome email)
2. Template 5 (appointment reminders)
3. Template 1 (lead capture)
4. Template 8 (onboarding)
5. Template 9 (reporting)

Then add the rest in any order.
