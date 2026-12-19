---
title: "Google Launches Gemini Helium With New API Pricing and Access"
description: "Google has started rolling out Gemini Helium. See who gets access in the Gemini app and Search, how API charges work and what the speed claims measure."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/google-gemini-helium-launch.webp"
featuredImageAlt: "Gemini Helium. Speed and pricing. A close view of server racks in a modern computing facility."
tags: ["Google DeepMind","Gemini Helium","Gemini API","AI pricing"]
keyTakeaways: ["Free Gemini app users can encounter Helium through automatic model selection.","At the announced rates a million output tokens cost five times as much as a million input tokens.","Google measured coding speed and estimated savings at different thinking settings."]
faqs: [{"question":"When did Google announce Gemini Helium?","answer":"Google announced the model on December 18, 2026. The company said the rollout was starting that day across developer tools, business products and consumer services."},{"question":"Can free Gemini users choose Helium directly?","answer":"Google describes automatic selection for free users when a prompt is a suitable match. That gives the system discretion over which requests use Helium and leaves manual selection a separate question."},{"question":"How much does the Gemini Helium API cost?","answer":"The launch lists $1.50 per million input tokens and $7.50 per million output tokens. Estimate both parts and check the billing terms for any additional services you use."},{"question":"Does AI Mode in Search include Helium for everyone?","answer":"Google specifically names Google AI Pro and Ultra subscribers for the Search rollout. Its broader description of access in the Gemini app applies to a different product."},{"question":"How large is the context window?","answer":"DeepMind describes up to one million tokens shared across input and output. A large set of source files can therefore reduce the space available for a generated response."},{"question":"Is Helium twice as fast as Hydrogen?","answer":"Google reports coding turns up to twice as fast at the xhigh setting in internal testing. That result covers a particular comparison. An app with slow external tools may see a much smaller change."}]
---

Google announced Gemini Helium on December 18, 2026, bringing a new model to the Gemini app and developer tools. Free users can get it automatically on suitable prompts. Developers have a new price for running large batches of requests and a choice about how much time the model spends reasoning.

## News Summary

Google is pitching Helium to people who need many small jobs completed quickly. Its [launch announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) lists API rates of $1.50 per million input tokens and $7.50 per million output tokens. The company also named Helium as the default model for its new Gemini agent.

The rollout has a detail worth checking before you go looking for a new button. Google says its app can select Helium automatically for people on the free tier. In AI Mode in Google Search, the rollout covers Google AI Pro and Ultra subscribers.

For software teams, the headline speed and cost figures come from different tests. The size of a potential saving depends on the settings a team chooses, how much text the system generates and how often a person has to send a result back for correction.

## What Happened

The announcement appeared in Google's official feed at 16:00 UTC on Friday, December 18. Google said it was beginning a global rollout through the Gemini API, Google AI Studio, Google Antigravity and the Gemini app, with access through business products as well.

