---
title: "How to Connect NotebookLM to Gemini and Check Your Sources"
description: "Find NotebookLM under its new Gemini Notebook name, connect it in Gemini Apps and check that the right notebook and sources appear before you start a chat."
category: "NotebookLM"
author: "Tech Updates"
date: "2026-12-18"
readingTime: "9 min read"
featuredImage: "/images/connect-notebooklm-to-gemini.webp"
featuredImageAlt: "NotebookLM. Connect to Gemini. A blue notebook beside a silver laptop."
tags: ["NotebookLM","Gemini Notebook","Gemini Apps"]
keyTakeaways: ["Look for Gemini Notebook when an older tutorial tells you to find NotebookLM.","Use the connected app to list your notebooks before making changes.","Test source access and past chat memory separately when troubleshooting."]
faqs: [{"question":"Has Google removed NotebookLM?","answer":"Google renamed the standalone product Gemini Notebook. Look for that name in the current controls and open your existing notebook before creating a replacement."},{"question":"Do I need to connect it manually?","answer":"Google says it works automatically in most regions. In the European Economic Area you need to make the connection yourself. Availability can also depend on rollout."},{"question":"Can I connect from a phone?","answer":"Google documents the connected app on Gemini mobile and the web. Try the web version with the same account if the control is missing from your phone."},{"question":"Why is a shared notebook absent from my list?","answer":"Google says shared notebooks do not appear in the Gemini Apps list. Gemini may link to a shared notebook that opens in the standalone product. Check your original invitation as well."},{"question":"Will Gemini remember every earlier discussion?","answer":"Notebook memory depends on History. With History off, Gemini cannot use earlier notebook conversations for its response even if those conversations were previously saved."},{"question":"Do I need to upload all my files again?","answer":"Start by checking the existing notebook in both products. Google describes automatic sync for notebook changes. Repeated uploads can leave you with several copies of similar material."}]
---

## Short Answer

