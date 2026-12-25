---
title: "How to Use NotebookLM to Create a Presentation From Sources"
description: "Turn reports and notes into a NotebookLM slide deck. Choose sources, review the outline, revise individual slides and export a PDF or PowerPoint file."
category: "NotebookLM"
author: "Tech Updates"
date: "2026-12-25"
readingTime: "9 min read"
featuredImage: "/images/create-presentation-in-notebooklm.webp"
featuredImageAlt: "NotebookLM Slides. From sources to a deck. A stack of photographic slides on a light table."
tags: ["NotebookLM","Gemini Notebook","Presentations","Slides"]
keyTakeaways: ["Choose the sources that support the decision your audience needs to make.","Enable outline review before generation if the order of the story matters.","Check revised figures against the original files because revisions do not use sources."]
faqs: [{"question":"Where do I find the slide generator in NotebookLM?","answer":"Open a notebook with sources and select Slide Deck in Studio. Current Google instructions use the name Gemini Notebook. Check your edit access if you can only view existing work."},{"question":"Can I create a presentation from a PDF?","answer":"Yes. Add the PDF as a source, confirm the important pages are readable and select it for the deck. Check tables and image captions carefully before presenting."},{"question":"Can I change just one slide?","answer":"Open the deck and choose Revise. Put your instructions on the relevant slide and generate a revised deck. Keep the previous version until you have checked the result."},{"question":"Can I download a PowerPoint version?","answer":"Google lists PowerPoint and PDF downloads in the deck menu. Some source restrictions can limit downloads. Open the exported copy in the software you intend to use before the meeting."},{"question":"Can I make the presentation on a phone?","answer":"The mobile app supports slide decks through Studio. Google describes a pencil control for customization. Some options differ from the web version, so check the web interface for additional controls."},{"question":"Does someone need my entire notebook to see the slides?","answer":"You can distribute an approved downloaded file separately. Review access settings if you share a link because sharing the notebook can give people access to more than the finished presentation."}]
---

## Short Answer

To make a presentation in NotebookLM, open a notebook with your source material, select **Slide Deck** in **Studio**, choose the format, language, length and sources, then describe who will see the presentation. Turn on outline review if you want to check the sequence before the slides are rendered.

Google's current [Slide Deck instructions](https://support.google.com/gemininotebook/answer/16757456?hl=en) use the name **Gemini Notebook**. You may see that name when following a NotebookLM tutorial. Google lists the feature for users over 18 and requires edit access to generate or delete a deck.

## What the Question Really Means

A useful presentation starts with a decision about what to leave out. A report may spend fifteen pages explaining how a survey was designed. A manager deciding whether to extend a pilot might need one sentence about the sample, two results and a clear account of what remains uncertain.

Suppose you have a pilot report, a spreadsheet of weekly results and meeting notes from the project team. You have ten minutes to explain whether the group should run a second pilot. Asking for a summary of all three files can produce a tour of the documents. Your audience needs an answer to a different question. What did the pilot establish, and what would another round help you learn?

Write that question at the top of your working notes. It will help you select sources, write the prompt and remove slides that compete for time.

## How It Works

### Decide which material belongs in the notebook

