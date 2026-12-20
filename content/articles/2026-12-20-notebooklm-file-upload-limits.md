---
title: "How Many Files Can You Upload to NotebookLM for Free?"
description: "Count files, web pages and inactive sources against NotebookLM's free limit. Check PDF size, word counts and Google Drive imports before splitting a notebook."
category: "NotebookLM"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/notebooklm-file-upload-limits.webp"
featuredImageAlt: "NotebookLM Limits. How sources count. A stack of slim paper booklets with page markers."
tags: ["NotebookLM","Gemini Notebook","File uploads","Source limits"]
keyTakeaways: ["Google lists up to 50 sources per notebook for free users.","A source can be a file, a web page or another supported import, so count the full source list.","An inaccessible Drive source can occupy a slot even when answers no longer use it."]
faqs: [{"question":"Can I add 50 PDFs to one free notebook?","answer":"Yes, if each PDF is accepted as a separate source and the notebook has no other sources. A notebook with ten existing web sources has room for up to forty more entries."},{"question":"How many pages can a PDF have?","answer":"Google's FAQ lists no fixed page count. Check the word count, the local upload size and any restrictions on copying. A short file full of detailed scans can still be large."},{"question":"Do website links count as sources?","answer":"Yes. A page you add as a source occupies space in the notebook. The links inside that page do not automatically import all the pages they point to."},{"question":"Do tabs in one Google Sheet count separately?","answer":"Google's source guide says it brings multiple tabs from the same supported Google Sheet into one source. Check the separate token limit for Sheets before combining a large workbook."},{"question":"Will waiting for my AI quota to refresh add more source slots?","answer":"No. The quota for interacting with AI features and the number of sources in a notebook measure different things. Review your source list if the notebook itself is full."},{"question":"What happens if I lose access to a Drive document?","answer":"Google says an inactive entry can still count toward your allowance while its contents are excluded from answers. Request access if you still need the file or remove the inactive entry."}]
---

## Short Answer

A free NotebookLM notebook can contain up to 50 sources, according to Google. If each file becomes one source and you start with an empty notebook, that means up to 50 files. If you already imported eight web pages and two videos, you have room for 40 more sources.

Google now calls [NotebookLM Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/). Its current help pages also list a limit of 500,000 words per source and a 200 MB size limit for local uploads. Check both before trying a large PDF.

## What the Question Really Means

Suppose you have a folder of 45 course files. You create a notebook, add the course website and several reference pages, then start uploading the files. The last few fail even though you counted fewer than 50 documents on your computer.

The number to check is the list inside the notebook. A page added from the web, a supported video and a document imported from Drive can all be sources. The files sitting in your local folder tell only part of the story.

A different problem occurs when your first file fails in an empty notebook. The 50 source ceiling cannot explain that failure. The individual file could exceed a size constraint, contain more words than allowed or have restrictions that prevent import.

A third possibility is that all the files appear but the notebook will no longer answer questions. Look at the usage notice in that case. Removing useful reading material can cost you time without resolving a limit on AI activity.

## How It Works

### Count entries in the source panel

