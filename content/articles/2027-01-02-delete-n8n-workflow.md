---
date: '2027-01-02'
category: n8n
featuredImage: /images/delete-n8n-workflow.webp
featuredImageAlt: "Delete an n8n workflow. Check what still depends on it. Two folders with a red clip on a dark desk."
title: How to Delete an n8n Workflow and Check What Calls It
description: Find the missing Delete option, check exported workflows for references with a local Python script and understand what you can recover after archiving.
tags:
- n8n
- Workflow management
- Python
- Automation
keyTakeaways:
- Archive the workflow first to reveal the permanent delete option. Permanent deletion removes its execution history too.
- Look for callers before archiving a shared workflow. Its own canvas only tells part of the story.
- The local check finds literal IDs in exported parameters. Review matches and unresolved references by hand.
editorialContribution: A read only Python check on five synthetic examples shows both a misleading text match and a dynamic reference that a literal search misses.
editorialFormat: flexible
author: Deepak Parmar
faqs: []
readingTime: 5 min read
---

If your n8n menu shows **Archive** and no **Delete**, you're in the right place. Archive the workflow, open the filter on the Workflows overview and turn on **Show archived workflows**. Open the three dots beside the archived item, choose **Delete** and confirm. [n8n's deletion guide](https://support.n8n.io/article/how-to-delete-a-workflow) also describes a **Delete permanently** shortcut in the notification immediately after archiving.

Pause before that first click if other people use this instance. Permanent deletion removes the execution history along with the workflow. And a workflow with no schedule of its own might be the one every other job calls.

## The workflow that looks idle

Imagine two workflows named “Normalize addresses.” One is an old experiment. The other receives customer addresses from a nightly dispatch job and returns a consistent postal code. The two canvases look almost identical. Which one can go?

Start at the caller. Open the dispatch workflow and inspect its **Execute Sub-workflow** node. If it uses a workflow from the database, compare the selected target with the workflow you intend to retire. As the [node documentation](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.executeworkflow/) explains, the workflow ID is in its URL after `/workflow/`. Copy just that ID, leaving off any query string.

Write down the instance, project, name and ID together. A similarly named copy in a test workspace proves little about the live job. If all you wanted was to skip one step while troubleshooting, consider [disabling a branch](/articles/disable-branch-n8n-workflow/) instead.

## Check a folder of possible callers

For a handful of workflows, opening each node is usually quickest. For a larger set, use the workflow menu in the canvas header and select **Export JSON**. Keep a separate export of the workflow being retired. Put the suspected callers in a folder called `exports`, one workflow per JSON file. Include other projects where you have permission. Ask the relevant owner to check anything you cannot see.

Keep these files private. [n8n's export instructions](https://docs.n8n.io/workflows/export-import/) warn that the files may contain credential names and IDs. A node built from a curl command can even contain authentication headers. Use a local folder outside shared storage.

Save the following as `check_calls.py` next to the folder. Run `python check_calls.py` from that directory with Python 3 and enter the target ID. The script reads files without contacting n8n or printing parameter values.

```python
import json
from pathlib import Path

target = input("Workflow ID: ").strip()
if not target:
    raise SystemExit("Missing ID")
files = sorted(Path("exports").glob("*.json"))
if not files:
    raise SystemExit("No exports found")

def contains(item):
    if isinstance(item, dict):
        return any(contains(v) for v in item.values())
    if isinstance(item, list):
        return any(contains(v) for v in item)
    return isinstance(item, str) and target in item

for file in files:
    try:
        data = json.loads(file.read_text(encoding="utf-8-sig"))
        nodes = data["nodes"]
        if not isinstance(nodes, list):
            raise TypeError
        hits = [i for i, node in enumerate(nodes, 1)
                if contains(node["parameters"])]
        print(file.name, "review nodes" if hits else "no literal", hits)
    except (OSError, ValueError, KeyError, TypeError):
        print(file.name, "unchecked")
```

The numbers count from one in the exported nodes array. They don't describe positions on the canvas. Open the matching export locally, identify the node by name, then inspect its current configuration in n8n.

## What a match actually means

On January 2, 2027, we ran the script on Linux with Python 3.12.16 against five small synthetic files. The target was `demo72`. You can reproduce the first case by saving this one line as `exports/direct.json`.

```json
{"nodes":[{"parameters":{"workflowId":{"value":"demo72"}}}]}
```

This is a sample for the scanner, not an importable workflow. Here is what the five checks returned.

| Contents | Output after filename | What to do |
| --- | --- | --- |
| ID inside a nested value | review nodes [1] | Check the selected workflow in the editor |
| A plain text note mentioning demo72 | review nodes [1] | Read the field before treating it as a call |
| Expression using a value from incoming data | no literal [] | Trace where the incoming value is set |
| Only demo18 in the parameters | no literal [] | Continue checking other callers |
| Broken JSON | unchecked | Export a fresh copy |

The text note is why a match isn't a dependency count. Even a longer ID containing the same characters will match. The expression is the more important warning. An ID supplied at runtime can be absent from the file. The script checks string values in node parameters only. It cannot rule out outside services calling a webhook, workflow settings pointing to an error handler or jobs missing from your exports.

## Decide what to keep before you confirm

If the dispatch job still points to the target, have its owner switch to a tested replacement first. Run a harmless example in an isolated test setup and compare the returned postal code and field names. A job can finish successfully while returning an empty address to the next step.

If nobody can establish ownership or you need the execution records, leave the workflow in place until that question is settled. A JSON export of the definition won't preserve the run history.

Already archived the wrong one? Filter for archived workflows and choose **Unarchive** on that item. Recheck the caller and intended operating state. After permanent deletion, that option is gone. [n8n's recovery guidance](https://support.n8n.io/article/i-accidentally-deleted-my-workflow) points to backups made before the deletion. Check what the backup actually contains before planning a restore. We tested the file scan only and did not delete a live workflow.