The [Google DeepMind model card](https://deepmind.google/models/model-cards/gemini-helium/) identifies Gemini 4 Hydrogen as the model from which Helium was adapted. It describes support for text, documents, images, audio and video in a shared context window. That makes the release relevant to applications that regularly process files alongside a written request.

One change for developers is the return of a minimal thinking option through the API. Google points to routing as a use case. In a support system, a routing step might simply decide whether a message belongs to the shipping team, the returns team or someone who can handle an uncertain case.

A second use involves dividing a large job among several assistants. Google showed a larger model coordinating smaller tasks handled by Helium. In that arrangement, one model can decide what needs investigation and several others can examine different pieces of the project at once.

## Why It Matters

A small difference in response length can be expensive when the same request runs thousands of times. Consider a catalog team reviewing 10,000 product descriptions. Each request includes an average of 2,000 input tokens. The team wants a category, a short explanation and an indication of whether a person should review the result.

At Google's launch rates, 20 million input tokens cost $30. If the model uses 200 billable output tokens per item, the two million output tokens add $15. The total comes to $45 for the model tokens in that example.

Now leave the source material alone and let the model write a longer note for each product. At 600 output tokens per item, output rises to six million tokens and costs $45. The input still costs $30. The new total is $75.

| Example for 10,000 items | Input charge | Output charge | Combined token charge |
| --- | --- | --- | --- |
| 200 output tokens per item | $30 | $15 | $45 |
| 600 output tokens per item | $30 | $45 | $75 |
| 1,000 output tokens per item | $30 | $75 | $105 |

These are calculations from the published rates, with fixed input and a single successful request per item. Actual usage may include retries, additional model calls and tool charges. The estimates assume the stated quantities cover all billable tokens in each direction.

There is a tradeoff in that table. A longer note could tell a reviewer exactly why a product belongs in a particular category. If that saves hours of manual checking, the extra $30 may be useful. If the next application discards everything except the category, the same money buys text nobody reads.

## Key Details

### How to read the speed claims

In internal live coding tests, Google estimates that Helium cut costs by 20% to 30% compared with Hydrogen at the medium thinking setting. It separately reports coding turns up to twice as fast at xhigh. A team should avoid combining the best figures into a single forecast for a single configuration.

Google also reports that Helium used over 40% fewer output tokens at its default setting while matching Hydrogen's highest intelligence score. That comparison describes the amount of output needed for a particular evaluation. The size of the input bill still matters, as the catalog example shows.

### Where the model scores changed

DeepMind's published table reports 52% for Helium against 44% for Hydrogen on AutomationBench v1.5 under the listed Pass^5 measure. On the long context GraphWalks task, the reported scores are 86.8% and 58.5%. The latter comparison uses a particular graph traversal test involving long inputs.

The results vary by task. The same card reports 64.6% versus 64.1% on Video-MME-v2. Someone choosing a model to process video has a reason to look closely at that smaller difference before extrapolating from the much larger gain on GraphWalks.

### How much fits in a request

DeepMind lists a combined window of up to one million tokens and a default synchronous output ceiling of 128,000 tokens. The card also describes a longer background generation option. The combined window still matters. A request that uses most of it for documents leaves less room for a response.

For a document comparison, start by deciding what the reader needs back. A short list of conflicting dates may fit comfortably alongside lengthy source files. A detailed report on every paragraph can call for splitting the job into sections.

## Who Is Affected

**Gemini app users** may see a change in how everyday requests are handled without selecting a model. Someone using the new Gemini agent has a more specific change to watch because Google has named Helium as its default. Read proposed actions carefully before allowing a task to change an account or submit information.

**Business users** should check the subscription attached to the account they use at work. Google lists Gemini for business and selected Workspace features for eligible business subscriptions. It also describes selected Workspace features for AI Pro and Ultra subscribers. A feature turning up in a personal account tells you little about an employer's rollout.

**Developers** can compare the new model on jobs with a clear pass condition. A team maintaining software might track the share of edits that pass tests without touching unrelated files. A document team might count how often the answer includes the right page reference and handles an absent value honestly.

## What Happens Next

The next practical question is how much of the time a user spends waiting comes from the model. Imagine a job that takes ten seconds, with four seconds spent generating a response and six waiting for a database. Cutting generation time in half brings the total to eight seconds. That is a 20% improvement for the person waiting.

Teams considering a change can collect a sample of previous tasks with known outcomes and run both models under comparable conditions. Include a few requests where the correct answer is to stop and ask for more information. Record total time, billed usage, required corrections and any unexpected actions.

For a clearer cost comparison, divide the entire trial bill by the number of results that pass review. Include spending on failed attempts. If a cheaper first answer creates a second round of work, that measure will show it.

## What We Know and Do Not Know

Google has published launch prices, product access details and a set of evaluation results. DeepMind supplies more detail on the model's origin, supported inputs and limitations, including the possibility of invented information. Both sources come from Google. The coding figures here are company results.

The announcement leaves open which individual free prompts will reach Helium, when a given account will see every feature and how much time a specific application will save. A rollout announcement also gives no guarantee that a particular quota will cover a large production job.

For now, the clearest decision is about the type of work worth trying first. A repeated request with a short answer and a reliable way to check it makes it easier to see whether Helium changes the cost of a finished task.

## Key Takeaways

- Free Gemini app users can encounter Helium through automatic model selection.
- At the announced rates a million output tokens cost five times as much as a million input tokens.
- Google measured coding speed and estimated savings at different thinking settings.

## Related Reading

- [Is the Gemini API Free? How to Check Your Project Limits](/articles/is-gemini-api-free/)
- [How to Get a Gemini API Key: A Safe Step by Step Guide](/articles/how-to-get-gemini-api-key/)

## FAQ

### When did Google announce Gemini Helium?

Google announced the model on December 18, 2026. The company said the rollout was starting that day across developer tools, business products and consumer services.

### Can free Gemini users choose Helium directly?

Google describes automatic selection for free users when a prompt is a suitable match. That gives the system discretion over which requests use Helium and leaves manual selection a separate question.

### How much does the Gemini Helium API cost?

The launch lists $1.50 per million input tokens and $7.50 per million output tokens. Estimate both parts and check the billing terms for any additional services you use.

### Does AI Mode in Search include Helium for everyone?

Google specifically names Google AI Pro and Ultra subscribers for the Search rollout. Its broader description of access in the Gemini app applies to a different product.

### How large is the context window?

DeepMind describes up to one million tokens shared across input and output. A large set of source files can therefore reduce the space available for a generated response.

### Is Helium twice as fast as Hydrogen?

Google reports coding turns up to twice as fast at the xhigh setting in internal testing. That result covers a particular comparison. An app with slow external tools may see a much smaller change.
