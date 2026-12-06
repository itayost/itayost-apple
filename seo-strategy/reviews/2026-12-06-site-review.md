# itayost.com SEO review, 2026-12-06

A full review of the live site against Google's latest updates. Every finding below was measured on 2026-12-06 from the live site, Search Console, Google's own docs, live Google results in Israel, or the repo. Section 9 lists the method and sources.

## 1. Bottom line

1. **Visibility is rising fast, but almost none of it turns into clicks.**
   - Over 28 days, clicks rose from 22 to 37 and the average position improved from 32.5 to 22.7.
   - In 90 days the site had 21,577 impressions and 89 clicks.
   - The 44 queries where the site sits in the top 3 brought 1,756 impressions and **0 clicks**.
   - The main reason is Google's AI Overviews: every money query checked today opens with one.
2. **11 of the 60 pages I checked are not in Google, and 8 of them are older pages.**
   - 5 older pages are "unknown to Google": 4 blog posts and the Tal case study.
   - 3 older pages were "crawled, not indexed".
   - 3 new pages (two posts from Nov 24 and a Dec 2 case study) are not discovered yet, which is normal at their age.
   - Most indexed pages were last crawled 1 to 3 months ago, so the Nov 18 fixes have not reached Google yet on many of them.
3. **The November core update probably helped. December's is coming and targets exactly what this site writes.**
   - It is aimed at longer, more complex questions and at personalized results.
   - The site's price and cost guides fit that well. Thin pages and a generic brand do not.
4. **The fixes are mostly cheap and technical:**
   - accurate sitemap dates;
   - article text in the page's main area instead of a "טוען..." placeholder;
   - share images on every page;
   - an up-to-date Google Business Profile.
5. **The bigger wins need you:**
   - real case-study stories;
   - a stronger About page;
   - a decision on which old developer posts to merge or drop;
   - the CRM cost calculator.

## 2. Google's updates and what they mean here

| When | What Google changed | What it means for itayost.com |
|---|---|---|
| Sep 24 to Oct 8 | September spam update | Nothing to do: the site uses no spam tactics. |
| Nov 10 to 24 | **November core update** | The site gained (section 3), though our own Nov 18 and Nov 24 fixes landed in the same weeks. Google says to judge results at least a week after an update ends, and that week has passed. |
| Nov 24 | **December core update preannounced**: longer, complex questions and personalized results; "scheduled to be released in December 2026"; not started as of the last status entry | Expect movement from mid-December, rolling out for up to 2 weeks. Changes made during the rollout can't be measured, so the SEO loop should hold its first changes (decision 1). |
| Nov 24 | New docs: ranking section, generative AI controls, attribution in AI features | Nothing to switch off: the site allows Google's AI features and `Google-Extended`, which is what you want for being cited. |
| Nov 23 | Back button hijacking FAQ added to spam policies | Not relevant: the site doesn't do this. |
| Nov 27 | Sitemap and 404 guidance expanded: leaving a URL out of the sitemap doesn't remove it from Google; `lastmod` must be accurate | Directly relevant: the sitemap's dates are not accurate (4.3). |
| Dec 1 | **Search Console: clicks and CTR from AI Overviews and AI Mode**; AI query groups and impression share in the Insights report (rolling out gradually); property groups | The tool that explains the zero-click problem. Check it first (step 6). |
| Dec 1 to 4 | "Preferred sources" renamed "Favorites"; AI features docs merged into the AI optimization guide | Favorites is for news sources, so it doesn't apply here. The AI guide's advice is plain SEO, with no special "AEO/GEO" tricks. |

## 3. Where the site stands

**Search Console:**

| Window | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| Last 28 days (Nov 5 to Dec 3) | 37 | 7,565 | 0.49% | 22.7 |
| Previous 28 days | 22 | 7,263 | 0.30% | 32.5 |
| Since the core update started (Nov 9 to Dec 3) | 36 | 6,651 | 0.54% | 19.6 |
| The 25 days before it (Oct 15 to Nov 8) | 16 | 6,671 | 0.24% | 36.1 |

