---
title: "How to Add Claude to Google Sheets and Check Its Formulas"
description: "Install Claude in Google Sheets, open the sidebar, fix a blocked Marketplace install and check a formula on sample data before editing a shared report."
category: "Claude"
author: "Tech Updates"
date: "2026-12-17"
readingTime: "8 min read"
featuredImage: "/images/how-to-add-claude-to-google-sheets.webp"
featuredImageAlt: "Claude in Sheets. Set up the sidebar. A pencil on green graph paper."
tags: ["Claude","Google Sheets","Google Workspace"]
keyTakeaways: ["Install the official Claude add-on once for Sheets, Docs and Slides.","A supported Claude plan and permission to install Google Workspace apps are separate requirements.","Google records changes under your name, so review the affected cells before sharing the result."]
faqs: [{"question":"Can I add Claude to Google Sheets for free?","answer":"Anthropic lists the official Workspace beta for Pro, Max, Ultra, Team and Enterprise. A Google account with access to Sheets alone does not provide the required Claude subscription."},{"question":"Where is the Claude sidebar in Sheets?","answer":"Reload your spreadsheet after installation. Open Extensions, choose Claude and then Open Claude. Sign in through the panel that appears next to the spreadsheet."},{"question":"Do I need to create an API key?","answer":"The official Workspace setup asks you to sign in to Claude. A separate script or another publisher's extension may have its own requirements."},{"question":"Can Claude edit a formula directly?","answer":"Yes. Give it the exact tab and range, specify which input cells to leave alone and check the resulting formula in the formula bar."},{"question":"Why can a colleague install Claude when I cannot?","answer":"A Workspace administrator can deploy apps to particular groups or organizational units. Ask whether the policy covers your account and whether you need a managed installation."},{"question":"Can I undo a change Claude made?","answer":"Use Undo for a recent change. For a larger correction, inspect version history and check for edits from other contributors before restoring a previous version."}]
---

## Short Answer

To add Claude to Google Sheets, install **Claude for Google Workspace** from Google Workspace Marketplace. Reload your spreadsheet and choose **Extensions > Claude > Open Claude**. Review the requested permissions and sign in to your Claude account in the sidebar.

Anthropic currently offers the beta on Pro, Max, Ultra, Team and Enterprise plans. If Google says your administrator blocked the application, the person who manages your Workspace must allow or install it. Buying another Claude subscription will not change that setting.

## What the Question Really Means

There are two ways to work with the same spreadsheet. One begins with a file already open in Google Sheets. You select a range, open the sidebar and ask about the cells in front of you. This is the route to choose when you want to follow a formula as it changes.

