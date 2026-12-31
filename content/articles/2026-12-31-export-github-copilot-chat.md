---
date: '2026-12-31'
category: GitHub Copilot
featuredImage: /images/export-github-copilot-chat.webp
featuredImageAlt: "Export Copilot Chat. Check the file before sharing. White cards with a blue clip sit beside a closed laptop."
title: How to Export GitHub Copilot Chat in VS Code and on the Web
description: Save a Copilot chat as JSON or Markdown, copy just the final answer in VS Code, and check a local export for project names before sharing it with a teammate.
tags:
- GitHub Copilot
- VS Code
- JSON
- Python
keyTakeaways:
- VS Code exports a session as JSON. GitHub.com offers both JSON and Markdown.
- Copy Final Response can save you from sharing intermediate steps when a colleague needs only the answer.
- A local check can spot a project name in a nested field. Always read the text you plan to send.
editorialContribution: A tested Python check counts matching keys and string values across nested JSON without displaying conversation contents, including an escaped spelling that a literal search misses.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 5 min read
---

In VS Code, open the GitHub Copilot conversation you want to keep, open the Command Palette and run **Chat: Export Chat**. Save the JSON file somewhere private. On GitHub.com, open the conversation, choose **Manage chat**, then **Export** and pick Markdown or JSON.

Before you send the result to someone else, ask what they need. A teammate trying to reproduce a build failure might need the exact error and the command that produced it. A reviewer asking for the final fix probably needs neither the discussion nor your local file paths.

## Get Markdown without converting a VS Code export

Open the session in the Chat view. Right click a message or the background of the conversation. The choices in [Microsoft's session history guide](https://code.visualstudio.com/docs/agents/run/sessions/session-history) copy different amounts of material.

| What you want to keep | Choose | What to look for before sharing |
| --- | --- | --- |
| The conclusion | Copy Final Response | Only the last Markdown section after the final tool call. Check whether it left out an important qualification. |
| A particular question or answer | Copy | The message can include intermediate thinking and tool calls. |
| The full exchange as text | Copy All | Earlier prompts, replies and tool calls can include unrelated work. |

Paste into a local text editor and save with a `.md` extension. Check that the opening and closing code fences survived. If the final answer says “use the second command above,” include the reviewed command itself so the recipient can follow the instructions.

For a separate archive, press **Ctrl+Shift+P** on Windows or Linux, or **Shift+Command+P** on macOS, and use the export command. Save outside the repository so the file won't appear among your changes. You don't need to enable session sync to save a single conversation. If you're looking at a terminal instead, switch to the [Copilot Chat view in VS Code](/articles/use-github-copilot-in-vs-code/) first.

On the web, [GitHub documents the two download formats](https://github.blog/changelog/2026-02-04-showing-tool-calls-and-other-improvements-to-copilot-chat-on-the-web/). Choose Markdown to read or edit the text. Pick JSON if you intend to inspect the data with code. The same file extension doesn't establish that both products use the same internal layout.

## A project name that plain text search can miss

Imagine an internal project called Orchard. You remove the name from the answer and search the raw JSON for the word. A tool result still includes the value `orch\u0061rd`. The six characters beginning with the backslash represent the letter “a” in JSON. A literal search for “orchard” misses that spelling.

The script below reads the JSON first. It checks every object key and string value, including those inside lists. It prints a count without printing the text it found. It doesn't assume the conversation lives under a particular field name.

Save it as `review_export.py` in a private working folder.

```python
import json
import sys
from pathlib import Path

def fields(value):
    if isinstance(value, dict):
        for key, item in value.items():
            yield key
            yield from fields(item)
    elif isinstance(value, list):
        for item in value:
            yield from fields(item)
    elif isinstance(value, str):
        yield value

try:
    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8-sig"))
except (OSError, ValueError, IndexError, RecursionError):
    sys.exit("Check the file path and JSON format.")
term = input("Review term: ").strip().casefold()
if not term:
    sys.exit("Enter a nonempty review term.")
hits = sum(term in text.casefold() for text in fields(data))
print("Matching keys or string values:", hits)
```

Put your JSON file alongside the script. From that folder run `python3 review_export.py chat.json`, replacing `chat.json` with the actual filename. On Windows you can use `py` instead of `python3`. Enter the project name when asked. Use a label you already know, never a password. The script reads the entire file into memory and leaves it unchanged.

### Try the check with a harmless file

Save this line as `example.json` and run the same command against it.

```json
{"prompt":"ORCHARD orchard","tools":[{"label":"orch\u0061rd"}],"orchard_id":42}
```

On December 31, 2026, the local test on Linux with Python 3.12.16 returned **3** for `orchard`. The prompt counted once despite containing the name twice. The nested label counted once after decoding. The key `orchard_id` supplied the third match. Searching for `pine` returned zero. An empty term and a file containing only an opening brace both produced an error message instead of a misleading zero.

The test used synthetic data. We didn't sign into a Copilot account or test a live export. The count covers strings and keys in the parsed data. It can't tell you about an image, a nickname, a term split between fields or a confidential detail you didn't think to search for.

## Hand over a decision someone can use

Keep the original private. In a separate document, describe the failure, the change and the evidence that would confirm it. For example, “The build ran in the parent folder. Run it from the folder containing package.json. Check that the test command now finds the project.” Label the result unverified if nobody reran it.

Read that document on its own before sending. If the next person can act on it without seeing the rest of the chat, keep the full export out of the ticket.