**Biggest movers across the update:**
- CRM cost guide: up 25 places to 11.1.
- Project-costs guide: up 16 places.
- CRM service page: up 12 places.
- Website-pricing guide: up 16 places.
- Two pages lost ground: the AI-builders post, down 14, and the hacked-site post, down 6.

**Who searches:**
- 98% of clicks come from Israel.
- Desktop has 4 times the impressions of mobile (17,160 vs 4,344 in 90 days). That fits a business-owner audience.
- Searches for the brand name are tiny: 14 impressions and 0 clicks in 90 days. People find the topics, not you.

**Leads:** PostHog recorded 0 organic-search lead sessions in 28 days. It only counts visitors who accepted analytics, so this is a floor.

## 4. Findings

### 4.1 Indexing (the biggest gap)

I checked 60 pages with Search Console's URL Inspection. 49 are indexed; 11 are not:

| Status | Pages |
|---|---|
| Unknown to Google, old | `/blog/app-development-checklist-2025`, `/blog/building-online-store-israel-complete-guide`, `/blog/react-native-vs-native-2025`, `/blog/mobile-first-design-importance-2025`, `/portfolio/tal-real-estate` |
| Unknown to Google, new (Nov 24 and Dec 2) | `/blog/ai-chatbot-for-business`, `/blog/automated-lead-follow-up-report`, `/portfolio/invoxa` (the other 11 new case studies were not checked; expect the same) |
| Crawled, not indexed (last crawl June and July) | `/blog/nextjs-vs-wordpress-2025`, `/blog/react-vs-wordpress-2024`, `/portfolio/shepes-group` |

**Why this happens:**
- **Unknown pages.** These have been in the sitemap for months, yet Google never even requested them. Google is spending very little crawling on the site.
- **Crawled, not indexed.** Google chose these and left them out. Two are developer topics that overlap (React or Next.js vs WordPress). The third is a 47-word case study.
- **Stale crawls.** Many indexed pages haven't been crawled since August to October:
  - `/clients`: Aug 31
  - `/faq`: Sep 9
  - `/services/landing-pages`: Sep 10
  - `/services/crm-systems`: Oct 29
- **Old review markup still in Google's copy.** Google's stored versions of several pages still carry review markup the site no longer has. `/clients` shows 8 review items. `/portfolio/ta-crm` shows an error: "Missing field itemReviewed". The live pages are clean, and this clears when Google recrawls them.

### 4.2 Search results and AI Overviews (why top rankings get no clicks)

I checked live Google results in Israel (desktop, Hebrew) on Dec 6:

| Query | Search Console position | What Google shows |
|---|---|---|
| תחזוקת אתר מחיר | 1.3 | **AI Overview**, then itayost.com at organic #2 |
| מערכת crm לפי הזמנה | 2.0 to 2.5 | **AI Overview**; itayost.com is **not in the top 10 organic results** |
| כמה עולה מערכת crm | ~11 | **AI Overview**; itayost.com organic #5 |
| בניית אתר לעסק מחיר | not ranking | **AI Overview**; not in the top 10 |

- **"מערכת crm לפי הזמנה."** Search Console reports position 2, but the page is not in the top 10. The likely explanation is that the site is cited inside the AI Overview, which Search Console reports at the top. People rarely click those citations.
  - This means rewriting the CRM page's title (the loop's planned first change) may not move clicks.
  - The new generative AI report in Search Console will confirm or rule this out.
- **The maintenance post** shows "21 בנוב׳ 2025" as its date in results, while every competitor around it shows an October 2026 date. The page shows both a published and an updated date. Google picks which one to display, and here it picked the old one.
- **The answer is in the title.** The maintenance post's title, "₪150-₪2,000 לחודש", already answers the question. Together with the AI Overview, that gives searchers little reason to click.

### 4.3 Technical

