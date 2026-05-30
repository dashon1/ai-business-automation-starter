# The 30-Day Business Automation Plan

**Week-by-week system for automating email, social media, CRM, and reporting — with tools, steps, and time estimates.**

---

## Before You Start

**Requirements:**
- Completed the Automation Audit (01_automation-audit.md) and have your top 5 tasks
- Accounts at: Make.com (or Zapier), Notion, Gmail
- 2–3 hours per week for 4 weeks

**What you'll have at the end of 30 days:**
- 8–12 live automations running in the background
- Estimated 5–15 hours/week returned to you
- A reusable automation system you can expand indefinitely

**The Rule:** Build one automation per day. Don't skip ahead. Each week's automations build on each other.

---

## Week 1: Email and Calendar Automation

**Theme:** Eliminate inbox and scheduling busywork  
**Time investment:** 6–8 hours  
**Expected time saved per week:** 3–5 hours

---

### Day 1: Welcome Email for New Subscribers (90 min)

**What it does:** Every new email subscriber receives a welcome email within 60 seconds of signing up — automatically, forever.

**Tools:** ConvertKit (or Mailchimp) + Zapier

**Steps:**
1. Create your welcome email in ConvertKit. Keep it simple: who you are, what they'll get, one CTA
2. Set up ConvertKit's built-in automation: "Subscriber joins list → send welcome email"
3. If using a separate form tool (Typeform, Gravity Forms): Create Zapier Zap — New form submission → Add subscriber in ConvertKit
4. Test: Submit your own form, verify email arrives within 60 seconds

**Common mistake:** Making the welcome email too long. Keep it under 200 words.

**Time saved:** 5 min per subscriber × average 20 new subscribers/week = 100 min/week

---

### Day 2: Email Triage and Labeling (60 min)

**What it does:** Gmail automatically labels incoming emails by type — so you process in batches instead of one by one.

**Tools:** Gmail filters + labels

**Steps:**
1. In Gmail, go to Settings → Filters and Blocked Addresses
2. Create filter: From [your top lead sources] → Apply label "Leads", skip inbox
3. Create filter: Subject contains "invoice" OR "payment" → Apply label "Finance"
4. Create filter: Subject contains "support" OR "help" → Apply label "Support"
5. Create filter: From [newsletter domains] → Apply label "Reading", skip inbox, mark read
6. Check filtered emails once per day in batches instead of reacting in real-time

**Time saved:** 30–45 minutes of reactive email checking reduced to two 10-minute batch sessions daily.

---

### Day 3: Meeting Scheduling (90 min)

**What it does:** Eliminate all back-and-forth emails when scheduling calls. Prospects book directly on your calendar.

**Tools:** Calendly (free) + Google Calendar + Gmail

**Steps:**
1. Create Calendly account (free tier: one event type)
2. Connect to Google Calendar — Calendly reads your availability and blocks booked times
3. Create event type: "Discovery Call — 30 minutes"
4. Set availability hours (e.g., Tue–Thu 10am–4pm)
5. Set buffer time: 15 min before and after each call
6. Add to email signature: "Book a call: [your Calendly link]"
7. Bonus: Use Make/Zapier to add every Calendly booking to your CRM automatically

**Time saved:** 15–30 minutes per scheduled call (no back-and-forth). At 10 calls/week: 2.5+ hours saved.

---

### Day 4: Meeting Reminders (45 min)

**What it does:** Send automatic reminders 24 hours and 1 hour before every meeting. Reduces no-shows by 40–60%.

**Tools:** Calendly (built-in) + Gmail + Make/Zapier (optional custom)

**Steps:**
1. In Calendly → Event Types → Edit → Notifications and Cancellation Policy
2. Enable email reminder at 24 hours and 1 hour before
3. Customize the reminder template: include call agenda, Zoom link, and prep questions
4. For more control: Zapier — New Calendly event → Create task in project manager + send custom SMS reminder

**Time saved:** 10 min per no-show prevention × 2 fewer no-shows/week = 20 min + recovered meeting time.