To connect NotebookLM to Gemini, sign in at [gemini.google.com](https://gemini.google.com/) with the Google account you use for your notebooks. Type `@Gemini Notebook` in a chat, choose the app and ask it to list your notebooks. If a connection prompt appears, review it and follow the steps.

Google [renamed NotebookLM to Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/). That explains why a search for the old name can leave you staring at a menu that seems to be missing the feature. Your first check should be whether Gemini can find a notebook you already own.

## What the Question Really Means

You might want to ask a question about your research from the Gemini app. Or you might want to open a notebook and let it use another service while answering. Those requests start in different places.

For the first task, Gemini Apps needs a connection to Gemini Notebook. For the second, the standalone notebook has its own controls for connected apps. Turning on an app inside one notebook may have no bearing on what appears in your Gemini sidebar.

There is also a difference between finding a source and remembering a conversation about it. Suppose your notebook includes a workshop agenda. You asked last week to focus on morning sessions. Gemini might be able to read the agenda today without recalling your earlier preference. Test those capabilities separately.

## How It Works

According to [Google's guide to notebooks in Gemini Apps](https://support.google.com/gemini/answer/16972047?hl=en-IN), changes to a notebook sync automatically between the two products. You can create or edit a notebook in either place. That is useful when you collect sources at your desk and want to discuss them later on a phone.

Google says the connection works automatically in most regions. Users in the European Economic Area need to connect manually. The company also describes a gradual rollout, so two accounts can show different options.

| What you want to do | Where to start |
| --- | --- |
| Ask Gemini to find a notebook | Gemini chat with the Gemini Notebook mention |
| Review the connection | Connected Apps in Gemini |
| See exactly which documents are present | The source list in the standalone notebook |
| Control an outside app during notebook research | Connected app controls inside that notebook |
| Investigate missing conversation context | History settings and the original chat |

The standalone notebook also has its own settings for external tools. [Google's connected apps documentation](https://support.google.com/gemininotebook/answer/18784282) explains that connecting a new app can enable supported actions across notebooks. Switching an app off within one notebook affects that notebook. Review the scope of the change before you accept it.

## Practical Steps

### Check the account and name

Open your original notebook first. Note the account shown in the profile menu, the exact notebook title and the title of one source you recognize. If your files include confidential information, use a separate notebook with a short fictional document for this exercise.

Open Gemini in the same browser profile and compare the accounts. A personal address and a school address can both have notebooks called “Research.” Use a distinctive title to avoid picking the wrong one.

### Ask for a list before changing anything

In a Gemini chat or task thread, enter a request like this.

> @Gemini Notebook list the notebooks I own that mention Workshop Cedar. Show the names and source titles only. Leave everything unchanged.

Select the app mention when available. If you see an option to connect, read the requested access and continue only if it fits your purpose. You can also check Connected Apps in Gemini settings.

If Gemini finds two similar titles, open the matching source list before moving on. A project named Workshop Cedar Archive may contain an earlier version of the same agenda.

### Check one fact and one missing detail

For a practice notebook, use a short source called Cedar Agenda. Give it two sentences.

> The opening talk begins at 9:40 in Room Ash. The design session follows at 11:20 in Room Pine.

Ask Gemini to use that notebook and identify the time and room for the second session. Request the source title and the words supporting the answer. Then ask which room will host lunch.

The first question has a clear answer. The second has none in the source. A useful reply should acknowledge that gap. If Gemini supplies a lunch location, inspect what else it consulted before trusting the result.

### Verify a change in the other direction

In your practice notebook, add a second source with a distinctive name such as Cedar Lunch Update. Include the lunch location there. Return to Gemini and request the source list again before repeating the question.

This time, check that the answer refers to the new document. You have now checked discovery, reading and recognition of a later change. Keep your original research notebook untouched until these steps work.

### Turn a checked notebook into a useful brief

Once both sources are visible, ask for a small deliverable that depends on both. A workshop organizer could use a message like this.

> Use Cedar Agenda and Cedar Lunch Update to write a schedule for a first time guest. Put the room beside each event. Name the source after each line. List anything a guest would still need to ask at the front desk.

Read the result from a visitor's point of view. The two session times should come from the agenda. The lunch room should come from the update. If the update contains a place but no time, look for a question about when lunch starts. This catches an answer that silently fills in the gap with a typical midday break.

Now imagine that a revised agenda arrives with a new start time. Give the revision a distinct title and tell Gemini which document takes priority. Ask it to list the changes between versions before drafting the new guest message. Verify the result against the revision itself.

This routine separates two problems that can look identical on a phone. A missing revision in the source list points to an access or sync question. A visible revision that the answer ignored calls for a closer look at the instructions and the evidence Gemini chose.

## Common Problems

### I can open a notebook but the mention is missing

Google distinguishes the Mac app from the web and mobile experiences. Its guidance says notebooks can be used in the Mac app even where the Gemini Notebook connected app is unavailable there. Try the web interface to check the connection itself.

### Someone shared a notebook and I cannot find it

Google says shared notebooks are absent from the Gemini Apps list. A link in a response can open the shared material in Gemini Notebook. Try the invitation under the account that received it before asking the owner to share again.

### My earlier instructions seem to have vanished

With History turned off you can still chat with a notebook, but automatic chat saving and notebook memory are unavailable. You can restate a necessary instruction in the current prompt. Consider the privacy implications before changing History just to recover convenience.

## What Does Not Work

Uploading the same document again will not fix an account mismatch. It can also put a private document into the wrong account. Verify identity first.

Asking the connected app to add an existing conversation to a notebook is another dead end. Google says that particular action is unavailable through the connected app even with History enabled. Check the sidebar options directly when History is on.

A good answer to a general question proves little about the connection. Use a fact unique to your test source and verify the supporting passage.

## Safety and Limitations

Treat changes as changes to a shared body of work across the two interfaces. If you only want to read, say so. Check the notebook name before requesting an edit or removing a source.

If you switch off the Web app within Gemini Notebook, Google says notebook chat can still use specific web addresses you added as sources. Review those sources if you need an exercise limited to a particular set of materials.

Before sharing a research summary, open the original documents and check dates, figures and qualifications. Sync can put the right file within reach. It still takes a reader to decide whether a statement follows from that file.

## Key Takeaways

- Look for Gemini Notebook when an older tutorial tells you to find NotebookLM.
- Use the connected app to list your notebooks before making changes.
- Test source access and past chat memory separately when troubleshooting.

## Related Reading

- [What Does NotebookLM Do? A Guide to Using Your Own Sources](/articles/what-does-notebooklm-do/)
- [Is NotebookLM Free? What You Get Without a Google AI Plan](/articles/is-notebooklm-free/)

## FAQ

### Has Google removed NotebookLM?

Google renamed the standalone product Gemini Notebook. Look for that name in the current controls and open your existing notebook before creating a replacement.

### Do I need to connect it manually?

Google says it works automatically in most regions. In the European Economic Area you need to make the connection yourself. Availability can also depend on rollout.

### Can I connect from a phone?

Google documents the connected app on Gemini mobile and the web. Try the web version with the same account if the control is missing from your phone.

### Why is a shared notebook absent from my list?

Google says shared notebooks do not appear in the Gemini Apps list. Gemini may link to a shared notebook that opens in the standalone product. Check your original invitation as well.

### Will Gemini remember every earlier discussion?

Notebook memory depends on History. With History off, Gemini cannot use earlier notebook conversations for its response even if those conversations were previously saved.

### Do I need to upload all my files again?

Start by checking the existing notebook in both products. Google describes automatic sync for notebook changes. Repeated uploads can leave you with several copies of similar material.