**Article text arrives as a placeholder first.**
- On statically built pages, the main area holds a "טוען..." placeholder. The real content (for example 1,293 words on the CRM cost post) sits in a hidden block that a script moves into place.
- Google renders JavaScript, so it sees the text. Crawlers that don't run scripts, including several AI crawlers, see a page whose main area says "loading".
- The cause is `src/app/loading.tsx` and `src/app/blog/[slug]/loading.tsx`. Static pages don't need them.

**Sitemap dates are not real.**
- 36 of 74 URLs get the deploy time as `lastmod`, so every deploy marks them all as changed. Google says it uses `lastmod` only when it is "consistently and verifiably accurate"; otherwise it ignores it for the site. This hurts recrawling of pages that really did change.
- The sitemap also lists `llms.txt`, `llms-full.txt` (510 KB, a full copy of the content) and `rss.xml`. Google crawled `rss.xml` and did not index it.

**49 pages have no share image** (`og:image`).
- The layout sets `/og-image.jpg`, but pages that define their own Open Graph fields replace it.
- Links shared on WhatsApp, LinkedIn or Facebook from blog posts, guides and service pages show no picture.

**Structured data is heavy and partly unused.**
- Every page carries the full `ProfessionalService` block with its service catalog.
- 39 pages have `FAQPage`, 8 have `HowTo` and 31 have `Speakable`. Google's current structured data gallery no longer lists FAQ or HowTo, and Speakable is a beta for topical news queries on Google Assistant.
- None of it hurts, but none of it earns a rich result here.

**Length and duplication:**
- 36 titles run over 60 characters; most are case studies, where the suffix pushes them over.
- Case-study meta descriptions run 190 to 350 characters, while Google shows about 160.
- There are no duplicate titles or descriptions.

**`itayost.com` without www** still collects impressions (198 in 24 days). The 308 redirect set on Nov 29 will merge them over time. Your Google Business Profile still links to the non-www address.

**Speed is good.**
- Lab test, emulated phone on slow 4G: the largest element loads in 1.0 to 1.9 s, and nothing shifts on the page while it loads (CLS 0).
- Main-thread blocking was 200 to 680 ms, highest on the home page and the maintenance post. Keep it in mind for responsiveness (INP).
- Real-visitor numbers need Vercel's paid Observability plan, and the free PageSpeed quota was exhausted today.

### 4.4 Content

**Case studies are thin.**
- The 22 case studies have 31 to 75 words of their own beyond the shared header and footer.
- That is not enough for Google to see value. `shepes-group` (47 words) was crawled and left out.
- These pages are your strongest proof. They need the story: the problem, what you built, and what changed for the client.

**The About page is thin: 185 words.**
- For a one-person business, the About page carries most of the trust ("who is behind this").
- The December update's focus on personalization and familiarity rewards a recognizable person and brand.

**The blog is split between buyers and developers.**
- **Pages that work** are the cost and price guides, which are business-owner intent: maintenance, CRM cost, app cost, project costs, website pricing.
- **Pages that don't work** are developer topics (React, Tailwind, Next.js vs WordPress, React Native). They draw almost nothing, two of them overlap, and most of the unindexed pages are in this group.
- **Overlapping pairs:**
  - react-vs-wordpress-2024 and nextjs-vs-wordpress-2025;
  - building-online-store and ecommerce-platform-comparison;
  - custom-website-vs-wix and ai-website-builders-vs-developer.

**Long, complex questions are already arriving.** In 90 days, 32 queries of 7 or more words showed the site, including AI-assistant style prompts. This is the traffic the December update targets.

### 4.5 Off-site and local

**Backlinks** (DataForSEO, Dec 6):
- **Profile:** 70 referring domains, 107 backlinks, rank 14.
- **Spam:** the backlink spam score is 44. A spike of about 180 new domains in September mostly dropped away by October, which is typical of scraper links. Google ignores such links, so no disavow is needed unless a manual action appears.
- **Real links include:**
  - planb-business.com (30 links)
  - digitalix.co.il
  - otomatzia.com
  - cdx.co.il
  - ccrm.co.il
  - a CRM guide on spike.co.il, linking to your CRM guide
