---
title: "Google Launches Gemini Decision 2 for Fast AI Classification"
description: "Gemini Decision 2 scores up to 1,000 questions on shared text, video, audio, images or PDFs. See how input pricing works and what the preview leaves out."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-16"
readingTime: "8 min read"
featuredImage: "/images/gemini-decision-2-launch.webp"
featuredImageAlt: "Gemini Decision 2. Fast visual decisions. Two different colored parcels on a small conveyor belt."
tags: ["Gemini Decision 2","Decisions API","Classification"]
keyTakeaways: ["Google announced Gemini Decision 2 at $0.10 per million input tokens, including the questions.","One request can ask up to 1,000 questions about the same material within the input limit.","A probability can inform a routing choice, but the application still controls the action."]
faqs: [{"question":"Can Gemini Decision 2 write a reply to a customer?","answer":"It returns scores for questions you supply. Your application can use those scores to select a saved reply or send the message to a model that writes text."},{"question":"What model name should developers use?","answer":"Google lists gemini-decision-2 for the Decisions API. Check that your client supports that interface before changing an existing integration."},{"question":"Do the questions count toward the price?","answer":"Yes. Count both the shared material and the text used to ask questions and describe the available choices. The model generates no billable output tokens."},{"question":"Can a single request include several types of questions?","answer":"Yes. Google's video example combines a yes or no check, a choice among categories and a rating against a set of descriptions."},{"question":"Does a high probability mean the result is correct?","answer":"An individual prediction can still be wrong. Compare scores against known outcomes for each category, especially for cases that rarely occur."},{"question":"Is Gemini Decision 2 generally available on Google Cloud?","answer":"The Cloud model page lists it in preview. Check the current support and data handling terms for your project before sending real customer material."}]
---

Google launched Gemini Decision 2 on December 15 for developers who need to classify material or score it against fixed criteria. The model takes a shared input, such as a video or a PDF, and returns probabilities for up to 1,000 questions in one request.

## News Summary

Google kept the announced price at $0.10 per million input tokens. The questions count toward that bill alongside the material under review. There is no charge for generated output because the model produces scores directly.

The release is available through the Gemini Decisions API in Google AI Studio and in public preview for Gemini for business. Google says the new version is faster than Decision 1 and improves how it handles visual material and long documents. The practical question for developers is which parts of a job they can express as a choice with a known set of answers.

## What Happened

In the [Gemini Decision 2 announcement](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/), Google demonstrated three checks on a single video. One asked whether an object or event appeared, another identified the type of video and a third rated the intensity of the action. Each question had a different answer format. All three used the same footage.

A developer could use the same approach with a product return. Imagine a shop receives a photograph of a parcel. The shop wants to know whether the package is in view, whether it is a box or a mailer and how much damage is visible. Each answer helps a staff member decide what to look at next.

These are three separate judgments. An image can show a cardboard box clearly while revealing almost nothing about the condition of its contents. A good question keeps that distinction intact. Asking whether a corner is crushed gives the model a visible detail to evaluate. Asking whether the product inside works would require evidence the photo cannot supply.

Google also describes using the Decisions API in YouTube recommendations and in choosing shopping offers. These examples show where the company uses scores inside larger systems. They do not establish how accurately the model will handle the parcel photographs from a particular shop.

## Why It Matters

Many applications already know what should happen after a request arrives. A support desk has a short list of teams. A search page has a list of possible results. A video library has an existing set of labels. In each case, the missing piece is often a choice among those options.

A general text model might express that choice in several ways. A developer then has to decide how to handle an unexpected label, a long qualification or a response that lists two competing answers. With the Decisions API, the developer defines the answers ahead of time and can use the relative scores directly.

That puts more responsibility on the people writing the choices. Suppose the shop offers only two package labels, box and mailer. A customer sends an image of a receipt. Even a perfectly functioning comparison between the two labels would be of little use. The team needs an initial check for a visible parcel or a separate choice for an image that cannot be classified.

For a support manager, the useful measure is how often a case reaches someone who can resolve it on the first attempt. A quick prediction followed by two transfers could easily make the customer wait longer.

## Key Details