[Google's source guide](https://support.google.com/gemininotebook/answer/16215270?hl=en) explains what a source represents. Depending on how you add material, the notebook can use a copy or keep a connection to a document that updates. The guide lists up to 50 sources for free users.

A single imported spreadsheet can contain several tabs. Google says it brings multiple tabs of a supported Google Sheets or Docs file into one source. A collection of separate files in the same Drive folder is a different arrangement. Check how many entries appear after importing them.

### Check the limits for the individual file

The [Gemini Notebook FAQ](https://support.google.com/gemininotebook/answer/16269187?hl=en) lists size and word limits and explains that there is no page limit. Think of a printed page as a poor way to estimate the amount of information in a digital file. A page of plain text can be tiny. A photograph of that same page can take much more storage.

| Item | Published limit or behavior | What to inspect |
| --- | --- | --- |
| Free notebook | Up to 50 sources | All entries including inactive ones |
| Individual source | Up to 500,000 words | Length of the imported material |
| Local upload | Up to 200 MB | Size of the saved file |
| Google Slides | Up to 100 slides | Full deck length |
| Google Sheets | 100,000 tokens | Amount of content across tabs |
| Web page | Text of the supplied page | Whether key information was inside an image |

A token is a unit of text processing. A number, a partial word and punctuation can all affect the total. Avoid treating the Sheets allowance as a guarantee of 100,000 rows or words.

### Keep usage allowances separate

[Google's usage page](https://support.google.com/gemininotebook/answer/17670842) describes how prompt complexity, conversation length and features influence AI usage. It gives higher usage allowances for certain paid plans. A multiplier for that activity tells you nothing certain about the number of documents you can add.

For example, multiplying 50 by a plan's advertised AI usage multiplier would give an unsupported estimate of source capacity. Check the current source information for the actual account you plan to use, especially at a school or company.

## Practical Steps

### 1. Inventory the notebook you already have

Open the source list on a computer. Write down the titles and count every entry. Give special attention to similar names and entries marked unavailable. If a research report appears once as a PDF and once as a Drive document, decide which version your work should cite.

Here is a sample inventory for a course on urban planning.

| Material already present | Source count |
| --- | --- |
| Weekly readings | 24 |
| Lecture slide decks | 8 |
| City planning pages | 6 |
| Public videos with captions | 3 |
| Inactive shared documents | 2 |
| Total | 43 |

The notebook has seven spaces remaining. If your next folder contains nine reports, two will need a different arrangement. Restoring access to the two inactive documents makes them useful again but leaves their entries in place.

### 2. Decide what belongs together

Suppose the nine reports include seven current transport studies and two historical background papers. If the next assignment compares recent transport costs, add the seven studies to the main notebook. Keep the two historical papers in a separate notebook with the relevant older material.

If you need to compare all nine in one answer, look for genuine duplicates or obsolete versions in the original list. Record which one you removed and where the original lives. Keep reports with conflicting conclusions when the disagreement is important to your research.

### 3. Check a large document before splitting it

Look at file properties and open the document locally. Confirm that it contains the pages you intended to import. If your own scan exceeds the size limit, create a smaller readable copy or split it at chapter boundaries. Keep the original intact.

For a long report, include a section name and original page range in each filename. A title like “Transport survey, methods, pages 12 to 38” makes a citation easier to follow later. Remember that three separately imported parts will take three slots.

### 4. Verify what arrived

Open the source in the notebook and compare a few passages with the original. Choose a figure from near the end, a heading from the middle and an unusual name from the introduction.

Ask a narrow question such as “Which year does the survey use for its baseline, and where does the methods section explain that choice?” Follow the citation back to the source. If the answer depends on a footnote, check the original document because Google says comments and footnotes in Google files are left out of the import.

### 5. Make updates predictable

Google says supported Drive imports can sync changes automatically. Open the document in the notebook and look for the manual sync option if the original has changed. A local PDF you previously uploaded may represent an older edition. Check the version before relying on a revised figure.

## Common Problems

### My web source has no chart

Google describes the import of an HTML page as text only. A figure embedded as an image may be absent. Look for a permitted report or data file containing the figures and add it separately if needed.

### My video does not appear

The source guide requires a public YouTube video with captions. Check whether captions are available and whether the information you want appears in the spoken transcript. A silent demonstration may convey little through its captions.

### A small PDF still fails

The FAQ lists copy protection as a possible reason. Ask the owner for an authorized accessible copy. If you control the document, verify the export settings and make a new permitted copy from the original material.

## What Does Not Work

Combining dozens of unrelated reports into one enormous document can make it harder to select just the sources you want. It can also create a new problem with the word or size allowance.

Deselecting an entry changes the context of a question. It leaves the source in the notebook. Count the list again before assuming that a checkbox has freed a space.

## Safety and Limitations

Check sharing permissions before adding a document that contains private records. Keep an independent copy of the material and a short inventory of editions. A notebook can lose access to a shared file when its owner changes permissions.

For an important project, record the original title, publication date and location alongside your notes. That small record lets you verify a quotation even after you reorganize the notebook or replace an older source.

## Key Takeaways

- Google lists up to 50 sources per notebook for free users.
- A source can be a file, a web page or another supported import, so count the full source list.
- An inaccessible Drive source can occupy a slot even when answers no longer use it.

## Related Reading

- [How to Use NotebookLM to Study With Quizzes and Flashcards](/articles/how-to-study-with-notebooklm/)
- [Can Google NotebookLM Transcribe Audio? A Recording Guide](/articles/can-google-notebooklm-transcribe-audio/)

## FAQ

### Can I add 50 PDFs to one free notebook?

Yes, if each PDF is accepted as a separate source and the notebook has no other sources. A notebook with ten existing web sources has room for up to forty more entries.

### How many pages can a PDF have?

Google's FAQ lists no fixed page count. Check the word count, the local upload size and any restrictions on copying. A short file full of detailed scans can still be large.

### Do website links count as sources?

Yes. A page you add as a source occupies space in the notebook. The links inside that page do not automatically import all the pages they point to.

### Do tabs in one Google Sheet count separately?

Google's source guide says it brings multiple tabs from the same supported Google Sheet into one source. Check the separate token limit for Sheets before combining a large workbook.

### Will waiting for my AI quota to refresh add more source slots?

No. The quota for interacting with AI features and the number of sources in a notebook measure different things. Review your source list if the notebook itself is full.

### What happens if I lose access to a Drive document?

Google says an inactive entry can still count toward your allowance while its contents are excluded from answers. Request access if you still need the file or remove the inactive entry.
