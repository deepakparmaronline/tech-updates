---
title: "How to Add Claude to Excel and Check Your First Formula"
description: "Install Claude for Microsoft 365 in Excel, check the Windows and Mac requirements, then use a small workbook to verify cell references and formula changes."
category: "Claude"
author: "Tech Updates"
date: "2026-12-18"
readingTime: "9 min read"
featuredImage: "/images/add-claude-to-excel.webp"
featuredImageAlt: "Claude in Excel. Install the add-in. A green pencil on a printed grid."
tags: ["Claude","Excel","Microsoft 365"]
keyTakeaways: ["Use the official Claude for Microsoft 365 listing to install the Excel add-in.","Check your Excel build and Claude access separately if the panel fails to open.","Test one formula on fictional data before letting Claude edit a working file."]
faqs: [{"question":"Is Claude for Excel included in my Microsoft subscription?","answer":"Microsoft access lets you use the relevant Excel environment. Anthropic lists the integration on paid Claude plans. Some organizations supply access through an approved platform instead."},{"question":"Can I use Excel in a browser?","answer":"Yes. Anthropic lists Excel on the web as a supported option. Sign in to the Microsoft account that has access to the add-in and open a test workbook."},{"question":"Where is the add-in on a Mac?","answer":"Check Tools and then Add-ins in Excel. If Claude is missing, confirm your Excel and macOS versions and whether your organization assigned the integration to your account."},{"question":"Can Claude explain formulas across sheets?","answer":"It can trace calculations and cite cells. Ask it to name each sheet and reference, then follow the links to check that it used the correct period and inputs."},{"question":"Do I need to paste an API key into a worksheet?","answer":"No. The standard installation uses a Claude sign in through the add-in. An organization may provide a managed connection. Never place credentials in cells or workbook comments."},{"question":"What should I do if Claude edits the wrong cells?","answer":"Stop further edits, compare the file with your saved copy and recover the original values or formulas. Repeat the task on a duplicate with a smaller target range."}]
---

## Short Answer

