---
title: Does Claude Have Unlimited Image Uploads? Plan a Photo Batch
description: Check Claude's file count and image dimensions, then see how to split 37 pairs of photos across chats without separating the front and back of each item.
category: Claude
author: Deepak Parmar
date: 2026-11-03
readingTime: 4 min read
featuredImage: /images/claude-image-upload-limits.svg
tags:
- Claude
- Image uploads
- File limits
- Claude projects
keyTakeaways:
- Anthropic lists up to 20 files per chat, including documents you attach alongside the pictures.
- A front and back photo pair uses two attachment slots. Reserve room for reference files before counting pairs.
- Project storage and account usage have separate limits.
faqs: []
updated: '2026-12-31'
editorialContribution: A worked plan keeps 37 pairs of product photos together across chats, accounts for repeated reference files and catches a missing half of a pair before analysis.
editorialFormat: flexible
---

No. Claude does not offer unlimited image uploads. [Anthropic's file upload guide](https://support.claude.com/en/articles/8241126-upload-files-to-claude) lists **up to 20 files per chat** and a maximum image size of **8,000 by 8,000 pixels**. A PDF attached to the same chat takes a file slot too. Sending another message in that conversation doesn't give you a fresh allowance of 20.

That matters when each item needs more than one photo. Say you have 37 products, each with a front photo and a back label. You also have a PDF showing which fields to extract and a reference image showing where the batch number appears.

## Why 74 photos can require five chats

Dividing 74 by 20 and rounding up gives four chats. That estimate leaves out the two reference files you want in every chat.

Start with 20 slots and subtract the two references. Divide the remaining 18 slots by two photos per product. You can now fit nine complete products in a fresh chat. Four such chats cover 36 products. The last one still needs both pictures.

| Chat | Product IDs | Photos | With both references |
| --- | --- | --- | --- |
| 1 | 01 to 09 | 18 | 20 files |
| 2 | 10 to 18 | 18 | 20 files |
| 3 | 19 to 27 | 18 | 20 files |
| 4 | 28 to 36 | 18 | 20 files |
| 5 | 37 | 2 | 4 files |

We checked the arithmetic in Python on December 31, 2026. This example uses hypothetical inventory. We didn't upload these files to Claude. The table describes the number of slots needed, with no guarantee that your account can process the entire job in one sitting.

Dropping just one reference leaves 19 slots. That's still nine intact pairs and one spare slot. If the instructions can be pasted as text and you genuinely don't need the sample photo, ten pairs fit. You could then use four chats with 10, 10, 10 and 7 products. Pasted instructions still add to conversation length.

## Catch the missing back label before Claude guesses

Name the files in pairs, such as `17-front.jpg` and `17-back.jpg`. Sort by name and compare the IDs before uploading. A folder can have the correct number of files and still be wrong. Two front shots of item 17 might have taken the place of its back label.

Try one pair first. Give Claude the expected ID and ask for a check before extraction.

> For each product ID, list which views you can identify. Flag missing, repeated or unreadable views. Keep the reference image out of the product list. Only copy a batch number if you can read it on that product's back label. Leave uncertain values blank.

Compare the answer with the actual label, especially leading zeros and similar characters such as O and 0. If the pilot works, count those two files against the first chat's allowance. Keep a separate list of completed IDs so a new chat never has to reconstruct the last batch from memory.

## Which limit stopped the upload?

**One photo fails in an empty chat.** Check its file type and dimensions. Anthropic lists JPEG, PNG, GIF and WebP. A narrow panorama measuring 9,000 by 1,200 pixels exceeds one dimension even if its file size is small. Export a resized copy and check that the smallest label remains legible.

**A file fits in chat but fails in project knowledge.** The same upload guide lists 500 MB per file for chats, with potentially lower limits for Enterprise organizations that check uploads. Project files have a separate 30 MB limit per file. A 35 MB file exceeds the project threshold even when the chat size rule would allow it. Other restrictions can still apply.

**The files attach but Claude reports a usage limit.** [Anthropic's usage guidance](https://support.claude.com/en/articles/9797557-usage-limit-best-practices) includes attachment size, conversation length, model choice and effort among the factors affecting usage. A new conversation may solve a file count problem while leaving the account limit unchanged. [Check your Claude usage](/articles/how-to-check-claude-limit-usage/) before preparing another batch.

One tempting shortcut is to put every image into a single PDF. Check the page count first. Anthropic says it processes only text for PDFs from 101 through 1,000 pages. For a catalog where the evidence is printed on a photographed label, losing the visual content defeats the purpose.
