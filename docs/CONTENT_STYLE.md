# Content Style Guide

## Latest owner decision — December 25, 2026 (quality and recovery)

Run the existing daily publisher at 10:50 AM Asia/Kolkata. **Restructure 3–4 previously published articles and publish only 1–2 genuinely useful new articles per day.** Choose the existing pages by historical Search Console clicks before the December 8–9 visibility decline and absolute click loss versus an equally long recent complete window; prioritize the largest losses, then medium-traffic pages, then remaining quality opportunities. Use impressions and query intent as secondary evidence. Append genuine completed refreshes to `data/editorial-refresh-log.csv`, do not publish private analytics metrics, do not repeatedly refresh the same URL without new evidence, and skip only if there is no meaningful contribution. If analytics history is unavailable, use the preserved baseline and report the limitation. Never delete an existing URL, add a redirect, change canonical public paths, or redirect low-traffic pages merely because they have few clicks. Existing Alternatives URLs remain untouched; do not publish new Alternatives while the generator would add a redirect.

For new content and each refresh, use **editorialFormat: flexible** and a specific **editorialContribution** in frontmatter, choose the structure and voice for that particular topic, and add real original value beyond repeating search results. Use a diagnostic procedure, worked calculation, original analysis, reproducible workflow or actual dated test where useful. Distinguish source-checked guidance, local checks and actual product tests; no invented screenshots, measurements, experience or claims that no other site has the information. Cite at least two authoritative primary sources, and vary section headings, format and length naturally. The new flexible validator retains metadata, image, link, canonical, basic length and source checks, but does not force a universal heading order or six FAQs. Use optional visible matching FAQs when they actually help; set faqs: [] otherwise. Existing unmodified legacy articles retain their prior validator contract. Do not pad text or create new pages to hit quotas. Report actual shortfalls.

Choose among eligible non-Alternatives Semrush question queues or freshly verified material AI news. No forced queue rotation or news quota; 1–2 total new articles, exactly one ledger row per new Semrush article and none for refreshes or news. Keep technical validation, direct-main commit, automatic deployment, unchanged routes and real live-page checks. Compare generated .htaccess and pre-existing sitemap URL set before and after. Once every new/refreshed URL is confirmed live, request indexing individually through the signed-in Search Console URL Inspection UI only where available, within Google's limits; log whether requests were accepted or unavailable, not guaranteed indexation. Never use the restricted Google Indexing API for ordinary articles, bypass login, or mark a sitemap submission as an individual request.

This decision supersedes every conflicting older daily-count, quota, fixed-section, length, FAQ, timing, and page-selection instruction below. Manual work still requires appropriate owner direction.

Write like a skilled technology journalist explaining a real problem to a thoughtful friend. Use simple English, active voice, short paragraphs, concrete evidence, and varied sentence rhythm. Sound human, calm, and useful.

The repository owner's manual topic input changes what to cover, not how an article is structured. Use the applicable template below for Reddit-derived topics, requested alternatives articles, and invoked last seven days news articles.

Do not use AI clichés, generic introductions, false certainty, keyword stuffing, copied comments, invented experience, or repetitive transitions. Do not use em dashes or en dashes. Avoid hyphens in prose when the sentence can be rewritten naturally. Official product names, URLs, code, and required technical syntax may keep their punctuation.

## Shared article contract

1. Write 1,600 to 2,400 words by default and never publish below 1,200 words.
2. Use one primary keyword and natural variants. Never repeat a phrase only for SEO.
3. Use a useful title of roughly 55 to 65 characters when natural.
4. Write a clear description around 145 to 160 characters.
5. Answer the main question in the first 100 words.
6. Include at least three frontmatter takeaways and six frontmatter FAQs.
7. Put the readable FAQ in the article body. Frontmatter FAQs exist for structured data.
8. Cite important factual claims through current primary or authoritative links in the prose.
9. Link only to internal articles that exist.
10. Distinguish facts, reports, opinions, tests, and inference.
11. Do not claim hands on testing unless the run actually performed and documented that test.
12. Use `author: Deepak Parmar`.

## Authority question template

Use these H2 headings in this order for every non alternatives article dated October 14, 2026 or later:

1. `Short Answer`
2. `What the Question Really Means`
3. `How It Works`
4. `Practical Steps`
5. `Common Problems`
6. `What Does Not Work`
7. `Safety and Limitations`
8. `Key Takeaways`
9. `Related Reading`
10. `FAQ`

Adapt the content under each heading to the topic. Do not force fake problems or an official response when none exists. Use six to ten query fanout questions to make the article complete.

## Alternatives template

Use these H2 headings in this order for every article in the `Alternatives` category:

Alternatives articles use the root-level canonical URL `/topic-slug/`. Never create or retain an internal link to an Alternatives article under `/articles/topic-slug/`; that legacy path exists only as a permanent redirect.

1. `Quick Answer`
2. `How We Chose These Alternatives`
3. `Best Alternatives`
4. `Comparison Table`
5. `How to Choose`
6. `What to Avoid`
7. `Key Takeaways`
8. `Related Reading`
9. `FAQ`

Explain who each product suits, its key strengths, important limits, current pricing context, migration considerations, and why someone may prefer it over the original tool. Use a concise comparison table based on verified information. Do not rank products through arbitrary scores. Do not write filler entries just to make a large number.

## AI News and breaking news template

Use these H2 headings in this order for every article in the `AI News` category and for time-sensitive news articles created through `docs/LAST_SEVEN_DAYS_NEWS_PUBLISHING.md`:

1. `News Summary`
2. `What Happened`
3. `Why It Matters`
4. `Key Details`
5. `Who Is Affected`
6. `What Happens Next`
7. `What We Know and Do Not Know`
8. `Key Takeaways`
9. `Related Reading`
10. `FAQ`

Before the first H2, add a concise standfirst that explains what happened, when it happened, who is affected, and why it matters. Keep the reporting factual and time specific. The site builds its table of contents automatically from the H2 headings, so never add a second manual table of contents.

Every article created through the last seven days news workflow must set `contentType: news` in frontmatter so brand-category news receives the same validation as `AI News` articles.

## Editorial trust

Never present paid inclusion as independent selection. If Tech Updates later accepts sponsorship or paid placement, disclose it clearly and keep the comparison criteria consistent. Do not guarantee rankings, revenue, traffic, or business results.