To add Claude to Excel, open the official Claude for Microsoft 365 listing through [Anthropic's Microsoft 365 page](https://claude.com/claude-in-excel). Choose Get it now, open Excel, activate the add-in and sign in to Claude. On a managed computer you may already have the add-in assigned by your administrator.

Start with a blank workbook. A quick question about a formula tells you more about whether the setup works than seeing a new button in the ribbon.

## What the Question Really Means

Excel has several ways to get help with a formula. You could copy a formula into a separate chat, upload a workbook for analysis or open Claude alongside the sheet. The last option is useful when you want to follow an answer back to its source cells and make a small change in place.

That convenience comes with two access checks. Microsoft controls which add-ins are available in the Excel environment you open. Anthropic or your organization's chosen provider controls access to the AI service. Passing the first check can still leave you looking at a sign in screen.

Anthropic lists Claude for Excel as generally available on paid Claude plans. Teams that route access through a supported platform may have a different setup. Check the route your organization uses before buying anything for a work account.

## How It Works

The add-in opens a conversation inside Excel. You can ask how a value was calculated, follow cell references in the answer and request edits. The [Claude for Excel instructions](https://support.claude.com/en/articles/12650343-use-claude-in-excel) also list the supported builds. Check those first if you use an older desktop installation.

| Excel environment | Requirement listed by Anthropic |
| --- | --- |
| Web | Excel on the web |
| Windows | Microsoft 365 subscription and build 16.0.13127.20296 or later |
| Mac | Version 16.46 or later, build 21011600 or later, and macOS 13.3 or later |

An older Mac may still give you a useful option through Excel on the web in a current browser. If your employer manages the workbook, use only the locations approved for storing that file.

A cell reference helps you audit an explanation. It cannot establish whether the formula matches a business rule. A perfectly valid formula can calculate the average of percentages when your team wanted an overall rate. That distinction makes a good first exercise.

## Practical Steps

### Install the official integration

1. Check which Microsoft account Excel is using. People who switch between school, work and personal accounts should note the active organization.
2. Follow the Microsoft 365 installation link on Anthropic's product page. Verify the product and publisher before accepting the listing.
3. Select Get it now and follow the Microsoft prompts if your organization permits individual installation.
4. Open a new workbook. On Windows, check Home and then Add-ins. On Mac, use Tools and then Add-ins. Activate Claude.
5. Sign in through the panel with the account approved for this work. If your organization provides a managed route, follow its instructions instead.

### Create a workbook you can check in your head

Name the first sheet Visits. Enter the following values starting in A1. Enter the formulas in column D as formulas, then format those cells as percentages.

| Page | Visits | Signups | Rate |
| --- | ---: | ---: | --- |
| A | 100 | 10 | =C2/B2 |
| B | 900 | 18 | =C3/B3 |

Ask Claude a question that requires reading the sheet but no changes.

> Explain how Visits!D3 is calculated. List the source cells, show the arithmetic and tell me what the percentage represents. Leave the workbook unchanged.

The expected result is 18 divided by 900, or 2%. Follow the references in the reply. A link to row 2 would indicate a problem even if the explanation sounded confident.

### Ask for one controlled edit

Save a copy first. Then ask for a combined rate.

> Put a formula in Visits!D4 for total signups divided by total visits across rows 2 and 3. Format D4 as a percentage with one decimal place. Leave the other cells alone.

An appropriate formula is `=SUM(C2:C3)/SUM(B2:B3)`. It gives 28 divided by 1,000, or 2.8%. The simple average of the two row percentages gives 6%. That answers a different question because it gives a small page as much influence as a large one.

Select D4 and inspect the formula bar. Change the second signup count from 18 to 20 in your practice file. The combined result should become 3.0%. This last step catches an answer that was entered as fixed text or a number instead of a live formula.

### Check what happens when a month has no visits

In a second copy of the exercise, replace both visit counts and both signup counts with zero. There is no meaningful combined rate for that month. The formula divides zero by zero. A useful workbook should distinguish this situation from a month in which people visited and nobody signed up.

Ask Claude to suggest an explicit rule for D4 and explain what someone reading the report would see. If your reporting convention uses a blank for an unavailable rate, one possible formula is `=IF(SUM(B2:B3)=0,"",SUM(C2:C3)/SUM(B2:B3))`. In a locale that uses different formula separators, follow the syntax used by other formulas in your workbook.

Enter 100 visits in B2 while leaving signups at zero. The combined rate should now display 0.0%. Return B2 to zero and check that D4 appears blank. Look at the individual rows as well. Their original divisions still need separate review if you intend to use this sheet in a real template.

This small exercise shows why you should tell the assistant who reads the report. An analyst may want to see an error during data preparation. A reader of the final dashboard may prefer an explicit text label. Agree on the convention before asking for changes across several tabs. If the rate feeds a chart, inspect that chart in both cases. A line that drops to zero can suggest a decline in performance during a month when there was no traffic to measure.

## Common Problems

### The listing opens but Excel shows nothing

Check whether the marketplace and workbook use the same Microsoft identity. Reopen Excel after installation and look in the list of available add-ins. If your company manages distribution, confirm that your account belongs to the assigned group. Include your platform and exact build when reporting the issue.

### The panel appears but asks for access

Look at the Claude account or provider selected during sign in. An active subscription under a different email may explain the prompt. A company deployment may use an approved gateway with a different selection of models.

### The result looks wrong

Check whether numeric cells contain text, whether the range includes an old total and whether the answer refers to the intended sheet. If the display rounds 2.8% to 3%, increase the visible decimal places before changing the formula.

## What Does Not Work

Reinstalling the same add-in repeatedly will not grant a missing entitlement. Likewise, installing an unrelated tool with a similar name can send workbook contents to another provider. Return to the official listing.

A request to “fix everything” gives you no useful way to review edits. Start with a named sheet, one output range and an expected answer. Expand the task only when you can explain what changed.

## Safety and Limitations

Use files from people you trust. A workbook can contain text intended to steer an AI assistant, including in areas outside your current view. Treat unexpected requests to share data or open links as a reason to pause.

For a real report, keep the source file, record the requested changes and compare totals before distribution. Pay particular attention to hidden rows, filters, currency units and references to other workbooks. Ask the person who owns the metric to confirm the definition. A successful installation can establish that Claude reads Excel. Only that final review can establish whether the result belongs in your report.

## Key Takeaways

- Use the official Claude for Microsoft 365 listing to install the Excel add-in.
- Check your Excel build and Claude access separately if the panel fails to open.
- Test one formula on fictional data before letting Claude edit a working file.

## Related Reading

- [How to Add Claude to Google Sheets and Check Its Formulas](/articles/how-to-add-claude-to-google-sheets/)
- [AI Spreadsheet Analysis: Check Results Before Sharing](/articles/ai-spreadsheet-analysis-verify-before-sharing/)

## FAQ

### Is Claude for Excel included in my Microsoft subscription?

Microsoft access lets you use the relevant Excel environment. Anthropic lists the integration on paid Claude plans. Some organizations supply access through an approved platform instead.

### Can I use Excel in a browser?

Yes. Anthropic lists Excel on the web as a supported option. Sign in to the Microsoft account that has access to the add-in and open a test workbook.

### Where is the add-in on a Mac?

Check Tools and then Add-ins in Excel. If Claude is missing, confirm your Excel and macOS versions and whether your organization assigned the integration to your account.

### Can Claude explain formulas across sheets?

It can trace calculations and cite cells. Ask it to name each sheet and reference, then follow the links to check that it used the correct period and inputs.

### Do I need to paste an API key into a worksheet?

No. The standard installation uses a Claude sign in through the add-in. An organization may provide a managed connection. Never place credentials in cells or workbook comments.

### What should I do if Claude edits the wrong cells?

Stop further edits, compare the file with your saved copy and recover the original values or formulas. Repeat the task on a duplicate with a smaller target range.