---

### Day 5: Post-Meeting Follow-Up (60 min)

**What it does:** Automatically send a follow-up email with notes and next steps within 1 hour of a call ending.

**Tools:** Calendly + Make/Zapier + Gmail template

**Steps:**
1. Write a follow-up email template with placeholders: `[prospect_name]`, `[next_steps]`, `[meeting_date]`
2. In Make: Trigger = Calendly invitee event ended
3. Action: Send Gmail with template — auto-fill `[meeting_date]` and `[prospect_name]` from Calendly data
4. Leave `[next_steps]` as a reminder to fill manually before sending — or use a ChatGPT step to draft suggested next steps based on meeting type

**Time saved:** 20 min per meeting × 10 meetings/week = 3.3 hours/week

---

## Week 1 Checkpoint

By end of Day 5 you should have running:
- [ ] Welcome email automation
- [ ] Gmail label filters
- [ ] Calendly scheduling page live
- [ ] Meeting reminders enabled
- [ ] Post-meeting follow-up template in Make/Zapier

**Review:** Pull up Calendly and Gmail. Confirm labels are working. Test welcome email with a new signup. Fix anything broken before moving to Week 2.

---

## Week 2: Social Media and Content Automation

**Theme:** Publish consistently without spending hours on social media  
**Time investment:** 5–7 hours  
**Expected time saved per week:** 4–6 hours

---

### Day 8: Social Media Scheduling (90 min)

**What it does:** Queue an entire week of social content in 45 minutes every Monday. Posts go out automatically.

**Tools:** Buffer (free) or Publer or Hypefury

**Steps:**
1. Create Buffer account — connect LinkedIn, Instagram, Facebook, Twitter/X
2. Set a posting schedule: 3–5 days/week, best times for your audience (Buffer suggests based on engagement)
3. Every Monday: Write 5–7 posts. Add them to Buffer queue. Done for the week.
4. Use Buffer's AI Assistant to repurpose one piece of content into 3 platform-specific posts

**Time saved:** Replaces 30 minutes of daily social posting with 45 minutes of weekly batching = 3 hours saved/week.

---

### Day 9: Blog Post to Social Content Pipeline (2 hours)

**What it does:** Every time you publish a blog post, automatically generate and schedule social posts for LinkedIn, Twitter, and Facebook.

**Tools:** WordPress (or Ghost/Substack) + Make.com + ChatGPT API + Buffer

**Steps:**
1. In Make: Trigger = New RSS feed item from your blog
2. HTTP module: Call ChatGPT API with prompt:
   ```
   Given this blog post title and excerpt: [title] [excerpt]
   Write 3 social media posts:
   1. LinkedIn (200 words, professional tone, 3 hashtags)
   2. Twitter/X (280 chars, punchy hook)
   3. Facebook (150 words, conversational)
   Return as JSON: {"linkedin": "...", "twitter": "...", "facebook": "..."}
   ```
3. Buffer module: Create scheduled posts for each platform using returned text
4. Set schedule: LinkedIn +2 hours, Twitter +6 hours, Facebook +24 hours after publish

**Time saved:** 45 min of manual content repurposing per blog post × 4 posts/month = 3 hours/month.

---

### Day 10: Content Calendar in Notion (60 min)

**What it does:** A central Notion database tracks every piece of content you publish and every automation output.

**Tools:** Notion + Make/Zapier

**Steps:**
1. Create Notion database: "Content Calendar"
2. Properties: Title, Platform, Status (Draft/Scheduled/Published), Publish Date, Content Type, Notes
3. Connect Make: Every Buffer post created → Create Notion row automatically
4. View: Create a Calendar view filtered by Publish Date
5. View: Create a Board view grouped by Status

Now you have a live, automatically-updated content calendar without manually maintaining it.

---

### Day 11: Social Mention Tracking (60 min)

**What it does:** Automatically save brand mentions and keywords to a Notion database for weekly review.