The [Google Cloud model reference](https://docs.cloud.google.com/gemini/platform/models/gemini/decision) lists the model ID as `gemini-decision-2` and the input limit as 262,144 tokens. Shared content and questions must fit together. The ceiling of 1,000 questions is a separate limit. A large document or a long set of rating instructions can use the available space before a request reaches that count.

| Question type | Example for a returns desk | What to define first |
| --- | --- | --- |
| Yes or no, called noul | Is a package visible in the photo? | Whether a partial view counts |
| Multiple choice, called choice | Which type of packaging appears? | Box, mailer, other or unclear |
| Rating, called score | How severe is the visible damage? | Observable signs that distinguish each level |

For the last question, a team might define the lowest level as no visible marks, the middle level as a dent with the package still sealed and the highest as a tear that exposes the contents. A blurry photograph should go to a separate review step. Placing it at the lowest level would turn missing evidence into a claim about condition.

The cost of repeating common material is also worth calculating. Take a hypothetical input of 8,000 tokens and 20 questions of 100 tokens each. Together they use 10,000 tokens. At the announced rate that comes to $0.001 for the request, or $1 for 1,000 such requests.

Sending the same 8,000 tokens separately with each question would bring the total to 162,000 input tokens for the same set of checks. At that rate, 1,000 sets would cost $16.20. This example assumes every separate call sends the full input again. It excludes storage, retries and any later model that writes an answer.

## Who Is Affected

Developers using a standard Gemini text endpoint need to check their integration. Google lists the Decisions API as the supported interface for this model. Changing the model name inside an existing GenerateContent request will leave the application using an unsupported interface.

Teams building agents can use a score to pick a likely next step. The Cloud reference lists function calling and computer use as unsupported for the model itself. If a request belongs with the shipping team, the support application still needs to perform the handoff and confirm that the ticket reached its destination.

For organizations handling sensitive records, a separate point could decide whether a trial can proceed. Google says the preview includes no data residency commitment on the US or EU endpoints, including priority traffic. A team with location requirements should review that condition before choosing test material. Synthetic examples can help establish whether the questions work in the first place.

## What Happens Next

Start with a small set of cases whose outcomes are already known. Include clear photographs, empty frames, multiple parcels, damaged labels and items wrapped in unfamiliar packaging. Have two people label the difficult examples independently. If they disagree about the difference between a dent and a tear, clarify the descriptions before measuring the model.

Run the new version alongside the current process without letting it change where cases go. For each proposed destination, count correct assignments, incorrect assignments and items set aside for review. Keep the categories separate. A queue full of easy box photographs can hide poor performance on a smaller group of unusual returns.

Then compare the time from upload to a usable decision. Google reports API latency of 120 to 170 milliseconds and a score of 79 on the Artificial Analysis Decision Index, tied for the top position at announcement. A customer's upload, an application waiting for capacity and the final database update can all add time. Measure the slowest portion of real requests as well as the typical one.

## What We Know and Do Not Know

The documentation establishes the request limits, output types and preview status. Google's launch examples also show how a developer can combine questions over a shared source. They leave open what an acceptable error rate looks like for any one business.

Consider two mistakes in the parcel example. Asking for another photo when the first was clear wastes a customer's time. Marking a torn package as intact could remove the case from a review queue entirely. Those mistakes have different consequences. They deserve different checks before the team lets a score change the status of a return.

The strongest reason to try this release is a recurring question with clear evidence, familiar choices and an outcome the team can measure. Where the job calls for an explanation of an unusual situation, keep someone or something in the process that can provide one.

## Key Takeaways

- Google announced Gemini Decision 2 at $0.10 per million input tokens, including the questions.
- One request can ask up to 1,000 questions about the same material within the input limit.
- A probability can inform a routing choice, but the application still controls the action.

## Related Reading

- [How to Integrate Gemini in a Website: A Secure Guide](/articles/how-to-integrate-gemini-in-a-website/)
- [What Does AI Agent Deployment Cost per Completed Task?](/articles/ai-agent-deployment-cost/)

## FAQ

### Can Gemini Decision 2 write a reply to a customer?

It returns scores for questions you supply. Your application can use those scores to select a saved reply or send the message to a model that writes text.

### What model name should developers use?

Google lists gemini-decision-2 for the Decisions API. Check that your client supports that interface before changing an existing integration.

### Do the questions count toward the price?

Yes. Count both the shared material and the text used to ask questions and describe the available choices. The model generates no billable output tokens.

### Can a single request include several types of questions?

Yes. Google's video example combines a yes or no check, a choice among categories and a rating against a set of descriptions.

### Does a high probability mean the result is correct?

An individual prediction can still be wrong. Compare scores against known outcomes for each category, especially for cases that rarely occur.

### Is Gemini Decision 2 generally available on Google Cloud?

The Cloud model page lists it in preview. Check the current support and data handling terms for your project before sending real customer material.
