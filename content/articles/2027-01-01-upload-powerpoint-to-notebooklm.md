---
date: '2027-01-01'
category: NotebookLM
featuredImage: /images/upload-powerpoint-to-notebooklm.webp
featuredImageAlt: "PowerPoint to NotebookLM. Check your speaker notes. Printed slides and a yellow note on a dark green desk."
title: Can You Upload PowerPoint to NotebookLM With Speaker Notes?
description: Upload a PPTX directly, check which facts live only in speaker notes and use a three slide test to see what your notebook can actually cite from the deck.
tags:
- NotebookLM
- PowerPoint
- Gemini Notebook
- Speaker notes
- Python
keyTakeaways:
- Google lists PPTX as a supported source. You can try the original deck before converting it.
- Check one slide fact, one note and one detail absent from the file. Inspect the passage behind each citation.
- A local Python check can tell you where a phrase is stored without printing your notes.
editorialContribution: A tested three slide fixture separates slide text from presenter notes, then a blind citation exercise checks whether an uploaded deck supports a specific answer.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 4 min read
---

Yes. You can upload a PowerPoint **.pptx** file directly to NotebookLM. Google lists it in the [Gemini Notebook source guide](https://support.google.com/gemininotebook/answer/16215270?hl=en). Open a notebook you own on your computer, choose **Add sources** on the left, select the file upload option and pick your deck.

But imagine slide 1 says “Room Cedar” and the presenter notes say “Backup room Juniper.” A summary naming Cedar tells you very little about whether the notebook found the backup room. Google lists the file format without promising how every presenter note will appear in a citation.

## Try one small deck before uploading a whole course

Create a blank presentation with the following three slides. Put the titles on the slides themselves and the other text in PowerPoint's Notes pane. Leave the second notes area empty. Save as `demo.pptx`.

| Slide | Title on screen | Speaker notes |
| --- | --- | --- |
| 1 | Room Cedar | Backup room Juniper |
| 2 | Session Blue | |
| 3 | Workshop | Project Willow |

Use a fresh notebook with just this file. A second source containing the same information could make an incomplete import look successful. Avoid putting the room names in the file name or in your question.

> Using only this presentation, identify the main room, backup room, project name and catering supplier. Give a citation for each answer. Write “not found” for anything you cannot support.

Open the citations. [Google's chat instructions](https://support.google.com/gemininotebook/answer/16179559?hl=en) explain how to jump to the quoted material. Check that the backup room citation actually contains Juniper. A link to the correct slide with only the word Cedar visible isn't enough to verify the backup.

The supplier is deliberately absent. If the answer names one, review the selected sources and the conversation before relying on the summary. If the title is correct but neither note has supporting text, try the separate notes method below. A missed answer alone doesn't prove all notes were discarded.

## What we could verify inside the file

On January 1, 2027, we created a three slide PowerPoint file with the entries above and read it back on Linux with Python 3.12.16 and python-pptx 1.0.2. The check found Cedar in a slide shape only, Juniper in the first notes area only and Willow in the third notes area only. A search for “absent” returned no matches.

That was a local file test. We didn't upload the deck to a signed-in Google account. The results give you an answer key to compare with your own import.

If you already know where the missing fact lives, skip the code. Otherwise, this small check can save you opening dozens of notes panes. It uses the [python-pptx notes interface](https://python-pptx.readthedocs.io/en/latest/user/notes.html) to check two places separately.

Install the tested version with `python -m pip install python-pptx==1.0.2` in a Python environment you use for local tools. Save the following as `check_notes.py` beside the presentation.

```python
from pptx import Presentation
import sys

deck = Presentation(sys.argv[1])
term = input("Find phrase: ").strip().casefold()
if not term:
    sys.exit("Supply a phrase.")
for i, slide in enumerate(deck.slides, 1):
    on_slide = any(
        term in shape.text.casefold()
        for shape in slide.shapes if shape.has_text_frame
    )
    frame = slide.notes_slide.notes_text_frame if slide.has_notes_slide else None
    in_notes = bool(frame and term in frame.text.casefold())
    print(i, "shape:", on_slide, "notes:", in_notes)
```

Run `python check_notes.py demo.pptx` and enter `Juniper`. You should see `1 shape: False notes: True` for the first slide. The script prints positions and matches without printing the notes. It checks ordinary top level text shapes and the speaker notes placeholder. It doesn't read words inside pictures, table cells, charts or grouped objects. A negative result for those needs a visual check.

## When the explanation matters more than the slide

For a lecture, a note might contain the exception that changes an entire exam answer. Copy the necessary passage into a plain text file with the original slide number, title and a short label such as “Presenter explanation.” Remove private reminders and student details before sharing anything. Upload the text as another source and repeat the original question with only that text selected.

If the passage now supports the answer, select both sources for study. Keep the text and the presentation on the same revision. If the speaker changed the backup room, an older notes file can quietly reintroduce the wrong venue.

Use a PDF when layout is the main concern. [Microsoft describes the PDF export options](https://support.microsoft.com/en-gb/powerpoint/training/save-powerpoint-presentations-as-pdf-files) for choosing what to publish. Open the actual PDF and find the needed sentence before uploading it. A page that looks exactly like the slide may still leave out what the presenter said.

If you're going the other direction, the steps to [create a presentation from notebook sources](/articles/create-presentation-in-notebooklm/) start after you've verified the material.