- **Client credit lines:** the credits added on Nov 25 are only starting to be discovered.

**Google Business Profile** ("ItayOst"):
- Claimed, 18 reviews, all 5 stars, 4 photos, category "חברת תוכנה".
- **The description is out of date.** It pitches websites for restaurants and barbers in Tel Aviv and Ramat Gan and claims "+40%" more inquiries, a figure the site itself no longer makes.
- **The listing links to `https://itayost.com/`** instead of `https://www.itayost.com/`.
- The profile is the strongest trust signal you have, and it doesn't match the site's CRM and systems positioning.

### 4.6 What is already good

- **Crawl rules and canonicals:**
  - every page returns 200;
  - Hebrew `lang` and right-to-left direction are set everywhere;
  - one H1 per page;
  - canonicals correct on all 71 pages;
  - robots.txt is clean (fixed Dec 6);
  - HTTPS throughout;
  - the www redirect is a 308.
- **Images and snippets:** no missing image alt text, and no duplicate titles or descriptions.
- **Speed:** fast pages, as measured above.
- **Sources:** every cited statistic is traced to its primary source (Nov 18).
- **Process:** an SEO loop that measures every change.

## 5. Action plan

Ordered by impact per hour. "Me" means I can do it in a PR; "Itay" needs you.

### This week

| # | Step | Why | Effort | Who |
|---|---|---|---|---|
| 1 | Sitemap: real `lastmod` from each page's own date (content dates, service `lastUpdated`, a fixed date for static pages); drop `llms.txt`, `llms-full.txt`, `rss.xml` | Google trusts the dates again and recrawls changed pages first | 1 h | Me |
| 2 | Remove the `loading.tsx` placeholders from statically built pages, and confirm in the built HTML that the article sits inside `<main>` | Every crawler gets the content in the first HTML | 1 h | Me |
| 3 | Default share image for every page (file-based `opengraph-image`), plus per-post images where they exist | Previews on WhatsApp, LinkedIn and Discover | 1 h | Me |
| 4 | Google Business Profile: link to `https://www.itayost.com/`; rewrite the description around systems, CRM and automation for businesses; drop the "+40%" claim; list services; add photos; ask recent clients for reviews | Your strongest trust signal, aligned with the site | 30 min | Itay |
| 5 | Search Console: resubmit the sitemap after step 1; use "Request indexing" on the CRM service page, the CRM cost guide, the maintenance post and the 5 strongest new case studies (a few a day) | Speeds up recrawl of the pages that matter | 15 min | Itay |
| 6 | Search Console, new AI reports: open Performance, then "Generative AI features" (and the Insights card if it shows). Note impressions, clicks and impression share for the CRM and maintenance topics | Confirms whether the top-3, zero-click impressions come from AI Overviews; this decides step 10 | 10 min | Itay |

### After the December core update (from about a week after it ends)

| # | Step | Why | Effort | Who |
|---|---|---|---|---|
| 7 | Rewrite the 5 strongest case studies as stories, 300 to 600 words each: Garden of Eden, Invoxa, Mesob Tarbut, CELLFIX, MTA. Problem, what was built, screens, what changed (only results the client confirms), tech | Turns thin pages into proof Google indexes and buyers trust | 2 to 3 h each, mostly your input | Itay facts, me writing |
| 8 | About page: who you are, years and kinds of projects, how you work, photo, links (LinkedIn, GitHub), the clients you can name | Trust for a one-person business; fits the December update's direction | 1 to 2 h | Itay facts, me writing |
| 9 | Decide the developer posts' fate. Proposed: merge `react-vs-wordpress-2024` into `nextjs-vs-wordpress-2025` (308 redirect); rewrite `react-native-vs-native-2025` and `app-development-checklist-2025` for business owners or merge them into the app-cost guide; leave Tailwind and HTTPS as they are | Fewer, stronger pages; removes overlap | Decision 15 min, then 1 h | Itay decides, me |
| 10 | Price queries in AI Overviews: make each page the one worth citing and clicking. Add your own numbers (real project ranges from your work), a short "what you get from me" box near the top, and keep the visible "עודכן" date first in the byline. Change titles only if step 6 shows plain organic positions | Wins the citation and gives a reason to click | 1 h per page, one page a week via the loop | Loop |
| 11 | Expand the thinnest services (`/services/ecommerce` 373 words, `/services/automations` 395) with process, prices or ranges, and links to matching case studies | Commercial pages with depth rank and convert better | 1 to 2 h each | Me, with your prices |

