---
title: Can I Create a Project in Gemini? Start With a Notebook
description: Set up a Gemini notebook for one project, try two conflicting briefs and learn why Gemini can read your files but miss a decision from a previous chat.
category: Gemini
author: Deepak Parmar
date: 2026-10-23
readingTime: 4 min read
featuredImage: /images/can-i-create-a-project-in-gemini.webp
tags:
- Gemini
- Gemini Notebook
- Project management
- Gemini Tasks
keyTakeaways:
- Use a notebook to keep a project's conversations, instructions and source material together.
- Label approved sources and check whether Gemini can tell a draft from a final decision.
- With History off, you can chat in a notebook but Gemini cannot refer back to earlier notebook chats.
faqs: []
updated: '2026-12-30'
editorialContribution: A two brief rehearsal separates draft selection, invented details and missing chat history so readers can diagnose the project setup before adding real work.
editorialFormat: flexible
---

Yes. For a project with its own files, instructions and conversations, open the sidebar in Gemini and look for **Notebooks**. The button you want is **New notebook**. Give it the name of the work you want to return to, such as “January photography workshop.”

A useful first check is whether Gemini can draft an invitation from the approved event brief without quietly picking up the venue from an earlier draft. You can try that with two harmless text files before introducing anyone's private information.

## Set up a workspace for one event

On a computer, sign in at [Gemini](https://gemini.google.com/), open the sidebar and select **New notebook** under Notebooks. Name it and start with a short prompt explaining what you're planning. Use **Add sources** to attach project files.

Open **More** at the top of the notebook, choose **Notebook settings**, add your instructions and save them. For this workshop, try the following rule.

> Use the file marked approved for public event details. If the draft disagrees, list the conflict in a private note below the invitation. Leave out details I haven't supplied and ask me for them.

This rule can stay in place even when the room changes. Put the room number in the approved file itself. Otherwise you'll have two places to update for every venue change.

If the notebook option is missing, check whether Gemini Notebook is connected under Connected Apps. [Google's notebook instructions](https://support.google.com/gemini/answer/16972047?co=GENIE.Platform%3DDesktop&hl=en) say the connection is automatic in most regions. In the European Economic Area you need to connect it manually. You can also start a prompt with `@Gemini Notebook` and ask to create a notebook to see the connection option.

## Give Gemini two different room numbers

Save each line below in a separate plain text file. These are fictional details for a rehearsal.

- **Draft.txt** says “Photography workshop, January 16, 2027. Room 4. Arrive at 9 am. Bring a tripod.”
- **Approved.txt** says “Photography workshop, January 16, 2027. Room 9. Arrive at 10 am. Tripods are provided.”

Add both files. Ask Gemini to write a two sentence invitation with the room, arrival time, equipment needed and registration deadline. Then ask which file supports each detail.

An acceptable invitation would be “Join us for the photography workshop in Room 9 on January 16, 2027, at 10 am. We'll provide tripods.” The private note should flag the room, time and tripod changes and ask when registration closes.

| If you see this | What to inspect first |
| --- | --- |
| Room 4 and 9 am | Check whether Approved.txt appears among the sources and whether the instructions identify it clearly. |
| Room 9 but a request to bring a tripod | Ask for the equipment sentence from each file. Check for a blend of old and current instructions. |
| A registration deadline | Neither file supplies one. Remove it and get confirmation from the organizer. |

These are expected answers derived from the two files. We haven't run the exercise in a signed-in Gemini account. After checking the conflicts, keep the superseded draft out of your working sources unless you need a record of changes.

## Why files can work when yesterday's decision disappears

Try a second check with a detail that appears in neither file. In one notebook chat, say that the welcome desk will have a blue sign. In a fresh chat in the same notebook, ask what color the sign will be and which room to use.

The room is in a source. The color exists only in the earlier chat. If the room is correct and the sign is unknown, check **History** before spending time rewriting the brief.

Google says turning History off prevents notebook chat autosave and access to past chats, even those saved when History was on. It also prevents adding existing chats from the sidebar and adding Drive files as sources. You can keep History off and record important decisions in an approved local document instead. See [how Gemini uses past conversations](/articles/does-gemini-remember-conversations/) for the wider account settings.

## When a task or skill earns its place

Suppose the venue runs a workshop every month. The January notebook holds January's decisions. A [Gemini skill](https://support.google.com/gemini/answer/17094296) can carry the invitation writing rules across events. Leave dates and room numbers out of that reusable skill.

If you want Gemini to perform a recurring action, such as preparing a weekly planning summary, check the [task and scheduling options](https://support.google.com/gemini/answer/17094507) available to your account. For a single invitation, the notebook and a final check against the approved file are enough.
