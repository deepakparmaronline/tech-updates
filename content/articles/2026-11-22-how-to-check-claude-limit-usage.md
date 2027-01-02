---
title: How to Check Claude Usage When Two Reset Times Appear
description: Read Claude’s session and weekly limits together. A worked example shows which clock matters, when to check team limits and why a fresh chat may help.
category: Claude
author: Deepak Parmar
date: '2026-11-22'
readingTime: 4 min read
featuredImage: /images/how-to-check-claude-limit-usage.svg
tags:
- Claude
- Usage limits
- Claude Team
keyTakeaways:
- Open Settings and select Usage on the account and workspace where the warning appeared.
- Read the label beside each reset. A session refill can leave the weekly allowance exhausted.
- A warning about conversation length calls for a different fix from a warning about plan usage.
faqs: []
updated: '2027-01-02'
editorialContribution: A two clock example and a decision table distinguish the first visible reset from the first time all exhausted allowances for a task can return.
editorialFormat: flexible
---

Open **Settings > Usage** in Claude and find **Plan usage limits**. Read the label beside the bar that is full before you write down a time. If your session is exhausted and your weekly allowance is also used up, the first countdown to finish may still leave you waiting.

[Anthropic's usage guide](https://support.claude.com/en/articles/9797557-usage-limit-best-practices) describes these bars for supported paid plans. They show how much you've **used**. A bar at 80% means about one fifth of that allowance remains. It doesn't mean you can send a particular number of messages.

## It's 2:20 pm. Why am I still waiting?

Consider an account with a five hour session and a weekly allowance. Assume no paid usage credits, special resets or other restrictions. The following times are an example in one local time zone.

Your first message in a new session goes out at 9:20 am. By lunchtime both bars show 100% used. The weekly row says it resets today at 5 pm.

| When you check | Session | Weekly allowance | Can you use the included plan? |
| --- | --- | --- | --- |
| 1 pm | Exhausted | Exhausted | No |
| 2:20 pm | Refilled | Exhausted | Still no |
| 5 pm | Available | Refilled | Yes, under these assumptions |

The gap is two hours and 40 minutes. You can work this out without knowing how Claude prices a prompt. List only the exhausted allowances that apply to your next task and take the latest of their reset times.

Now change one detail. Suppose the weekly row at lunch said **90% used**. You would check again at 2:20 pm. Waiting for 5 pm would throw away time you might have used. Whether the remaining weekly share can cover an entire report is a separate question.

According to [Anthropic's explanation of usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), the session starts with the first message and the weekly reset follows an assigned schedule. Use the date shown on your account. Your payment date won't tell you when that weekly bar clears.

## When the numbers don't explain the warning

**A single model is unavailable.** Look for a separate model allowance. Some accounts have a weekly Fable limit alongside the one covering all models. Check whether another available model suits the task. Switching models cannot refill an exhausted allowance that applies to all of them.

**Your personal bars still show room.** Confirm you are viewing the same workspace where the error appeared. Some Team plans have shared daily and weekly limits. Ask the administrator whether a shared limit was reached before spending time troubleshooting your browser.

**There is no session row.** Anthropic specifically exempts verified Ultra accounts from the five hour limit. Don't assume every account should match a screenshot of a Pro plan. Where the full dashboard isn't available, use the exact message in your app and any time it gives you.

**Only one long chat is stuck.** Read the wording again. If it mentions conversation length, save the decisions, unresolved question and relevant excerpt, then start a shorter conversation with those details. This can help with a full context window. It won't refill the account. Activity in Claude Code can also draw on the same plan as your chats.

## Before spending a reset

If you see a reset offer, check what it restores. [Anthropic's reset rules](https://support.claude.com/en/articles/17007452-what-is-a-limit-reset) distinguish a five hour reset from a weekly one. A five hour reset at 1 pm in our example would leave the weekly block in place. A personal reset also won't clear a shared team limit. Using a reset is irreversible.

Check the usage credits section separately if Claude continues responding after a bar fills. Work may be continuing on credits. Before starting a long job, confirm the spending arrangement you intend to use.

For a recurring problem, record the warning verbatim, the affected model, the workspace and both reset times with the time zone. Leave conversation text out of any support request unless necessary. If your real question is how much material a long task can handle, the [Claude Pro token guide](/articles/how-many-tokens-in-claude-pro/) explains why an account meter can't answer it. The timeline here illustrates the documented rules. We didn't exhaust a subscriber's account to produce it.