### Longer term

| # | Step | Why | Effort | Who |
|---|---|---|---|---|
| 12 | Build the CRM cost calculator (already in the playbook) | Unique data that AI Overviews cite and sites link to | 1 to 2 days | Me, after your go |
| 13 | Brand demand: a LinkedIn post per case study, client credits (done), the directories in `outreach/directories.md`, GBP posts | Personalized results favor brands people already know | ongoing | Itay |
| 14 | Structured data tidy-up: keep FAQ only where the questions are visible, drop `HowTo` and `Speakable`, and reference one `ProfessionalService` entity by `@id` instead of repeating it on every page | Lighter pages; nothing lost | 1 h | Me |
| 15 | Shorten case-study titles and descriptions to fit about 60 and 160 characters | Cleaner snippets | 30 min | Me |

## 6. Decisions for Itay

1. **Hold the SEO loop's first changes until a week after the December core update ends?** Recommended: yes. The loop also checks Google's status page each run and logs update dates.
2. **Should I do steps 1, 2, 3, 14 and 15 now in one technical PR?** None of them changes wording or design. Step 2 touches app structure, so it gets a careful before-and-after check.
3. **Which developer posts to merge, rewrite or leave (step 9).**
4. **Case studies and About page:** will you give me 10 minutes of facts per project (problem, what changed, a result the client is OK with)?

## 7. What I could not measure

- **Real-visitor Core Web Vitals.** Vercel's metrics need its paid Observability plan, and the free PageSpeed API quota was used up.
- **Search Console's new generative AI report.** It is not in the API this site uses (step 6).
- **The other 11 new case studies.** They were not inspected; at 4 days old they are almost certainly not discovered yet.

## 8. Notes on the SEO loop

The loop's planned first changes were a new CRM page title and a new maintenance post title. Both should wait for two things:
- the December update to finish plus one week;
- step 6, to see whether those impressions are AI Overview citations.

Until then the loop keeps reporting weekly.

## 9. Method and sources

**Live site:** crawled every sitemap URL on 2026-12-06. Recorded each page's:
- status, title, description and canonical;
- robots meta and headings;
- images and alt text;
- structured data;
- internal links and word count.

**Indexing:** Search Console URL Inspection (through OpenSEO) on 60 pages, plus `llms-full.txt` and `rss.xml`.

**Search data:**
- the site's Search Console API: 28-day, 24-day and 90-day windows; queries, pages, devices and countries;
- PostHog organic lead sessions.

**Live Google results:** desktop, Israel, Hebrew, through OpenSEO.

**Speed:** Playwright on an emulated Pixel 5 with 4x CPU slowdown and a slow 4G profile.

**Backlinks and Business Profile:** DataForSEO through OpenSEO.

**Google sources:**
- [Search Status Dashboard: ranking history](https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history)
- [Search documentation updates](https://developers.google.com/search/updates)
- [Search Central blog, Dec 1 2026: generative AI insights in Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)
- The local mirror in `docs/google-search-central/`, refreshed Dec 2:
  - `ranking/core-updates.md`
  - `crawling-indexing/sitemaps/build-sitemap.md`
  - `appearance/publication-dates.md`
  - `appearance/structured-data/search-gallery.md`
  - `appearance/structured-data/speakable.md`
  - `crawling-docs/robots-txt/robots-txt-spec.md`