[Google's source guide](https://support.google.com/gemininotebook/answer/16215270?hl=en) lists formats including PDF, Word, text, Markdown, CSV, PowerPoint and Google Slides. It describes a source as a copy or a version that can sync with its original. Check which version you have before relying on a last minute change.

Name each file for its role. “Pilot results approved November” is more useful than “final version three.” If a draft uses an older sample size, leave it out unless you want a slide about how the scope changed.

The source selector is especially useful when one notebook supports several meetings. A data analyst may need the underlying methodology. A client may need a short explanation based only on the approved report. Select the relevant sources for each deck and check the finished result before sharing.

### Give the generator a route through the evidence

Studio can generate the slides directly or let you review an outline first. Google also describes a chat flow that returns controls for the deck. The outline step is valuable when a later slide depends on a definition or when a conclusion requires a caveat.

For the pilot, the audience needs to understand the baseline before a chart about improvement. If the outline opens with a percentage and saves the definition until the end, move that definition forward while changes are still easy.

## Practical Steps

### 1. Check the files before making slides

Create or open the notebook and add the report, worksheet and approved notes. Ask a short question about a known figure. For example, ask how many participants completed the pilot and where the total appears. Compare the answer with the source.

If the report lists participants who enrolled and the worksheet lists those who finished, preserve both labels. Combining those counts under a generic heading such as “users” can lead to a misleading chart.

### 2. Choose the presentation settings

Open Studio and select Slide Deck. Pick the format and length that fit the meeting, choose an output language and confirm the sources. Use fewer points per slide for a talk. A file intended for reading later needs enough explanation to make sense without a speaker.

[Google's mobile guide](https://support.google.com/gemininotebook/answer/16296687?co=GENIE.Platform&hl=en) describes the pencil icon for adjusting the settings on a phone. A larger screen can make it easier to compare the outline with multiple documents during review.

### 3. Write a brief the tool can follow

For the fictional pilot, try this prompt.

> Prepare a short presentation for operations managers deciding whether to run a second pilot. Start with the decision, explain the baseline, show the two strongest results and include one limitation beside each. Distinguish measured results from suggestions in the meeting notes. End with the question the next pilot should answer. Use plain language and keep the original units.

If the sources do not establish a recommendation, ask for options and the evidence each would need. An attractive closing slide can otherwise turn a tentative suggestion into an apparent commitment.

### 4. Review the order before rendering

In Studio, enable **Review outline notes** and choose **Generate now**. Google says choosing Generate later schedules generation without an outline. In the chat flow, look for the option to review before final rendering.

When the outline is ready, select Review. Collect your changes together. For this example, a review could look like this.

| Proposed slide | Check before proceeding |
| --- | --- |
| Decision | Does the audience know what it must decide? |
| Baseline | Are the time period and sample defined? |
| Results | Do the two numbers use consistent units? |
| Limits | Can the audience see what the pilot failed to measure? |
| Next step | Is the suggested work clearly labeled as a proposal? |

Select Proceed once the sequence is right. Google says this starts rendering and closes further refinement of that outline. Generation can take several minutes.

### 5. Revise and export

Open the generated deck in Studio and select Revise. Enter instructions on each slide that needs a change. Review Pending Changes and choose Generate revised deck. Group corrections together because each revision creates another deck and revision quotas apply.

Use the three dot menu to rename the approved copy and select a PDF or PowerPoint download where available. For a live demonstration, Start slideshow opens presentation mode. Check the downloaded version separately for text wrapping, cropped labels and legibility on the meeting screen.

When preparing a bilingual talk, check the translated names of teams and the units beside each figure. A familiar abbreviation in one language may look like a different measurement in another. Include a brief definition on first use.

## Common Problems

### The deck uses the wrong number

Check whether an outdated source was selected. Compare units and dates before changing the prompt. If the worksheet reports weekly totals and the slide describes monthly performance, provide the correct period and value explicitly.

### A revised slide loses an important qualification

Google says the revision step currently does not consider the source material. A request to “fix the chart using the report” is therefore risky. Supply the exact verified correction or generate again from the correct sources. Read the revised caption and nearby text together.

### The deck has too many words

Read one slide aloud. If most of the time goes into explaining three separate ideas, choose the one that supports the decision. Move the rest to speaker notes in your presentation software or provide the report as a separate reference.

## What Does Not Work

Uploading more sources rarely resolves a conflict between two versions of the same document. Decide which one governs the presentation and exclude the other.

A prompt that asks for a beautiful deck gives little guidance about what deserves attention. Specify a reader, a decision and a time limit. For a technical talk, add the terms that must remain exact.

Do not assume that a chart reflects measured data simply because it has precise labels. Recalculate the values from the original table and check that the visual proportions tell the same story.

## Safety and Limitations

Before sharing, review the intended audience and any restrictions on the source files. Google limits public notebook sharing to consumer accounts and notes that some Play Books content can restrict downloads. A client who needs the final slides may have no reason to see the rest of the notebook.

Keep a review record with each important figure, its source and the page or worksheet where you verified it. Give the approved deck a distinct name and open the exact file you plan to send. A final check of the title, dates and decision slide can catch an older export before it reaches the audience.

## Key Takeaways

- Choose the sources that support the decision your audience needs to make.
- Enable outline review before generation if the order of the story matters.
- Check revised figures against the original files because revisions do not use sources.

## Related Reading

- [How Many Files Can You Upload to NotebookLM for Free?](/articles/notebooklm-file-upload-limits/)
- [How to Use NotebookLM to Study With Quizzes and Flashcards](/articles/how-to-study-with-notebooklm/)

## FAQ

### Where do I find the slide generator in NotebookLM?

Open a notebook with sources and select Slide Deck in Studio. Current Google instructions use the name Gemini Notebook. Check your edit access if you can only view existing work.

### Can I create a presentation from a PDF?

Yes. Add the PDF as a source, confirm the important pages are readable and select it for the deck. Check tables and image captions carefully before presenting.

### Can I change just one slide?

Open the deck and choose Revise. Put your instructions on the relevant slide and generate a revised deck. Keep the previous version until you have checked the result.

### Can I download a PowerPoint version?

Google lists PowerPoint and PDF downloads in the deck menu. Some source restrictions can limit downloads. Open the exported copy in the software you intend to use before the meeting.

### Can I make the presentation on a phone?

The mobile app supports slide decks through Studio. Google describes a pencil control for customization. Some options differ from the web version, so check the web interface for additional controls.

### Does someone need my entire notebook to see the slides?

You can distribute an approved downloaded file separately. Review access settings if you share a link because sharing the notebook can give people access to more than the finished presentation.
