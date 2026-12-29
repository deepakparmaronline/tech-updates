---
date: '2026-12-29'
category: n8n
featuredImage: /images/connect-google-sheets-to-n8n.webp
featuredImageAlt: "n8n + Google Sheets. Check for duplicate rows. Green cards with a red clip sit beside a laptop."
title: How to Connect Google Sheets to n8n and Check for Duplicates
description: Set up Google Sheets credentials in n8n, read a test row and check a repeat write. Use a tested JavaScript guard to catch bad order IDs before they reach Sheets.
tags:
- n8n
- Google Sheets
- OAuth
- Order tracking
keyTakeaways:
- Read a known row before giving a workflow real data to write.
- Use an order ID to match an order. A customer can place two orders with the same email.
- Check for duplicate IDs in each incoming batch as well as testing what happens on a second run.
editorialContribution: A repeatable order update exercise plus an eight-case JavaScript test separates bad incoming IDs from repeated writes and customer email collisions.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 5 min read
---

Add a **Google Sheets** node to n8n, create a Google Sheets credential, then choose the spreadsheet under **Document** and the tab under **Sheet**. Start with **Get Row(s)** so you can check the connection without changing a cell.

Before switching to writes, decide what one row means. If the same customer orders twice, matching on email can quietly replace their first order. A workflow can finish successfully and still leave you with the wrong sales count.

## Make a small sheet you can afford to get wrong

Create a private test spreadsheet with a tab named Orders. Put these three headers in the first row and one sample order underneath. Format the order ID column as plain text.

| order_id | email | status |
| --- | --- | --- |
| ORD-0007 | sam@example.com | packed |

In a new [n8n workflow](/articles/what-is-an-n8n-workflow/), add a Manual Trigger and connect it to the Google Sheets node. Leave the workflow unpublished while you test.

**On n8n Cloud**, open the credential selector and create a Google Sheets OAuth2 credential. With managed OAuth, select **Sign in with Google** and choose the account that owns the test sheet. Review the access requested. You can skip creating your own Google Cloud project for this route.

**For self hosting with custom OAuth**, follow [n8n's Google credential setup](https://docs.n8n.io/integrations/builtin/credentials/google/oauth-single-service/). Enable both the Google Sheets API and Google Drive API in your project. Configure the consent screen and create a Web application OAuth client. Copy the OAuth Redirect URL shown by n8n exactly into the client's authorized redirect URIs. Enter the client ID and secret in the credential form and sign in. Keep secrets out of the sheet and Code node.

Select **Sheet Within Document**, then **Get Row(s)**. Choose the document and Orders tab. Execute the step. Look for `ORD-0007` and `packed` together in the output. An empty result is a reason to check the selected tab and filters before writing. If the list is empty, try selecting the document by URL with the same signed-in account. A URL cannot grant missing access.

## Try three writes with the same email address

Keep the read step for checking your work. In a separate test workflow, connect Manual Trigger to Edit Fields, then to a Google Sheets node using the same credential and tab. In Edit Fields, create the three string fields from the example. Use `sam@example.com` throughout.

Choose **Append or Update Row**. Set **Column to Match On** to `order_id` and map each column to its incoming field. With manual mapping, the value for order_id is the expression `{{ $json.order_id }}`. Use the corresponding email and status fields for the other columns.

Run the following cases one at a time. These are the expected results based on [the Sheets node operations](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/sheet-operations/). Check the actual cells after every run.

| Incoming ID | Status | Expected data rows, excluding headers |
| --- | --- | --- |
| ORD-0007 | shipped | One. The original order now says shipped. |
| ORD-0007 | shipped | Still one after replaying the same event. |
| ORD-0008 | packed | Two. The first order still says shipped. |

If the second run adds a row, check for **Append Row** and for spaces in the ID. If the third changes the first order, inspect the match column. If the read succeeds but the write fails, check whether that account can edit the test range.

## Catch two versions of one order in a single batch

Replaying a workflow won't reveal what happens when the source sends two conflicting updates together. For a feed that promises one current record per order, put this JavaScript in a [Code node](https://docs.n8n.io/code/code-node/) before the write. Select **Run Once for All Items** and keep the default stop-on-error behavior.

The example uses a strict house rule. Each order must have the prefix ORD followed by a hyphen and four digits. Change the pattern to match your own source.

```javascript
const rows = $input.all()
const seen = new Map()

for (const [i, item] of rows.entries()) {
  const id = item.json.order_id
  if (typeof id !== 'string' || !/^ORD-[0-9]{4}$/.test(id)) {
    throw new Error('Invalid order_id at item ' + (i + 1))
  }
  if (seen.has(id)) {
    throw new Error('Duplicate at items ' + seen.get(id) + ' and ' + (i + 1))
  }
  seen.set(id, i + 1)
}
return rows
```

On December 29, 2026, we ran this code in Node.js 24.24.0 with a local stand-in for [n8n's input method](https://docs.n8n.io/code/builtin/current-node-input/). A single valid ID and a pair of distinct IDs passed unchanged. The code rejected a repeated ID, an empty string, a number, a trailing space, a missing field and a lowercase prefix. The duplicate message identified items 1 and 2. We tested the JavaScript locally. We didn't connect a Google account or run the workflow on n8n.

The check sees only the current batch. Inspect the existing sheet for repeated IDs before going live. Two simultaneous executions can also race. If you must guarantee unique orders, enforce that rule in the system holding your orders and use Sheets for reporting.

If your sheet is a history of every status change, two rows for one order may be exactly right. Give each event its own stable ID and match on that instead. Otherwise your next successful update will erase the history you meant to keep.
