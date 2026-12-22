---
title: "Claude Code 2.1.354 Moves Opus and Sonnet Defaults to 5.6"
description: "Claude Code moves many saved model choices to 5.6. See how the update affects pinned IDs, effort settings, Enterprise access and fast mode by provider."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-22"
readingTime: "9 min read"
featuredImage: "/images/claude-code-opus-sonnet-56-defaults.webp"
featuredImageAlt: "Claude Code 2.1.354. New Opus and Sonnet defaults. The edge of an open laptop with blurred code near a terracotta coffee mug."
tags: ["Claude Code","Claude Opus 5.6","Claude Sonnet 5.6","Anthropic"]
keyTakeaways: ["Claude Code 2.1.354 makes 5.6 the usual destination for Opus and Sonnet selections on most supported plans and providers.","Saved account picks and explicit model identifiers in settings follow different migration rules.","Enterprise controls, fast mode and data retention requirements can change which version a session actually runs."]
faqs: [{"question":"When did Anthropic release Claude Code 2.1.354?","answer":"The official GitHub release was published on December 21, 2026 at 19:35 UTC. That was December 22 at 1:05 a.m. in India."},{"question":"Did every Claude Code session switch to 5.6?","answer":"No. The release describes most plans and providers and lists exceptions. The account default, a pinned model, fast mode and organization controls can produce different results."},{"question":"How do I see the model in a running session?","answer":"Use /status inside Claude Code. Record the displayed model with the provider and session settings before comparing its work with an earlier result."},{"question":"What happened to my previous effort setting?","answer":"Anthropic says a level saved for the 5.5 models does not carry forward to their 5.6 replacements. Check /effort and choose the intended level again where supported."},{"question":"Can I still select Opus 5.5?","answer":"Anthropic lists /model claude-opus-5-5 as a way back where the older model is available and permitted. Confirm availability on the provider and plan you use."},{"question":"Does the API price change my monthly subscription?","answer":"The listed rates describe token usage. They do not by themselves establish a change to a subscription invoice. Check the billing route for the session before estimating costs."}]
---

Anthropic released Claude Code 2.1.354 on December 21, changing the models many developers get when they select Opus or Sonnet. Teams returning to a saved choice may now run version 5.6 with a different effort setting, even if they left their project files untouched.

## News Summary