**Tools:** Mention.com (free tier) OR Google Alerts + Make.com + Notion

**Steps:**
1. Set up Google Alerts for your name, business name, and 2–3 competitor names
2. Alerts arrive in Gmail with subject "Google Alert - [keyword]"
3. Make trigger: Gmail label "Google Alerts" → Extract mention data → Create Notion row
4. Weekly: Review Notion database for opportunities to engage or respond

**Time saved:** Replaces daily monitoring with one 20-minute weekly review.

---

## Week 2 Checkpoint

By end of Week 2 you should have:
- [ ] Social scheduling tool connected with 5+ platforms
- [ ] Blog-to-social pipeline running
- [ ] Content calendar auto-updating in Notion
- [ ] Mention tracking in Notion

---

## Week 3: CRM and Follow-Up Automation

**Theme:** Never let a lead fall through the cracks  
**Time investment:** 6–8 hours  
**Expected time saved per week:** 3–5 hours

---

### Day 15: Lead Capture to CRM (2 hours)

**What it does:** Every lead that fills out your website form is automatically added to your CRM, tagged, and put into a follow-up sequence.

**Tools:** Typeform (or Google Forms) + Make.com + HubSpot (free CRM) + Gmail

**Steps:**
1. Ensure all lead forms feed into Typeform or have a Zapier/Make trigger
2. Make scenario: New Typeform submission →
   - Create/update HubSpot contact with all form fields
   - Set contact lifecycle stage to "Lead"
   - Add tag based on which form they filled (service type, interest area)
   - Send internal Slack/email alert: "New lead: [name] — [interest]"
   - Enroll contact in follow-up email sequence in ConvertKit
3. Test with a real form submission

**Time saved:** 15 min per lead × 20 leads/week = 5 hours/week.

---

### Day 16: Follow-Up Sequence (90 min)

**What it does:** Leads who don't book a call automatically receive follow-up emails at Day 2, Day 4, and Day 7 — written in your voice, personalized with their name and interest.

**Tools:** ConvertKit (or ActiveCampaign) + CRM tags

**Steps:**
1. Write 3 follow-up emails:
   - Day 2: Value-add email (share relevant resource, no pitch)
   - Day 4: Social proof email (case study or testimonial)
   - Day 7: Soft CTA ("Have 15 minutes to chat?")
2. Create ConvertKit sequence with 2-day and 4-day delays
3. Automation: When lead enters CRM and lifecycle = Lead → add to sequence
4. Remove from sequence automatically when they book a call (Calendly → CRM tag update → remove from sequence)

---

### Day 17: Abandoned Lead Revival (60 min)

**What it does:** Leads who went cold (no activity in 14 days) automatically receive a re-engagement email.

**Tools:** HubSpot (workflow automation) + Gmail + Make

**Steps:**
1. HubSpot workflow: If contact is Lead + Last activity date > 14 days ago → Send re-engagement email
2. Re-engagement email: Short, personal-feeling, one question ("Still looking for help with [their interest]?")
3. Track: If they click → update lifecycle to "Marketing Qualified Lead" → alert sales
4. If no response in 7 more days → Move to "Long-term nurture" tag

---

### Day 18: CRM Update Automation (45 min)

**What it does:** Automatically update CRM fields based on actions leads take — so your CRM stays current without manual updates.

**Tools:** Make.com + HubSpot

**Steps:**
1. Calendly books call → HubSpot contact lifecycle updates to "Sales Qualified Lead"
2. Stripe payment received → HubSpot contact lifecycle updates to "Customer" + logs deal won
3. ConvertKit email opened 3 times → HubSpot contact tagged "High Engagement"
4. These automatic updates trigger different follow-up sequences in real time

---

## Week 3 Checkpoint

- [ ] All leads entering CRM automatically from forms
- [ ] Follow-up sequence active (Day 2, Day 4, Day 7)
- [ ] Re-engagement automation live
- [ ] CRM updates triggering from external actions

---

## Week 4: Reporting and Analytics Automation

