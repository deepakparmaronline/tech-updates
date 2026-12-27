---
date: '2026-12-27'
category: GitHub Copilot
featuredImage: /images/can-github-copilot-read-pdf.webp
featuredImageAlt: "Copilot and PDFs. Check for missing pages. Clipped technical papers beside a laptop."
title: Can GitHub Copilot Read a PDF? Check What It Missed
description: Attach a PDF in GitHub Copilot Chat, check a requirement against the original page and run a local Python check for text lost during conversion.
tags:
- GitHub Copilot
- PDF
- VS Code
- Python
keyTakeaways:
- GitHub supports PDF attachments with a model that accepts image input.
- A PDF in a repository and a PDF attached to a question give you different evidence about what the model saw.
- A page number can survive conversion while every useful word on the page disappears.
editorialContribution: A three page PDF with deliberately outlined text demonstrates why checking for empty pages alone misses lost exceptions. Includes a tested page audit and a verification prompt.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 5 min read
---

Yes. You can attach a PDF to GitHub Copilot Chat on GitHub.com and ask a model that accepts image input to read it. For a technical specification, ask for the exact exception to a rule before asking Copilot to implement that rule.

There is a good reason for this extra step. In a sample document we made, converting the PDF to text kept the default delay but dropped both the retry limit and the one case where retries were forbidden. The last page still contained text. It said “Page 3.”

## Give Copilot the document you mean

Open Copilot Chat on GitHub.com. Pick a model that supports image input. Drag the PDF into the prompt box or use **Upload from computer**. Check the file name before sending, especially if you have several revisions of the same manual.

[GitHub's chat instructions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/chat-with-copilot/chat-in-github) list PDFs on all Copilot plans. That tells you which subscriptions support attachments. It doesn't tell you which model you selected or whether a particular answer used the document.

In VS Code, [GitHub's IDE guide](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/chat-in-ide?tool=vscode) also lists PDFs for compatible models. If you cannot attach the document there, try the web chat with an approved sample file. A reply about a repository containing a PDF is weak evidence that Copilot actually read that file. Ask about something unique to the current revision.

Use only files you have permission to share. For Business and Enterprise users, [GitHub's July 1 announcement](https://blog.github.com/changelog/2026-07-01-copilot-vision-is-generally-available/) describes approximately 24 hours of retention for these attachments. Check your organization's rules before uploading internal documents.

## A question that catches a plausible wrong answer

Suppose a supplier sends you a revised retry policy. You need the delay, the attempt limit and any exceptions. Try this in a fresh chat with the PDF attached.

> Read only the attached specification. Give me one row each for the default delay, maximum attempts and exceptions. Include the PDF page number and a short exact quote for each. Mark any missing item “unverified”. Do not write code yet.

Compare each quote with the page in a PDF viewer. Use the position in the file as well as the printed number if the document starts with a cover. If the answer gives a sensible retry count but cannot point to the line, leave it unresolved. A common default could easily pass for a real requirement.

For the example below, add one more question. “A request receives HTTP 400 on its first attempt. How many further attempts are allowed?” The expected answer is zero. This question checks whether the exception changes the proposed behavior.

## What disappeared in our local test

On December 27, 2026, we used ReportLab to make a three page PDF on Linux x86_64. We drew some letters as outlines, so a PDF viewer could display them without a corresponding text string. We inspected the rendered pages and ran Poppler 25.03.0 with Python 3.12.16.

| PDF page | Visible in the viewer | Extracted text |
| --- | --- | --- |
| 1 | Default delay: 30 seconds | Default delay: 30 seconds |
| 2 | Retry cap: 4 attempts | Nothing |
| 3 | Exception: do not retry HTTP 400, plus a footer | Page 3 |

This checks the **text conversion fallback**. We did not send the PDF to a live Copilot account. A model reading the page visually may see words that the converter missed.

### Run the check on your own copy

Use a trusted PDF and a current installation of Poppler with `pdftotext` available on your path. Save this as `audit.py` and run `python3 audit.py spec.pdf` in the document folder. Keep the terminal output private because it prints a short sample from each page.

```python
import subprocess
import sys

raw = subprocess.check_output(
    ["pdftotext", "-layout", "-enc", "UTF-8", sys.argv[1], "-"]
).decode("utf-8")
pages = raw.split("\f")
if pages[-1] == "":
    pages.pop()
for number, page in enumerate(pages, 1):
    text = " ".join(page.split())
    flag = "REVIEW" if len(text) < 20 else "sample"
    print(number, flag, len(text), text[:60])
```

The [pdftotext manual](https://manpages.debian.org/trixie/poppler-utils/pdftotext.1.en.html) explains the layout option and page breaks. The script uses those breaks to keep an empty middle page in its original position. Here is the output from our file.

```text
1 sample 25 Default delay: 30 seconds
2 REVIEW 0
3 REVIEW 6 Page 3
```

Twenty characters is a review threshold we chose for this example. A divider page could trigger it harmlessly. A long copyright footer could hide the same failure we found on page three. Compare the number of output lines with the page count in your viewer and inspect every page containing a critical rule, even those marked “sample.”

## Before turning the answer into code

If conversion omitted a clause, supply a verified transcription with its page number, or attach the relevant page as an approved image. Recheck units, minus signs and table headings by eye. If a table continues onto another page, include both pages so the values have column names.

Then ask for tests against the verified rules. For this example, a useful test would fail if an HTTP 400 response scheduled even one retry. A separate test would count total attempts for a retryable failure. Four attempts including the original request and four retries after it differ by an entire network call.

Once those expectations are clear, move to your [Copilot workspace in VS Code](/articles/use-github-copilot-in-vs-code/) with the checked requirements and review the proposed changes against them.
