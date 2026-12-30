---
title: How to Start AEO and GEO for Clients With One Buyer Question
description: Build a first client report around one buyer question. Use a worked example to separate brand mentions, linked answers, Google AI clicks and qualified leads.
category: SEO
author: Deepak Parmar
date: '2026-10-05'
readingTime: 5 min read
featuredImage: /images/aeo-geo-client-workflow.svg
tags:
- SEO
- AEO
- GEO
- Google Search Console
keyTakeaways:
- Agree on one buyer question and the business decision the first report should support.
- Score brand mentions and links to the intended page separately, using a fixed set of questions.
- Google's generative AI clicks are part of overall Search performance. Adding the reports together counts traffic twice.
faqs: []
updated: '2026-12-30'
editorialContribution: A worked client report shows how more mentions can coincide with fewer page citations and more clicks with lower CTR, then identifies what to investigate next.
editorialFormat: flexible
---

A client asks, “Are we showing up when someone asks which booking software works for three clinics?” Start your AEO and GEO work by agreeing on what would count as a useful answer. Would a mention of the product be enough? Does the buyer need a link to pricing? Or does the sales team need more enquiries from groups with multiple locations?

For a first month, pick one buyer question, one page that should answer it and one action a qualified visitor could take. That gives you a manageable project even if the client has hundreds of pages.

## Write the brief before buying a tracking tool

Answer engine optimization (AEO) and generative engine optimization (GEO) overlap here. The buyer needs an accurate answer, and the client wants to know whether the answer leads people back to evidence on its website.

For the fictional booking software company, I'd send this brief for approval.

> We'll check whether buyers can find out how three clinics share a booking calendar and what they would pay. The product manager will verify the plan rules. We'll improve the existing pricing page and track requests for a multi-location demo. At the end of the month we'll decide whether to clarify the pricing example or fix the path to booking a demo.

Ask sales for the wording customers actually use. Remove private details. Save a copy of the current page, note its canonical URL and confirm the demo form records a successful submission separately from a button click. If nobody can confirm the plan rules, that is the first job.

## A page worth linking to

Suppose the page currently says “Scales with your team.” A buyer still can't tell whether a third location triggers another subscription. Ask the product manager to price two configurations with the same number of staff, one at a single clinic and one spread across three clinics.

Publish the verified examples side by side. State what counts as a location, whether calendars can be shared and which charges recur. Link to the applicable terms. If the third location needs a quote, explain what information the sales team needs to prepare one. Put the demo link next to that explanation.

Check that Google can reach the page and that the relevant text is visible to visitors. [Google's guidance for AI features](https://developers.google.com/search/docs/appearance/ai-features) is a useful starting point for the technical review. Keep the [timeline for SEO changes](/articles/how-long-does-seo-take/) separate from the date you owe the client a report.

## The first report can point in two directions

Choose a small panel of questions before the edit. For example, take four buying decisions and write three natural versions of each. Keep the wording, product, model where selectable, region, language and account settings consistent. Start a fresh conversation for each question. Record the date, answer and actual link destination. Mark any unavailable answer separately.

Give each answer a maximum of one point for naming the brand and one separate point for linking to the agreed page. A list with three links to the same page still earns one link point. A mention with a link to a reseller earns a mention only.

Here is a worked example for two complete 14 day periods, with the change date left out. All numbers are fictional. The arithmetic was checked in Python. No live prompts or client campaign supplied these figures.

| Measure | Before | After |
| --- | --- | --- |
| Answers naming the brand | 6 of 12, or 50% | 8 of 12, or 66.7% |
| Answers linking to the pricing page | 4 of 12, or 33.3% | 3 of 12, or 25% |
| Google Search generative AI clicks to the page | 18 | 24 |
| Google Search generative AI impressions for the page | 900 | 1,600 |
| Click through rate | 18 / 900 = 2% | 24 / 1,600 = 1.5% |

Two more answers named the brand, yet one fewer linked to the pricing page. With only 12 answers, a single answer moves the rate by about 8.3 percentage points. Inspect the changed answers before recommending a rewrite. Did a competitor provide a clearer example, or did the answer link to the client's help center instead?

Google sent six more clicks as impressions grew faster than clicks. The rate fell by half a percentage point. Those visitors came from a different population than the 12 sample answers. You can't attribute the extra clicks to the two additional mentions.

## Pull the Google figures without double counting

In Search Console, open the [Search generative AI performance report](https://support.google.com/webmasters/answer/16984139?hl=en). Apply the same page filter and complete date windows to both periods. The unfiltered chart aggregates by property. The Pages table groups by URL, so adding its rows can produce a different total.

Google [already includes this activity in overall performance](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). Don't add those 24 clicks to the overall Search total. If the report is missing, the property may have too few impressions. Check the interface before treating exported zeros as measurements. Google says unavailable values can export as zero.

The [December Search Console update](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) also introduced a gradual rollout of generative AI query groups in Insights. If available, use the groups to discover related questions. They don't give you a transcript of each buyer's prompt.

## The decision for next month

If the help center earned the links and answers quoted its plan rules correctly, check whether a visitor can get from there to the pricing example and demo. If answers quoted an expired rule, correct the conflicting source first.

Without verified enquiries, the business outcome is still unknown. Tell the client which link changed, how many clicks arrived and what the sales team needs to confirm. That's enough to choose the next investigation without promising a lift in revenue.