**Theme:** Get weekly insights without pulling reports manually  
**Time investment:** 5–6 hours  
**Expected time saved per week:** 2–3 hours

---

### Day 22: Weekly Performance Dashboard (2 hours)

**What it does:** Every Monday morning, a report compiles last week's key numbers and lands in your inbox — automatically.

**Tools:** Google Sheets + Make.com + Gmail + (optionally) Google Analytics API

**Steps:**
1. Create a Google Sheet: columns for each metric you want to track weekly
   (revenue, new leads, emails opened, social followers, calls booked, etc.)
2. Make scenario: Trigger = Every Monday at 6am
3. Make pulls data from:
   - Stripe API: revenue last 7 days
   - HubSpot API: new leads last 7 days
   - ConvertKit API: email open rate last week
   - Google Analytics: website traffic last 7 days
4. Make writes each metric to a new row in Google Sheets
5. Make sends Gmail summary email with all metrics formatted in a table

---

### Day 23: Notion Metrics Hub (60 min)

**What it does:** All metrics from all tools flow into one Notion page — your single source of truth.

**Tools:** Make.com + Notion

**Steps:**
1. Create Notion database: "Weekly Metrics"
2. Properties: Week (date), Revenue, New Leads, Email Open Rate, Social Growth, Calls Booked
3. Connect the Day 22 scenario: After writing to Google Sheets, also write to Notion
4. Create a Notion formula property: "Revenue per Lead = Revenue / New Leads"
5. Create a Notion chart view if using Notion Charts (or export to Google Sheets for charts)

---

### Day 24: Anomaly Alerts (45 min)

**What it does:** If any metric drops significantly, you get an instant Slack/email alert — so you notice problems within hours instead of days.

**Tools:** Make.com + Slack

**Steps:**
1. In Make: After the metrics-pulling scenario runs, add filter logic:
   - If revenue < previous week × 0.7 (30% drop) → Send Slack alert: "Revenue alert: down 30%"
   - If new leads = 0 → Send Slack alert: "No new leads this week — check lead capture automation"
   - If email open rate < 20% → Alert: "Low open rate — review recent subject lines"
2. Also set an upside alert: If revenue > previous week × 1.5 → Celebration Slack message

---

### Day 25: Monthly Report Auto-Generation (2 hours)

**What it does:** On the 1st of each month, a complete performance report is generated and sent to you (and optionally your clients).

**Tools:** Make.com + Google Docs template + Gmail

**Steps:**
1. Create a Google Docs report template with placeholders: `{{month}}`, `{{revenue}}`, `{{new_leads}}`, etc.
2. Make scenario: Trigger = 1st of each month at 8am
3. Make copies the template to a new Google Doc, replaces all placeholders with actual numbers from Google Sheets
4. Make generates a PDF from the completed Google Doc
5. Make sends the PDF via Gmail — to you, and optionally to clients automatically

---

## Week 4 Checkpoint

- [ ] Weekly metrics report landing in inbox automatically
- [ ] Notion metrics hub updating automatically
- [ ] Anomaly alerts configured
- [ ] Monthly report auto-generating on the 1st

---

## End of 30 Days: Your Automation Stack

If you followed this plan, you now have:

| Automation | Time Saved/Week |
|-----------|----------------|
| Welcome email | 100 min |
| Email filtering | 45 min |
| Scheduling (no back-and-forth) | 2.5 hours |
| Meeting reminders | 20 min |
| Post-meeting follow-up | 3 hours |
| Social media scheduling | 3 hours |
| Blog-to-social pipeline | 45 min |
| Lead capture to CRM | 5 hours |
| Follow-up sequences | 3 hours |
| Weekly reporting | 2 hours |
| **Total** | **~21 hours/week** |

At a $100/hour rate: **$2,100/week in recovered capacity.** Annual value: **$109,200.**

Cost of tools to run all of this: **$50–$150/month.**

**Next step:** Open `04_automation-templates.md` for the ready-to-deploy workflow templates.
