---
title: "What Model Does GitHub Copilot Use? How to Check in Chat"
description: "Find the model selected for GitHub Copilot Chat, see what Auto means and learn why changing a chat setting may leave your inline code suggestions unchanged."
category: "GitHub Copilot"
author: "Tech Updates"
date: "2026-12-18"
readingTime: "9 min read"
featuredImage: "/images/what-model-does-github-copilot-use.webp"
featuredImageAlt: "Copilot Models. Auto or manual. A silver selector knob on an audio console."
tags: ["GitHub Copilot","AI models","VS Code"]
keyTakeaways: ["Copilot offers multiple models and the list varies by account and client.","Auto lets Copilot route a request while a named selection gives you more control.","Check inline code suggestions separately from the chat model."]
faqs: [{"question":"Does GitHub Copilot always use an OpenAI model?","answer":"No. GitHub lists models from multiple providers, including OpenAI and Anthropic. The set available to you depends on the product surface, your plan and applicable controls."},{"question":"Where is the model name in VS Code?","answer":"Open the Copilot Chat view and look near the bottom for the current model menu. Read the selected value before sending your next prompt."},{"question":"Is Auto a specific language model?","answer":"Auto is a selection option. It lets Copilot route work among eligible models. It cannot serve as the name of a specific underlying model in a test report."},{"question":"Can I switch models halfway through a chat?","answer":"Yes, when switching is available. The new choice applies to subsequent questions. For a fair comparison, start a separate conversation so earlier answers do not influence the next attempt."},{"question":"Why is a model missing on my work account?","answer":"Compare the client, plan and organization settings. Copilot Business administrators can control whether members are allowed to change the model they use in chat."},{"question":"Will switching chat models change autocomplete?","answer":"GitHub documents a separate selection for inline suggestions. Changing the chat menu alone leaves that setting alone, so check the feature you actually want to evaluate."}]
---

## Short Answer

GitHub Copilot uses several AI models. In Copilot Chat, look for the model menu near the message box. A name there identifies your selection for the next prompt. If it says Auto, Copilot can choose a model for the task. A suggestion that appears as you type code can use a separate model.

GitHub's [model comparison](https://docs.github.com/en/copilot/reference/ai-models/model-comparison) includes options such as GPT-5.3-Codex and Claude Fable 5.2. The list in your editor may be shorter. Check that list before following a tutorial built around a particular model.

## What the Question Really Means

A developer might ask which model Copilot uses after seeing two different answers to the same bug. Another might need to document a tool choice for a code review. Those questions need different evidence.

For a new request you can inspect the selected option before sending it. For a response from yesterday you need information tied to that response. Today's menu may show a different choice. If your client provides no record of the model behind an automatic response, record what you can establish and leave the exact model unknown.

First identify which part of Copilot produced the result. A conversation in an editor, a chat on GitHub.com and an inline completion can all appear during a single task. Each can have different controls. Calling all three “the AI” makes a problem difficult to reproduce.

## How It Works

GitHub's [instructions for changing the chat model](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model) explain that access depends on your plan and where you use Copilot. The instructions also separate the chat model from the one used for inline suggestions. You can change one without changing the other.

Think of the menu as a choice about the next question. Select a named model when you want to compare two options or follow a team convention. Choose Auto when you are comfortable letting the service make the selection.

