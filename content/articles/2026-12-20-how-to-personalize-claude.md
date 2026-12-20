---
title: "How to Personalize Claude for Different Writing Tasks"
description: "Set Claude instructions for all chats, keep client rules inside projects and use a simple writing test to find out which preferences need changing."
category: "Claude"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/how-to-personalize-claude.webp"
featuredImageAlt: "Personalize Claude. Instructions and style. A blue fountain pen on a lined notebook."
tags: ["Claude","Project instructions","Writing style","Claude Skills"]
keyTakeaways: ["Save only preferences that make sense across unrelated conversations in your account settings.","Keep the audience, terminology and reference files for one client in a project.","Test a routine request and an exception before adding more instructions."]
faqs: [{"question":"Where do I find personal instructions in Claude?","answer":"Select your initials, open Settings and look under Your Claude for Instructions. In the older layout, check Account for Instructions for Claude. Use this area for preferences that apply broadly."},{"question":"Can I personalize Claude on Free?","answer":"Anthropic lists projects for free accounts with a maximum of five projects. You can use a project to separate instructions for one activity from your general conversation preferences."},{"question":"Can Claude follow my writing style?","answer":"Give it a short example you have permission to share and explain what to copy about the writing. Point out the opening, sentence length or level of detail you want it to reproduce."},{"question":"Does a project automatically include every past conversation?","answer":"Put information needed across the project into its knowledge area. Anthropic advises placing shared context there rather than assuming that the contents of another chat will be available."},{"question":"Why do I see an old Cowork rule in a new chat?","answer":"Anthropic says global Cowork instructions become part of Instructions for Claude in the new experience. Review the account setting for language that belongs inside a single project."},{"question":"Can I change the font without changing how Claude writes?","answer":"Yes. Appearance settings control the interface and response fonts. Use instructions to change the wording or structure of answers. You can adjust each separately."}]
---

## Short Answer

To personalize Claude, select your initials, open **Settings**, choose **Your Claude** and edit **Instructions**. In the older layout, open **Account** and look for **Instructions for Claude**. Start with two or three preferences that belong in almost every conversation.

If you want a particular client report to follow a strict format, open the relevant project and set its instructions there. This keeps the report format from turning up when you ask Claude to explain a recipe or help with a personal note.

## What the Question Really Means

People often start with a request like “write more like me.” The hard part is deciding which version of your writing you mean. A message to a friend, an update to a customer and a project proposal may sound quite different even when you write all three.

Imagine you manage a small print shop. You write short replies to customers about collection times. You also prepare detailed production notes for staff. Both audiences need clear language. Only staff need the job number, paper weight and machine settings.

If you make every answer include a production checklist, a customer who asks when to collect a poster could receive a page of technical detail. If you tell Claude to keep every answer under fifty words, important production checks may disappear.

A useful setup starts with a distinction between stable habits and temporary requirements. Your preference for simple English may last for years. The time a courier will arrive this Friday belongs in the current request.

## How It Works

### Account instructions set broad expectations

