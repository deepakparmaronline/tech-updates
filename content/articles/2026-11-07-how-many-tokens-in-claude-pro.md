---
title: How Many Tokens Does Claude Pro Give You per Chat?
description: Compare Claude Pro context sizes with five hour and weekly limits. Work through a document example and see why a new chat may help even before a reset.
category: Claude
author: Deepak Parmar
date: 2026-11-07
readingTime: 4 min read
featuredImage: /images/how-many-tokens-in-claude-pro.svg
tags:
- Claude Pro
- Context window
- Token limits
keyTakeaways:
- Anthropic lists context sizes by model and by where you use it.
- A combined chat and Cowork account can have a smaller window for the same Sonnet model.
- The next session reset may leave a weekly restriction in place.
faqs: []
editorialFormat: flexible
editorialContribution: A worked 515,000 token document budget shows when to split the source, start a new conversation or wait, including the combined Cowork exception.
updated: '2026-12-26'
---

Claude Pro does not give every subscriber a fixed monthly balance of tokens. For a **single chat**, Anthropic lists context windows of 200,000, 500,000 or one million tokens, depending on the model and account setup. You cannot devote that entire space to a document because Claude also needs room to respond.

If you have seen both 500,000 and one million quoted for the same Sonnet model, check one detail before assuming either number is out of date. Do chat and Cowork share a combined experience in your account?

## One model name, two possible answers

[Anthropic's paid context table](https://support.claude.com/en/articles/8606394-how-large-is-the-context-window-on-paid-claude-plans) has different sections for chat, Claude Code and Cowork. In the chat section, a note beneath the table changes the answer for two models. Here is how to read it as of December 26, 2026.

| Where you are working | Model example | Listed context |
| --- | --- | ---: |
| Chat with the standard table entry | Sonnet 5.6 or 5.5 | 1,000,000 |
| Regular chat in an account combining chat and Cowork | Sonnet 5.6 or 5.5 | 500,000 |
| Chat | Opus 4.8 | 500,000 |
| Chat | Opus 5.6 | 1,000,000 |

The guide gives a 200,000 token default for paid chat models outside its listed exceptions. Use the row for a model you can actually select. A model appearing in a table covering several paid plans does not establish that your Pro account offers it.

If you work in a terminal, scroll to the Claude Code section. For example, Anthropic lists a one million token option for Opus 4.6 in Claude Code with a specific model selection and a usage credit condition on Pro. Do not carry that value across to a regular chat.

## Will a 460,000 token source fit?

Imagine a research project with a large source collection. You have estimates for the material and you want to keep the discussion so far. Start with a simple budget.

| Material | Illustrative tokens |
| --- | ---: |
| Source collection | 460,000 |
| Earlier discussion and instructions | 35,000 |
| Space you want to leave for the answer | 20,000 |
| Total planned space | 515,000 |

A 500,000 token window falls short by 15,000 in this example. Waiting five hours would leave that calculation unchanged.

Replace the 35,000 tokens of conversation with a 2,000 token brief and the planned total falls to 482,000. That leaves 18,000 tokens of headroom before any other overhead. A fresh chat could help here. Keep the essential definitions and page references in the brief so that a shorter conversation does not quietly change the task.

Now increase the source alone to 510,000 tokens. Even a blank conversation cannot fit the whole source into 500,000 at once. Split it at meaningful boundaries, such as chapters or reporting periods. Ask for a source reference beside each finding, then bring the small tables of findings together for comparison.

These figures illustrate context planning. They do not predict file upload acceptance, the maximum length of an individual answer or how many requests you can send. The 20,000 figure is a planning choice. It is not a published reservation by Anthropic.

## What a reset actually restores

[Anthropic's Pro guide](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan) describes a five hour usage period and a weekly limit across models. Your account has an assigned weekly reset time. The shorter period starts with the first message of a new session.

Suppose the first message starts a session at 09:10 on Tuesday. The five hour reset is 14:10. Your account shows a weekly reset at 17:00 Wednesday. If you exhaust both allowances on Tuesday morning, the 14:10 reset addresses only the first one. Starting another chat does not bring Wednesday forward.

Open Settings and select Usage. Compare the times beside the affected limits. This [guide to reading Claude's usage screen](/articles/how-to-check-claude-limit-usage/) can help you identify which one applies. Activity in Claude Code on the same subscription can also help explain why the balance changed while your browser chat was idle.

## Why a long chat can keep going but lose detail

With code execution enabled, Claude can summarize earlier messages as a conversation approaches its context limit. [Anthropic explains that automatic process](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work) separately from its rules for account usage. A long scrollable history is therefore a poor measure of how much original text is active at once.

For a close reading task, keep a small reference sheet outside the chat. Record the exact wording of disputed clauses and where to find them. Before accepting the final comparison, ask Claude to identify the passage behind each difference. If a reference is missing, bring that passage back into the discussion. A larger plan allowance alone will not correct an omitted qualification.