[GitHub's explanation of automatic selection](https://docs.github.com/en/copilot/concepts/models/auto-model-selection) describes how task optimization on GitHub.com considers the complexity of a prompt and the health and availability of models. A short request to explain an import and a long investigation across a project can take different routes. Details of the routing system vary across clients.

Some interfaces show Copilot Fusion where you expected Auto. GitHub calls this out in its documentation. Record the actual label you see. If a teammate has a different control, check the interface and account before assuming either installation is broken.

## Practical Steps

### Find the current selection

1. Open the editor and confirm which GitHub identity has signed in to Copilot.
2. Open Copilot Chat. In VS Code, look at the model menu along the bottom of the chat view.
3. Read the current selection. Open the menu to see the other choices available for this account.
4. Select the model you want if your account allows it. Check the label again before sending a question.
5. Record the editor version, selected option and whether you attached any files. Include the date if you need someone else to reproduce the result.

If you are using the GitHub website, check the picker in that conversation too. A change made in an editor gives you little evidence about the current web selection.

### Compare two choices with a small problem

Use a task where you can tell a helpful answer from a plausible one. Consider this JavaScript function for finding a product by its position in a list.

```js
function labelAt(labels, index) {
  return labels[index] || "Missing"
}
```

Send the same request to each candidate in a fresh conversation.

> An empty string is a valid label. Only an absent value or null should produce "Missing". Suggest the smallest change and give three examples that would catch a regression. Keep the function signature.

A useful answer might replace the logical OR with the nullish coalescing operator, giving `return labels[index] ?? "Missing"`. Check an empty string, an index outside the array and a stored null. Add a normal label as a control.

| Input | Expected answer |
| --- | --- |
| First item in [""] | Empty string |
| Second item in ["Blue"] | Missing |
| First item in [null] | Missing |
| First item in ["Blue"] | Blue |

A long answer that changes the return type or edits unrelated code has missed part of the request. Give credit for preserving the intended behavior and for tests that actually distinguish the two implementations.

### Try a task from your own work

After the small example, use a permitted sample that resembles your project. Ask for a change across a function and its tests. Give both models the same files, requirements and time to respond. Record how much work remained before the patch was usable.

A choice that works well for quick explanations might need more review on a larger change. Keep separate notes for those tasks. Check credit consumption too, since GitHub says model costs can differ with token pricing.

### Keep a short record for a code review

Suppose your team asks which model suggested the change to labelAt. A useful answer gives someone else enough information to inspect the result. Record the model label, where you ran the request, which files you supplied and which tests you ran yourself.

For the example above, a review note might read as follows.

> I used Copilot Chat in VS Code with Auto selected. The conversation included the labelAt function and its existing tests. I accepted the change to the fallback operator and added an empty string case. I checked the missing index and null cases separately. The interface did not identify an individual model for this response.

That last sentence belongs only in a report where the interface actually left the model unidentified. When a specific model is recorded, include the exact name and version shown. Keep the original response if your team allows that and the conversation contains no restricted information.

If you need to revisit the choice a month later, run the same tests against the same starting revision. The current project may have changed since the suggestion. A new caller might pass a numeric label or a boolean value where the original function only encountered strings. Decide whether preserving those values is still correct.

These notes give a reviewer a way to challenge the implementation on its merits, even when they have a different model list or cannot reproduce the wording of the original suggestion.

## Common Problems

If two people see different menus, check the product surface first. One person might be using the website and the other an editor. Then compare account type and organization policy. On a Business subscription, the organization must allow switching.

If a result changes after a switch, check the conversation history. A second response can build on a diagnosis made earlier. A new thread with the same starting files makes it easier to see what the model contributed.

If autocomplete appears unchanged, you may have tested the wrong feature. Open the settings for inline suggestions supported by your editor. Repeat the exercise at the same cursor position with the same surrounding code.

## What Does Not Work

Asking a model to name itself is weak evidence for an audit. It can generate a convincing name without access to the routing details of the request. Use the interface or available request records.

Response time is another unreliable clue. A short prompt, a temporary service delay and a change in context can each affect speed. A quick reply does not identify a particular model.

Finally, a list of supported models is a catalog. It cannot establish which model handled an individual request last week.

## Safety and Limitations

Follow your team's rules for sharing code, especially when comparing providers. Use fictional data and remove secrets from examples. A model being available in a menu does not settle whether a particular file is appropriate to share.

Review the proposed diff and run tests in your usual environment. A passing example for an empty string says little about an unrelated change to file handling or data storage. Keep the review tied to the behavior you asked to change and record any uncertainty about how the response was produced.

## Key Takeaways

- Copilot offers multiple models and the list varies by account and client.
- Auto lets Copilot route a request while a named selection gives you more control.
- Check inline code suggestions separately from the chat model.

## Related Reading

- [What Is GitHub Copilot? A First Guide With a Code Example](/articles/what-is-github-copilot/)
- [Is GitHub Copilot Down? Check Status, Chat and Your Editor](/articles/is-github-copilot-down/)

## FAQ

### Does GitHub Copilot always use an OpenAI model?

No. GitHub lists models from multiple providers, including OpenAI and Anthropic. The set available to you depends on the product surface, your plan and applicable controls.

### Where is the model name in VS Code?

Open the Copilot Chat view and look near the bottom for the current model menu. Read the selected value before sending your next prompt.

### Is Auto a specific language model?

Auto is a selection option. It lets Copilot route work among eligible models. It cannot serve as the name of a specific underlying model in a test report.

### Can I switch models halfway through a chat?

Yes, when switching is available. The new choice applies to subsequent questions. For a fair comparison, start a separate conversation so earlier answers do not influence the next attempt.

### Why is a model missing on my work account?

Compare the client, plan and organization settings. Copilot Business administrators can control whether members are allowed to change the model they use in chat.

### Will switching chat models change autocomplete?

GitHub documents a separate selection for inline suggestions. Changing the chat menu alone leaves that setting alone, so check the feature you actually want to evaluate.