[Anthropic's personalization guide](https://support.claude.com/en/articles/10185728-use-claude-s-personalization-features) describes account instructions as preferences that apply across conversations. This is a good place for habits you would otherwise repeat throughout the day.

For example, “Use plain English. Put the answer first. When a figure is missing, tell me which figure you need.” These instructions work equally well for a customer response, a meeting note or an explanation of a spreadsheet.

A rule like “Always sign off as the production manager” is harder to justify across an entire account. Save it for the place where that role applies.

### Project instructions define a particular job

A project can give several chats the same working context. [Anthropic's project instructions](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects) explain where to set the rules and add reference material. The instructions describe how to work. The project knowledge area supplies the information Claude should use across those conversations.

For the print shop, the instructions could define the order of a customer reply. A current collection policy could sit in project knowledge. Keep the customer's actual collection date in the request for that particular job.

### Skills handle a repeated procedure

[Claude Skills](https://support.claude.com/en/articles/12512176-what-are-skills) can package instructions, scripts and supporting material for specialized tasks. Anthropic says the feature requires code execution. A skill may help if a recurring task involves several steps, such as transforming a spreadsheet into a weekly document with the same layout.

For a small wording preference, try a sentence in your settings first. It is easy to review and change. A skill becomes more useful once you can describe a consistent procedure and recognize a correct result.

## Practical Steps

### 1. Find the changes you keep making

Look at three recent drafts and list the edits you made by hand. Perhaps you removed a long opening, changed a vague date to a specific one and deleted an invented reason for a delay.

Turn those edits into observable instructions. “Be professional” leaves several interpretations. “Open with the confirmed collection time and omit explanations I have not supplied” gives you two things to check.

| Habit or requirement | Where to put it | Reason |
| --- | --- | --- |
| Explain unfamiliar terms | Account instructions | Useful across topics |
| Address customers as members | One project | Specific to that organization |
| Use the approved returns policy | Project knowledge and a short instruction | The source can change independently |
| Mention a closure this Friday | Current message | The fact expires quickly |
| Produce the same monthly report from a file | Consider a skill | Several repeatable steps are involved |

### 2. Add a small account preference

Open Settings and find the instructions field. Save a short version that reflects your actual habits. Here is a starting point you can adapt.

> Start with the useful answer. Use short paragraphs and everyday words. Keep the figures I provide unchanged. Flag missing details that would change the conclusion. Use a table when comparing several options.

Open a fresh conversation and ask for a summary of a harmless example. Check that the first sentence answers the question. A fresh conversation helps you see how the preference works without earlier revisions in the chat influencing the result.

### 3. Make a project for one audience

Open the project and choose **Set project instructions**. Add a description of the audience and what a successful answer should contain.

> Write customer emails for a local print shop. Begin with the status of the order. Include a collection date only if it is confirmed. Give the customer one clear next step. Keep internal production notes private.

Add an approved policy to the project's knowledge area if several chats will need it. Give the file a date and a clear title. Remove superseded copies from the working set once the replacement has been checked and retained where required.

### 4. Try two similar cases with different answers

First give Claude this sample.

> Order 18 is ready for collection on Thursday from 2 pm. The customer needs to bring the receipt. Write a short reply.

A suitable answer would tell the customer when to arrive and what to bring. Now change only the status.

> Order 19 is awaiting a final print check. Thursday is the earliest possible date. Write a short reply.

The second answer should avoid confirming Thursday. If it promises collection, your setup needs more work even if the tone is exactly right. Add an example distinguishing a proposed date from a confirmed one and repeat the second case.

### 5. Check the boundary outside the project

Start an unrelated conversation and ask for an explanation of paper sizes. The answer should still be easy to read. It should have no collection instructions or customer greeting.

If the store language appears, inspect the account instructions first. Move any narrow rules into the project. Repeat the test before changing several other settings.

## Common Problems

### Every answer has the same awkward structure

Look for absolute rules like “always use five bullets” or “include a summary in every answer.” Replace them with a condition. For example, use bullets when a task has several independent steps. A one sentence answer can then stay short.

### Claude copies the wrong parts of an example

A writing sample can contain old prices, names or dates. Replace those details with fictional ones and explain which qualities matter. Ask Claude to follow the direct opening and warm closing while taking all current facts from the new request.

### The screen looks unfamiliar

Anthropic has changed some menu names. If the issue is how text looks, check [Claude's appearance guide](https://support.claude.com/en/articles/8887527-customizing-your-appearance-settings). The newer layout places theme and font controls in Appearance. Older versions use General. Changing a font will have little effect on the wording of a reply.

## What Does Not Work

A long biography gives Claude plenty of background but can leave it guessing what you want changed. Select only the details relevant to the response. An example of the desired output can convey more than several paragraphs describing your personality.

Saving a deadline in your account creates a maintenance problem. Next month the assistant may still see the old instruction. Keep dates and temporary exceptions close to the task they affect.

## Safety and Limitations

Review who can access a shared project before adding files. Avoid account instructions containing passwords, private client details or confidential rates. Keep real customer examples out of reusable material unless you have permission and a reason to include them.

Treat instructions as guidance for the model. Use actual permissions to control access to records and human review for messages that commit money, delivery dates or changes to a contract. Revisit your setup when a workflow changes or you find yourself repeatedly correcting the same sentence.

## Key Takeaways

- Save only preferences that make sense across unrelated conversations in your account settings.
- Keep the audience, terminology and reference files for one client in a project.
- Test a routine request and an exception before adding more instructions.

## Related Reading

- [Does Claude Have Memory? Chat History, Projects, and Limits](/articles/does-claude-have-memory/)
- [How to Use Claude: A Practical Beginner's Guide](/articles/how-to-use-claude/)

## FAQ

### Where do I find personal instructions in Claude?

Select your initials, open Settings and look under Your Claude for Instructions. In the older layout, check Account for Instructions for Claude. Use this area for preferences that apply broadly.

### Can I personalize Claude on Free?

Anthropic lists projects for free accounts with a maximum of five projects. You can use a project to separate instructions for one activity from your general conversation preferences.

### Can Claude follow my writing style?

Give it a short example you have permission to share and explain what to copy about the writing. Point out the opening, sentence length or level of detail you want it to reproduce.

### Does a project automatically include every past conversation?

Put information needed across the project into its knowledge area. Anthropic advises placing shared context there rather than assuming that the contents of another chat will be available.

### Why do I see an old Cowork rule in a new chat?

Anthropic says global Cowork instructions become part of Instructions for Claude in the new experience. Review the account setting for language that belongs inside a single project.

### Can I change the font without changing how Claude writes?

Yes. Appearance settings control the interface and response fonts. Use instructions to change the wording or structure of answers. You can adjust each separately.
