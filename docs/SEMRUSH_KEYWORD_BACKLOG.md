# Semrush Saved Keyword Inventory

## Latest owner decision — December 25, 2026 (quality and recovery)

Run the existing daily publisher at 10:50 AM Asia/Kolkata. **Restructure 3–4 previously published articles and publish only 1–2 genuinely useful new articles per day.** Choose the existing pages by historical Search Console clicks before the December 8–9 visibility decline and absolute click loss versus an equally long recent complete window; prioritize the largest losses, then medium-traffic pages, then remaining quality opportunities. Use impressions and query intent as secondary evidence. Append genuine completed refreshes to `data/editorial-refresh-log.csv`, do not publish private analytics metrics, do not repeatedly refresh the same URL without new evidence, and skip only if there is no meaningful contribution. If analytics history is unavailable, use the preserved baseline and report the limitation. Never delete an existing URL, add a redirect, change canonical public paths, or redirect low-traffic pages merely because they have few clicks. Existing Alternatives URLs remain untouched; do not publish new Alternatives while the generator would add a redirect.

For new content and each refresh, use **editorialFormat: flexible** and a specific **editorialContribution** in frontmatter, choose the structure and voice for that particular topic, and add real original value beyond repeating search results. Use a diagnostic procedure, worked calculation, original analysis, reproducible workflow or actual dated test where useful. Distinguish source-checked guidance, local checks and actual product tests; no invented screenshots, measurements, experience or claims that no other site has the information. Cite at least two authoritative primary sources, and vary section headings, format and length naturally. The new flexible validator retains metadata, image, link, canonical, basic length and source checks, but does not force a universal heading order or six FAQs. Use optional visible matching FAQs when they actually help; set faqs: [] otherwise. Existing unmodified legacy articles retain their prior validator contract. Do not pad text or create new pages to hit quotas. Report actual shortfalls.

Choose among eligible non-Alternatives Semrush question queues or freshly verified material AI news. No forced queue rotation or news quota; 1–2 total new articles, exactly one ledger row per new Semrush article and none for refreshes or news. Keep technical validation, direct-main commit, automatic deployment, unchanged routes and real live-page checks. Compare generated .htaccess and pre-existing sitemap URL set before and after. Once every new/refreshed URL is confirmed live, request indexing individually through the signed-in Search Console URL Inspection UI only where available, within Google's limits; log whether requests were accepted or unavailable, not guaranteed indexation. Never use the restricted Google Indexing API for ordinary articles, bypass login, or mark a sitemap submission as an individual request.

This decision supersedes every conflicting older daily-count, quota, fixed-section, length, FAQ, timing, and page-selection instruction below. Manual work still requires appropriate owner direction.

This repository contains a durable, dated Semrush keyword inventory. The queues are the authorized topic source for the recurring `Tech Updates Daily Publisher` described in `docs/AUTOMATION.md`. They may also be used when the repository owner explicitly invokes `docs/PROMPT_SEMRUSH_QUEUE_PUBLISHING.md` or explicitly requests Semrush research in the current conversation.

For Reddit, owner-named alternatives, and last seven days news runs, follow their own topic-selection rules. Do not use Semrush rows to fill or replace those batches.

## October 13, 2026 snapshot provenance

- Captured: October 13, 2026
- Database: United States
- Authority filters: `Questions`, `All Keywords`, KD 0 through 49
- Alternatives filters: `[product] alternatives`, `All Keywords`, KD 0 through 49
- Raw unique records: 10,319
- Metrics are a dated snapshot. Never present them as live data and never invent a replacement value.

## Complete raw exports

All captured rows, including lower relevance semantic suggestions, are preserved under `data/semrush-exports/`.

| Dataset | Unique rows |
| --- | ---: |
| ChatGPT questions | 1,092 |
| Claude AI questions | 1,488 |
| Gemini AI questions | 717 |
| Perplexity AI questions | 596 |
| Base44 alternatives | 469 |
| Bolt.new alternatives | 263 |
| Lovable alternatives | 508 |
| Manus AI alternatives | 1,991 |
| Wispr Flow alternatives | 1,059 |
| Granola AI alternatives | 1,268 |
| Replit alternatives | 868 |

Do not read every raw export during a normal queue run. They are the audit trail and the source for rebuilding queues with `npm run build:semrush-inventory` after a verified export is intentionally added.

## December 11, 2026 question exports

US Keyword Magic Tool, Questions, All Keywords, KD 0–49. The original CSV files retain all six exported fields and every returned row. No relevance or individual metric update date was supplied. Queues keep search volume above zero, apply topic-specific filters, and skip exact keywords already assigned to an authority queue. AI Media selects practical image, video, music and audio creation or editing questions from the broad AI seed. AI Agents covers software agents and agentic AI. GitHub Copilot includes editor-specific Copilot searches.

