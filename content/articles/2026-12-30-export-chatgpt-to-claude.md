---
date: '2026-12-30'
category: Claude
featuredImage: /images/export-chatgpt-to-claude.webp
featuredImageAlt: "ChatGPT to Claude. Bring only the chats you need. A USB drive rests on a document envelope on a navy desk."
title: How to Export ChatGPT to Claude and Find the Right Chat
description: Keep a searchable ChatGPT backup, find duplicate chat titles with a tested local Python script, and move selected decisions and preferences into Claude.
tags:
- Claude
- ChatGPT
- Data export
- Claude memory
- Python
keyTakeaways:
- The ChatGPT export gives you a searchable archive. Claude's memory import takes selected context and preferences.
- Check the final decision in the original thread before continuing work in Claude. Two chats can have identical names.
- The optional Python script searches titles locally and flags entries it cannot read.
editorialContribution: A tested local Python title finder preserves duplicate matches across export files, paired with a decision check for transferring one active chat.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 5 min read
---

You can export your ChatGPT history, keep it on your computer and bring selected parts into Claude. Claude's memory import won't recreate your old ChatGPT sidebar. If you have one unfinished conversation open, you can continue the work today by copying the decisions that still apply into a new Claude chat.

The tricky part comes when you find two chats called “Autumn launch.” One ends with a perfectly good draft for Friday. The other moves the launch to Tuesday. Which one should Claude use?

## Move the decision first

Start with the last message where someone with authority confirmed a change. Check any dates against the approved brief. A confident summary from either assistant can miss a correction buried halfway through a conversation.

For example, suppose a team approved a new launch date but never signed off on a discount. Here is the entire handoff I'd put in a new Claude chat.

> We're drafting a customer email for the autumn release. The approved launch is Tuesday, October 12, 2027. An earlier draft said Friday, October 8. Discard that date. A 15% discount was discussed but never approved. Before writing the email, tell me which date you will use, what you will omit and which details still need an answer.

The reply should keep Tuesday and leave the discount out. It should ask for a send time if it needs one. If it reintroduces Friday, correct the brief while it's still short. Copy a small approved passage for tone if you need it. Leave out client names, private links and unrelated messages.

## Search a ChatGPT export on your computer

For a conversation you can't easily find, use [OpenAI's export instructions](https://help.openai.com/en/articles/7260999-exporting-your-chatgpt-history-and-data). On ChatGPT's website, open your profile, then Settings and Data Controls. Under Export data, choose Export and confirm. This route is for eligible personal accounts. Business and Enterprise users should check with their workspace administrator.

Allow up to seven days for delivery. The download link expires 24 hours after receipt. Sign in to the requesting account, download the ZIP and extract it into a private folder.

Open the included `index.html` in your browser. Click **Choose folder** and select the extracted folder. OpenAI says the viewer works locally. Search for an unusual phrase such as “discount approval” and check each matching conversation. Older exports can have `chat.html` instead.

## When several files contain the same chat title

[OpenAI's guide to moving data between ChatGPT accounts](https://help.openai.com/en/articles/9106926-transfer-exported-conversations-between-chatgpt-accounts) describes a file called `conversations.json` or numbered files in large exports. Its upload instructions apply to ChatGPT. For the move to Claude, you can use the file names to narrow your search locally.

This optional script lists every matching title, including repeats, with its file and position. It expects each matching JSON file to contain a list of records with a text field called `title`. That's an assumption you can check against your copy. If the layout differs, use the viewer.

Save this as `find_chats.py` outside the extracted folder.

```python
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
term = input("Title fragment: ").strip().casefold()
if not term:
    sys.exit("Enter a title fragment")
files = sorted(root.rglob("conversations*.json"))
if not files:
    sys.exit("No conversation files found")
hits = skipped = 0
for path in files:
    try:
        chats = json.loads(path.read_text(encoding="utf-8-sig"))
    except (ValueError, OSError):
        print("Unreadable:", path.name)
        skipped += 1
        continue
    if not isinstance(chats, list):
        print("Unexpected structure:", path.name)
        skipped += 1
        continue
    for pos, chat in enumerate(chats, 1):
        title = chat.get("title") if isinstance(chat, dict) else None
        if not isinstance(title, str):
            skipped += 1
        elif term in title.casefold():
            print(path.relative_to(root), pos, repr(title))
            hits += 1
print("Matches:", hits, "Skipped files or entries:", skipped)
```

Open a terminal where you saved the script and run `python3 find_chats.py "/path/to/extracted-folder"`, replacing the path with yours. On Windows you can use `py` in place of `python3`. Enter a few words from the title when prompted. Each file needs to fit in memory. Keep the terminal output private because even a title can identify a client.

### What the local test found

On December 30, 2026, we ran the script on Linux with Python 3.12.16 and three synthetic files. Searching for `launch` returned these matches.

| File | Position starting at 1 | Title |
| --- | --- | --- |
| conversations-001.json | 1 | Autumn launch |
| conversations-002.json | 1 | Autumn launch |
| conversations-002.json | 2 | LAUNCH review |

The script skipped one null title and one file containing an object instead of a list. A search for `xyz` found nothing and still reported both skips. Blank input stopped the search. We tested the script on sample data only. We didn't migrate a live account.

The position is local to each file. It tells you neither the date nor which version was approved. A zero result says nothing about words inside messages. Return to the viewer and compare the actual decisions before copying anything.

## What belongs in Claude memory?

A standing preference like “Use day, month and year in customer emails” may be worth carrying across projects. The launch date belongs in the project conversation.

On Claude web or Desktop, open **Settings**, then **Your Claude** or **Memory**, and select **Import**. Paste only the preferences you've reviewed and choose **Add to memory**. Open the saved memory to see what stuck. [Anthropic describes the import as experimental](https://support.claude.com/en/articles/12123587-import-and-export-your-memory-from-claude) and lists exceptions for legacy configurations.

For a preference that keeps disappearing, check [how Claude memory works across conversations](/articles/does-claude-have-memory/). Keep your original archive until you've verified the work you need can be recovered from it.