Claude Opus 5.6 and Claude Sonnet 5.6 are now the default versions of their respective families on most plans and providers in Claude Code. The [official release record](https://github.com/anthropics/claude-code/releases/tag/v2.1.354) puts publication at 19:35 UTC on December 21, or 1:05 a.m. IST on December 22.

There is an important exception for developers who deliberately fixed a version in settings. Anthropic says those model identifiers stay in place. A selection saved to an account can move forward while an explicit version in a configuration file stays put.

The practical consequence is that two developers running the same Claude Code release can open the same project and get different models. The first thing to compare is the model each session actually reports.

## What Happened

[Anthropic announced the two models](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6) on December 21 across Claude, Claude Platform and Claude Code. The coding client release explains how the launch reaches existing users, including which saved preferences migrate and which need to be set again.

The new model identifiers are `claude-opus-5-6` and `claude-sonnet-5-6`. The release lists a context window of one million tokens for each. That describes the models' capacity. The effective working space in a session can also depend on its configuration and when the client compacts earlier material.

For an eligible user who previously picked Opus 5.5 or Sonnet 5.5 through the account, the corresponding choice moves to 5.6. Enterprise users have a further approval step. An administrator must first make the new models available.

Anthropic also changed where the new versions start on reasoning effort. Both begin at medium. A level saved for the previous generation and a saved automatic compaction window do not transfer to the new models.

## Why It Matters

A team investigating a change in code review results now has several variables to separate. The client version can change, the model behind an alias can change and the amount of effort can change. The repository commit could be identical in both runs.

Suppose a developer ran a review last week using Sonnet 5.5 with a deliberately chosen effort level. This week the developer reopens Claude Code and repeats the request. The account choice may now resolve to Sonnet 5.6 at medium effort. A shorter response by itself cannot show whether the new model overlooked an issue or simply received different instructions about effort.

A colleague running an automated check with a specific 5.5 identifier in settings may see no such change. The difference can look like a deployment error until the team compares the actual model names.

This makes the distinction between a family name and a version especially useful. [Claude Code's configuration reference](https://code.claude.com/docs/en/model-config) explains that aliases can change over time. A full model name lets a team ask for a specific version where the provider continues to offer it.

## Key Details

### Which selections move

| Previous setup | Expected behavior under the release notes |
| --- | --- |
| Eligible account choice saved as Opus 5.5 | Moves to Opus 5.6 |
| Eligible account choice saved as Sonnet 5.5 | Moves to Sonnet 5.6 |
| Explicit model ID in settings | Existing identifier stays |
| Enterprise with new models disabled | Administrator action required |
| New fast mode session where 5.6 fast mode is unavailable | Can remain on Opus 5.5 |

The Enterprise distinction goes further than a simple enable switch. Anthropic says the new models begin disabled. After an administrator enables them, the Opus and Sonnet aliases and saved 5.5 choices can use 5.6. The general Enterprise default remains on Opus 5.5 for now.

### Provider differences

The release adds Opus 5.6 fast mode on Google's Vertex offering and Anthropic managed Claude Models on Google Cloud. It also says the new Opus and Sonnet versions were unavailable on Amazon Bedrock's Mantle endpoint at release.

That statement is specific to Mantle. It would be inaccurate to extend it to every route through Amazon. Teams should identify the endpoint as well as the provider when comparing results.

For new terminal and VS Code sessions with fast mode enabled, Claude Code can stay on Opus 5.5 where the newer version cannot run fast. Anthropic points users who want 5.6 toward the model menu.

### What the published token rates mean

The release lists Opus 5.6 at $4 per million input tokens and $20 per million output tokens. The corresponding Sonnet figures are $2 and $10.

For a simple illustration, consider 100,000 ordinary input tokens and 10,000 output tokens. At the listed rates that works out to $0.40 for input and $0.20 for output on Opus. The same quantities on Sonnet come to $0.20 and $0.10.

Those figures exclude caching, special modes and other billing adjustments. They also assume the same number of tokens. A model that takes more turns to solve the problem could change the total cost of the task.

## Who Is Affected

Developers who rely on saved choices have the most immediate reason to inspect their next session. Anyone maintaining evaluation results should record the model version and effort alongside the client version. A log that says only “Opus” will be difficult to interpret across this transition.

Administrators have an additional decision around data handling. The release mentions a retention requirement for the new default Opus route unless an organization is confirmed for zero data retention with that model. Teams with strict requirements should check their approved configuration before using real project material.

Developers who maintain scripts with explicit identifiers face a different question. They should confirm that the older version remains available and decide when to evaluate its replacement. Updating the client alone does not demonstrate that these scripts have migrated.

Keep a short sample of the original output alongside the test results. If one review identifies an extra defect, have a maintainer confirm it against the code. Counting comments alone rewards a model for producing more text, even when the extra observations add work for the reviewer.

## What Happens Next

The release gives users several ways to inspect the change. Run `/status` to see the active model. Open `/model` to inspect available choices. Check `/effort` and `/autocompact` if the previous settings were important to your project.

For a small comparison, choose a resolved issue with an existing test. Give each permitted model the same starting files and ask for a patch under the same constraints. Record whether the test passes, whether unrelated files changed and how much review time the patch needs.

A second example should cover a task the first one misses. A small bug fix can reveal correctness, while a review of a longer change can reveal whether the assistant follows references across files. Keep fast mode and effort consistent if you want to isolate the model change.

If an organization decides to delay the move, the release identifies `ANTHROPIC_DEFAULT_OPUS_MODEL` as a control for the default Opus model. Any change should follow existing provider and organization policy.

## What We Know and Do Not Know

The two releases establish the availability announcement, client migration behavior, listed rates and several exceptions. Anthropic describes the new versions as more capable for everyday work. That is the company's assessment.

The announcements cannot establish whether a particular team will spend less time reviewing code or whether a long session will finish at a lower cost. Those outcomes depend on the task, the selected configuration and the amount of output produced.

For now, the most useful piece of evidence in a bug report is the active model shown in the affected session. A screenshot of the installed client version answers only part of the question.

## Key Takeaways

- Claude Code 2.1.354 makes 5.6 the usual destination for Opus and Sonnet selections on most supported plans and providers.
- Saved account picks and explicit model identifiers in settings follow different migration rules.
- Enterprise controls, fast mode and data retention requirements can change which version a session actually runs.

## Related Reading

- [How to Change the Model in Claude Code](/articles/how-to-change-model-in-claude-code/)
- [How to Update Claude Code and Check Your Installed Version](/articles/how-to-update-claude-code/)

## FAQ

### When did Anthropic release Claude Code 2.1.354?

The official GitHub release was published on December 21, 2026 at 19:35 UTC. That was December 22 at 1:05 a.m. in India.

### Did every Claude Code session switch to 5.6?

No. The release describes most plans and providers and lists exceptions. The account default, a pinned model, fast mode and organization controls can produce different results.

### How do I see the model in a running session?

Use /status inside Claude Code. Record the displayed model with the provider and session settings before comparing its work with an earlier result.

### What happened to my previous effort setting?

Anthropic says a level saved for the 5.5 models does not carry forward to their 5.6 replacements. Check /effort and choose the intended level again where supported.

### Can I still select Opus 5.5?

Anthropic lists /model claude-opus-5-5 as a way back where the older model is available and permitted. Confirm availability on the provider and plan you use.

### Does the API price change my monthly subscription?

The listed rates describe token usage. They do not by themselves establish a change to a subscription invoice. Check the billing route for the session before estimating costs.