| Seed | Exported rows |
| --- | ---: |
| AI (source for AI Media) | 19,424 |
| n8n | 59 |
| NotebookLM | 317 |
| GitHub Copilot | 193 |
| AI Agents | 671 |

## Current publishing queues

Every `.csv` file directly under `data/semrush/queues/` is one publishing queue when the Semrush queue prompt is explicitly invoked. Discover this list from the filesystem at the start of every run. Never assume that only the files listed below exist.

| Queue | Category | Saved topics |
| --- | --- | ---: |
| `data/semrush/queues/alternatives.csv` | Alternatives | 424 |
| `data/semrush/queues/chatgpt.csv` | ChatGPT | 954 |
| `data/semrush/queues/claude.csv` | Claude | 1,304 |
| `data/semrush/queues/gemini.csv` | Gemini | 458 |
| `data/semrush/queues/perplexity.csv` | Perplexity | 165 |
| `data/semrush/queues/ai-media.csv` | AI Media | 635 |
| `data/semrush/queues/n8n.csv` | n8n | 56 |
| `data/semrush/queues/notebooklm.csv` | NotebookLM | 110 |
| `data/semrush/queues/github-copilot.csv` | GitHub Copilot | 74 |
| `data/semrush/queues/ai-agents.csv` | AI Agents | 348 |

The table is documentation, not the queue discovery mechanism. Update it when a queue is added, removed, rebuilt, or its recorded count changes.

## One article per queue rule

An explicitly invoked queue run is an all-queues batch:

1. Count every valid queue CSV found at preflight.
2. Select exactly one eligible unused keyword from every queue.
3. Create exactly one article for each selected keyword.
4. The required article count must equal the queue count.
5. Never take two topics from one queue to compensate for another queue.
6. If any queue is malformed, has an ambiguous category, or contains no eligible unused intent, stop before creating the batch and report the blocker.

Within each queue, inspect rows in descending `priority_score` order when that column exists. Continue past a row when it is already used, duplicates an existing article intent, is off topic, is obsolete, lacks adequate sources, concerns an inactive product, or would produce a weak or unsafe article. The first high-ranked row is not automatically publishable.

For `alternatives.csv`, treat `canonical_topic` as an additional duplicate key. Other rows for the same product are supporting query ideas, not separate articles.

## Duplicate and eligibility checks

Before accepting a row:

- normalize its primary keyword by trimming it, converting it to lowercase, and collapsing repeated whitespace
- compare it with every normalized `primary_keyword` in `data/semrush/used-keywords.csv`
- compare its canonical topic, when present, with the ledger
- inspect all existing article filenames, slugs, titles, descriptions, tags, and primary intent
- reject exact duplicates and semantic cannibalization, even when the wording differs
- confirm the topic is still current and can be supported by at least two authoritative sources
- treat `volume`, `kd`, `cpc_usd`, and `priority_score` as dated snapshot data from the source file listed on each row

## Queue to category mapping

The table above lists the current mappings. For a future CSV:

1. Use the nonempty `category` column when every eligible row uses the same category.
2. If there is no category column, derive a readable category label from the filename stem.
3. Stop for owner direction if the category is ambiguous or conflicts with an existing label.
4. Add the category to `lib/articles.ts` and `scripts/validate-content.mjs` only when required.
5. Confirm its generated archive route, breadcrumb, static export, category archive and article entries directly in the single `/sitemap.xml` file.
6. Do not redesign navigation or the site to add a category.

## Used keyword ledger

`data/semrush/used-keywords.csv` is the append-only selection ledger. It is checked before selection, but the existing article library remains the primary record of article intent.

After the complete queue batch passes content validation, the production build, static page checks, and sitemap checks, append one row per verified queue article with:

- publication date
- article slug
- category
- canonical topic when applicable
- exact primary keyword
- source queue path

Append the ledger rows before the publication commit and include them with the same verified batch. The full Semrush prompt authorizes the agent to commit and push that batch to `main`, which triggers the existing deployment pipeline. Do not add rows for incomplete drafts, rejected topics, Reddit-only articles, or a batch that has not passed every required local check. Never wait for live deployment before recording a fully validated queue batch.

## Documentation maintenance

At the end of each queue run, compare this file and `data/semrush/README.md` with the actual filesystem and inventory metadata. Update them only when a queue was added or removed, a category mapping or schema changed, a queue was rebuilt, provenance changed, or a recorded count became inaccurate. A normal ledger append does not require rewriting the backlog documentation.

## Queue maintenance

The current queues are generated by `scripts/build-semrush-inventory.mjs`. Raw exports are immutable research evidence except for removal of exact duplicate rows caused by pagination retries. Run `npm run build:semrush-inventory` only after adding or correcting a verified raw export. Never delete or regenerate the used keyword ledger.
