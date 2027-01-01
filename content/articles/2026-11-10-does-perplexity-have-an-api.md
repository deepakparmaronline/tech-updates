---
title: Does Perplexity Have an API? What 13 Searches Really Cost
description: Compare Perplexity Search and Agent APIs. See how grouping 13 queries changes the cost of a daily research job and when you should keep requests separate.
category: Perplexity
author: Deepak Parmar
date: '2026-11-10'
readingTime: 4 min read
featuredImage: /images/does-perplexity-have-an-api.svg
tags:
- Perplexity
- Search API
- Agent API
- API pricing
keyTakeaways:
- Use Search for ranked sources and Agent for a generated answer with supporting links.
- Search bills by successful request. A request can contain up to five queries sharing one result limit.
- Compare coverage as well as cost before grouping the questions in a recurring job.
faqs: []
updated: '2027-01-01'
editorialContribution: A calculated budget for 12 daily research briefs shows how the price changes when queries share a result pool, including the extra cost of preserving one critical search.
editorialFormat: flexible
---

Yes. Perplexity offers a [Search API](https://docs.perplexity.ai/docs/search/quickstart) that returns ranked web results your code can process, and an [Agent API](https://docs.perplexity.ai/docs/agent-api/quickstart) that can use web search to produce an answer with citations.

Here's the decision I'd make for a daily research email. If an editor will pick five stories and write the commentary, start with Search. If the application must draft the commentary itself, price the Agent request separately. The distinction matters because the same 13 questions can cost very different amounts depending on how you send them.

## A budget for 12 daily briefs

Imagine a publisher tracking 12 software products every day for 30 days. For each product, the editor runs 13 searches covering several angles, including release notes, service interruptions and integration changes. Each product needs its own brief.

[Perplexity's pricing page](https://docs.perplexity.ai/docs/getting-started/pricing), checked January 1, 2027, lists standard Search at **$5 per 1,000 successful requests** and Fast Search at **$1 per 1,000**. One successful request can carry up to five queries for one charge. The Search endpoint has no additional token fee.

There are 360 product briefs in the month. Sending 13 individual searches per brief takes 4,680 requests. Grouping those queries into sets of five, five and three brings that down to 1,080 requests.

| How you send the queries per product | Requests in 30 days | Standard Search | Fast Search |
| --- | ---: | ---: | ---: |
| 13 individual calls | 4,680 | $23.40 | $4.68 |
| Three groups of related questions | 1,080 | $5.40 | $1.08 |
| One separate priority question plus three groups | 1,440 | $7.20 | $1.44 |

The middle row saves $18 at standard rates. In the last row, reserving one separate call for official release notes costs an extra $1.80 per month. The other 12 queries still need three calls. That small difference buys the editor a separate list of release results for every product.

These are illustrative calculations checked with Python, assuming all requests succeed. We didn't run a paid campaign or measure how many useful links each option returns. The figures exclude any separate generation, storage or delivery costs.

## The catch in a five query request

The [Search endpoint reference](https://docs.perplexity.ai/api-reference/search-post) specifies that `max_results` applies to the combined response. If you ask five questions and set it to five, you get at most five results across the group. You can't assume one will cover each question.

Suppose a popular release dominates the results and a smaller change to the export format gets buried. The response can be valid and still leave a gap in your brief. Group questions only when you'd be happy to choose from a shared pool of links.

Before switching the entire job, compare one product on the same day using both approaches. Mark the official release page, status notice and integration guide as present or absent in each result set. Open the pages to confirm the date and substance. If the grouped request misses a required item, give that question its own request or check the known source directly.

## What to send in a first request

Create a key in Perplexity's API Console. Keep it on your server in an environment variable such as `PERPLEXITY_API_KEY`. A browser script distributed to visitors is a poor place for a private key.

Send a POST request to `https://api.perplexity.ai/search` using Bearer authentication and a JSON content type. This example body deliberately combines two related questions.

```json
{
  "query": [
    "VS Code release notes editor navigation",
    "VS Code release notes keyboard shortcuts"
  ],
  "max_results": 5
}
```

Inspect the returned `results` array for titles, URLs and snippets. A successful response with zero matches is billable. Perplexity excludes invalid requests, rate limited requests and upstream failures from Search billing. Keep the response status and result count in separate columns so an empty result doesn't trigger an expensive repeat loop.

For an Agent workflow, track model input, output and tool invocations. A single request can lead to several tool calls. Applying the Search table to that workload would leave out part of the bill. And if you publish an answer, [check the cited pages against its claims](/articles/is-perplexity-good-for-research/) before the email goes out.
