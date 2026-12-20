---
title: "OpenCode 2.6.5 Makes Gemini Helium the Google AI Default"
description: "OpenCode 2.6.5 picks Gemini Helium at high effort for new Google AI plan sessions. See which settings still win and how to check your model before a run."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "10 min read"
featuredImage: "/images/opencode-google-ai-helium-default.webp"
featuredImageAlt: "OpenCode 2.6.5. A new Google default. A black mechanical keyboard with a green Enter key."
tags: ["OpenCode","Gemini Helium","Coding agents"]
keyTakeaways: ["New Google AI plan sessions now start with Gemini Helium at high effort unless a configured default applies.","Hydrogen remains available, and a session choice does not rewrite your project settings.","Code Mode can leave less session history while still recording usage against the parent session."]
faqs: [{"question":"Does OpenCode 2.6.5 force everyone to use Gemini Helium?","answer":"No. The change covers the Google AI plan default. OpenCode says it preserves a configured default, and people using other providers should check their own provider settings."},{"question":"Can I still select Hydrogen?","answer":"Yes. The release notes list Hydrogen among the retained models. Open the model picker in your connected session to see which models your account can select."},{"question":"How do I check which model a session uses?","answer":"Open /models in the terminal interface and check the current selection. Look at the provider as well as the model name, especially if you have more than one connection."},{"question":"Does choosing a model change my project file?","answer":"A selection in /models applies to that session. To change a shared project default, review the project configuration with your team and make a separate change there."},{"question":"Will high effort make every task take longer?","answer":"The release gives no universal timing figures. Compare equivalent tasks with the same tools and starting files, and include the time you spend reviewing the results."},{"question":"Do stateless Code Mode calls count toward usage?","answer":"Yes. OpenCode says it records usage for these calls against the parent session even though it no longer creates temporary session history for them."}]
---

OpenCode released version 2.6.5 on December 19, 2026, at 21:22 UTC. Developers starting a new Google AI plan session now get Gemini Helium at high effort by default. OpenCode says it keeps existing configured defaults, a distinction that matters when teammates compare results from the same prompt.

## News Summary

If you open OpenCode after the update and see Helium where you expected Hydrogen, check the model picker before changing your account settings. Hydrogen is still available. The change concerns which model OpenCode selects when you leave the choice to the software.