The other begins in a conversation on Claude. You connect Google Sheets there and ask Claude to create or edit a spreadsheet from the conversation. [Anthropic's Workspace announcement](https://claude.com/changelog/claude-for-google-workspace-beta) describes both options. Enabling a connector in a Claude chat can leave the Extensions menu in Sheets exactly as it was.

Some search results also advertise custom formulas that call an AI service from inside a cell. If your goal is to explain a monthly report, start with the official sidebar. An example that asks you to paste a key into a script is describing a different setup.

The clearest sign of a successful installation is the ability to open the sidebar in the right spreadsheet, ask about a specific cell and receive an answer that matches its contents.

## How It Works

Two accounts take part in the setup. Your Google account determines which files you can open and whether Marketplace will let you install the app. Your Claude account provides the subscription used in the sidebar.

An analyst might have a personal Google account in one browser tab and a company spreadsheet in another. Installing the extension under the personal profile would explain why the analyst sees Claude in a blank spreadsheet at home but cannot find it in the work report.

[Anthropic's installation guide](https://support.claude.com/en/articles/16951679-use-claude-in-google-docs-sheets-and-slides) says a single installation covers Docs, Sheets and Slides. It also describes how Google records direct edits under the signed in user's name. A teammate reviewing the history may see your name next to a formula that Claude entered.

That detail matters for reviews. If you ask for a large update, note the range and the time in your handoff to the reviewer. They can then identify the relevant changes without reading through every edit in the workbook.

## Practical Steps

### Install under the right profile

Start in the spreadsheet you intend to use. Check the account picture in the upper corner and note which Google account opened the file. Follow the Marketplace link in Anthropic's installation guide and verify the listing before selecting Install.

Choose that same Google account, continue and read the permissions. If your organization already installed Claude for you, skip the installation and reload the file. Look under Extensions for Claude, then open the sidebar.

Complete the sign in with your approved Claude account. Other connectors are optional for this exercise. Leave them off while you check the basic connection to Sheets.

### Start with a question that changes nothing

Create a practice spreadsheet with a tab called Campaigns. Put these headings in row one. Enter the first three columns as numbers or text and leave the fourth column empty below its heading.

| Campaign | Clicks | Impressions | CTR |
| --- | --- | --- | --- |
| Spring | 12 | 300 | |
| Summer | 0 | 250 | |
| Winter | 3 | 0 | |
| Autumn | 5 | 50 | |

Select A1 through D5. Ask Claude to identify which fields would be needed for click through rate and flag any row that needs investigation. Tell it to explain the calculation without editing the file.

The Winter row deserves attention. Three clicks with zero impressions could indicate a mismatch between the two exports. A blank rate lets you preserve that question. Summer has valid impressions and no clicks, so its rate is zero.

### Request one limited edit

Try this instruction after reviewing the explanation.

> On Campaigns, write formulas only in D2 through D5. Divide clicks by impressions. Leave the rate blank when impressions are zero or missing. Format results as percentages. Keep the input columns and the row order unchanged.

One possible formula for D2 in a sheet using commas as separators is `=IF(C2>0,B2/C2,"")`. For this practice set, check that Spring displays 4 percent, Summer shows 0 percent, Winter stays blank and Autumn shows 10 percent.

Click the bottom cell and inspect its references. If the last row still divides B2 by C2, the result will follow Spring even though it belongs to Autumn. A quick way to check is to change the Autumn clicks from five to six in the practice file. Only that row should move to 12 percent. Restore the original input afterward.

### Check the total separately

A summary row introduces a different problem. The average of the three valid percentages gives equal weight to campaigns with 300, 250 and 50 impressions. For the combined rate, use the sums of clicks and impressions from the same valid rows.

Here the valid rows have 17 clicks and 600 impressions, or about 2.83 percent. Including the three unexplained clicks raises the result to about 3.33 percent. Ask whoever supplied the data to resolve the mismatch before publishing a final figure.

## Common Problems

### The installation button is unavailable

Read the exact message. If Google names an administrator restriction, send the official listing and the intended use to your Workspace administrator. They can allow the app for individual installation or deploy it to an approved group.

A useful request explains that you want to review formulas in a practice workbook, names the team that needs access and identifies the type of data involved. That gives the administrator a narrower decision than a request to allow every Marketplace app.

### Claude appears in one spreadsheet but not another

Reload any tabs that were open during installation. Confirm the Google account and check whether you can edit the second file. Try a new native Google Sheet in the same profile. If the sidebar works there, investigate the original file and its permissions before reinstalling.

### The result looks right but stops updating

Select a calculated cell. A percentage typed directly into the cell will look convincing until the source data changes. Ask for formulas with relative references and repeat the one row change from the exercise. Also inspect filtered rows and any totals below the requested range.

## What Does Not Work

Selecting a column can point Claude toward the intended work. Treating that selection as a guarantee that the rest of the file is private would be a mistake. The add-on works with the open file. Use a separate workbook containing only material you are allowed to process.

A broad request to clean everything can introduce another avoidable error. Postal codes, invoice references and product numbers may look numeric but need their leading zeros. Name the columns that must remain text and keep an untouched reference copy.

## Safety and Limitations

Use invented rows for the first test. Before opening a real client file with the add-on, confirm that the organization permits the relevant data and account combination. Remove unnecessary personal details from the working copy.

If collaborators are active, agree on a short review window or work in a copy. Restoring an entire spreadsheet can undo a colleague's changes along with the formula you meant to repair. For a small mistake, recovering just the affected cells from a previous version may be less disruptive.

Finish by identifying the cells that changed, the calculation you checked manually and any exceptions still awaiting a decision. Those three details help the next person understand what the report can safely support.

## Key Takeaways

- Install the official Claude add-on once for Sheets, Docs and Slides.
- A supported Claude plan and permission to install Google Workspace apps are separate requirements.
- Google records changes under your name, so review the affected cells before sharing the result.

## Related Reading

- [AI Spreadsheet Analysis: Check Results Before Sharing](/articles/ai-spreadsheet-analysis-verify-before-sharing/)
- [How to Use Claude: A Practical Beginner's Guide](/articles/how-to-use-claude/)

## FAQ

### Can I add Claude to Google Sheets for free?

Anthropic lists the official Workspace beta for Pro, Max, Ultra, Team and Enterprise. A Google account with access to Sheets alone does not provide the required Claude subscription.

### Where is the Claude sidebar in Sheets?

Reload your spreadsheet after installation. Open Extensions, choose Claude and then Open Claude. Sign in through the panel that appears next to the spreadsheet.

### Do I need to create an API key?

The official Workspace setup asks you to sign in to Claude. A separate script or another publisher's extension may have its own requirements.

### Can Claude edit a formula directly?

Yes. Give it the exact tab and range, specify which input cells to leave alone and check the resulting formula in the formula bar.

### Why can a colleague install Claude when I cannot?

A Workspace administrator can deploy apps to particular groups or organizational units. Ask whether the policy covers your account and whether you need a managed installation.

### Can I undo a change Claude made?

Use Undo for a recent change. For a larger correction, inspect version history and check for edits from other contributors before restoring a previous version.