The [OpenCode release notes](https://github.com/anomalyco/opencode/releases/tag/v2.6.5) also describe the new selection when you sign in to a Google AI plan through the native terminal interface. The release went out at 2:52 a.m. in India on December 20. That explains why a developer starting work on Sunday in India might see a Saturday release date.

There is a second change worth knowing about if you keep track of long coding jobs. Some model calls now leave fewer traces in session history. OpenCode still records their usage.

## What Happened

### A new starting point for Google AI plan users

The maintainers changed the default in the core application and described what the terminal interface selects after sign in. Both changes point to Gemini Helium with the effort setting on high. The core release entry explicitly keeps Hydrogen and the other supported models.

This is a change to the way a coding tool picks a model. Google supplies the model, while OpenCode decides which option to present in the situations covered by this update. Seeing the new name in a fresh session tells you very little about what a different coding tool will do with the same Google account.

The distinction also matters for people who continue an old conversation. The announcement names new sessions and the native sign in flow. It does not say that OpenCode rewrites the model choice for every existing conversation. Check a resumed session separately if you are trying to reproduce a result from last week.

### The immediate clue is in the model picker

The [OpenCode model guide](https://opencode.ai/docs/models/) describes how to choose a model for the current session with `/models`. It recommends picking an entry from the list. Two connections can give you similar looking names, and a name copied from a release announcement may lack the provider information your configuration needs.

A selection there applies to the current session. That makes the picker a useful first check if you want to try an older choice without editing a file other people rely on.

## Why It Matters

Consider a team that uses the same prompt to review a pull request every Friday. One developer opens a new session and accepts the suggested model. Another has a project default. A third resumes the session used to write the change. Their review comments may differ even if all three installed the same version of OpenCode.

Suppose the first review catches an edge case that the other two miss. It would be tempting to credit the update. Yet the resumed conversation might contain an earlier explanation of the design, while the fresh session has only the files and the review prompt. The model, its effort setting and the context could all differ.

For anyone who reviews generated code, the practical consequence is small but specific. Add the selected provider, model and effort to the notes you already keep about the files and tests. If a colleague cannot reproduce a suggestion, you now have three settings you can compare before you start editing the prompt.

The same reasoning applies to time estimates. A team that has allowed five minutes for an automated review should check a representative job before it changes its estimate. The version number alone gives no measure of how quickly that job will finish.

## Key Details

### Which choice applies where?

| Situation | What to check in 2.6.5 |
| --- | --- |
| New Google AI plan session without a configured default | Look for Helium at high effort |
| Native terminal sign in to a Google AI plan | Check the model selected after signing in |
| Project with a configured model | Confirm that the existing choice remains in effect |
| Temporary switch through the model picker | Expect the selection to apply to that session |
| Task with its own model variant | Inspect the task setting as well as the model name |

OpenCode calls named options on a model variants. A variant can represent reasoning effort or a token budget. The model documentation says the root `model` field currently retains the provider and model only. If you see the right model in a configuration file, that alone does not establish which effort setting a task used.

Names also depend on the model catalog. A variant available for one model may be absent for another. OpenCode documents a resolution error for an unknown variant. If a command breaks after you change models, compare the variant it requests with the options the new model actually offers.

### Fewer history entries can still mean the same number of calls

Code Mode lets code call a model through `llm()`. In 2.6.5 those calls are stateless. According to the maintainers, they no longer create temporary session history, and OpenCode continues to record their usage against the parent session.

Imagine a coding task that asks a model to summarize three files separately before it prepares a combined review. If the task makes three of these calls, counting visible conversations is a poor way to estimate how much work happened. Look at the parent session when investigating usage.

The release also changes what happens when a model returns an empty stop response. OpenCode now continues execution in that case. A separate fix sends the first streamed piece of a model response immediately instead of waiting for another event. These changes can affect what you see while a task runs, even if your configured model stays the same.

## Who Is Affected

Developers who rely on the suggested Google AI model have the most obvious reason to look at the update. Teams that set their own model have a different question. They need to know where that choice comes from when two machines disagree.

The [configuration reference](https://opencode.ai/docs/config/) lists global settings, project files and managed settings. Check the project's `opencode.json` or `opencode.jsonc` and its `.opencode` directory alongside your personal configuration. Managed settings take precedence over user and project values. On a managed machine, an apparently ineffective local edit may have a straightforward explanation.

Desktop users also get changes unrelated to the Google connection. The prompt section under Settings and Shortcuts now lets you change the keys for sending a message and entering a new line. Someone who regularly pastes a long bug report can reserve Enter for a line break and use Mod+Enter to send.

A Full width button in rendered Markdown and HTML previews lets a wide table use the file panel. OpenCode says the choice survives a restart. For a reviewer reading generated release notes, that may be the first visible change in this version.

## What Happens Next

### A short comparison before changing a shared default

Start with a small task whose answer you can check. For example, give the agent a date formatting function and ask for tests covering a leap day and a month boundary. Ask it to leave the function unchanged. This gives the reviewer two concrete requirements and a clear limit on which files should change.

1. Record the OpenCode version, starting commit and test command. Save the exact prompt.
2. Open a fresh session and note the provider, model and effort that appear before you send anything.
3. Run the task in a disposable working copy and record which files changed, whether the tests ran and how long review took.
4. Start from the same clean files in another fresh session. Choose the earlier model if your account offers it and repeat the prompt.
5. Inspect what each test asserts. A test that passes while skipping the month boundary has missed part of the request.

This is a suggested comparison. The release announcement supplies no results for this example. A single run can expose a broken command or a missing setting, but it gives weak evidence for a general claim about model quality. Repeat the exercise on a few tasks your team actually does before changing a shared configuration.

## What We Know and Do Not Know

OpenCode documents the new Google AI plan default, the high effort selection, continued access to Hydrogen in its supported lineup and the change in how Code Mode records calls. It also describes the scope of a session selection and the limits of the root model field.

The release does not give a common price, quota impact or completion time for every Google AI plan user. It also leaves open how often the empty response fix will matter in everyday work. A shorter visible history cannot answer those questions.

For a team investigating a change today, the most useful evidence is the model and effort shown in the affected session, the settings that apply to that project and the actual work the agent produced. Gather those details before changing a shared default. That preserves the starting point you need to explain the difference.

## Key Takeaways

- New Google AI plan sessions now start with Gemini Helium at high effort unless a configured default applies.
- Hydrogen remains available, and a session choice does not rewrite your project settings.
- Code Mode can leave less session history while still recording usage against the parent session.

## Related Reading

- [Best OpenCode Alternatives for AI Coding](/opencode-alternatives/)
- [Google Launches Gemini Helium With New API Pricing and Access](/articles/google-gemini-helium-launch/)

## FAQ

### Does OpenCode 2.6.5 force everyone to use Gemini Helium?

No. The change covers the Google AI plan default. OpenCode says it preserves a configured default, and people using other providers should check their own provider settings.

### Can I still select Hydrogen?

Yes. The release notes list Hydrogen among the retained models. Open the model picker in your connected session to see which models your account can select.

### How do I check which model a session uses?

Open /models in the terminal interface and check the current selection. Look at the provider as well as the model name, especially if you have more than one connection.

### Does choosing a model change my project file?

A selection in /models applies to that session. To change a shared project default, review the project configuration with your team and make a separate change there.

### Will high effort make every task take longer?

The release gives no universal timing figures. Compare equivalent tasks with the same tools and starting files, and include the time you spend reviewing the results.

### Do stateless Code Mode calls count toward usage?

Yes. OpenCode says it records usage for these calls against the parent session even though it no longer creates temporary session history for them.
