---
title: "What Is an n8n Workflow? A First Example With No API Key"
description: "Learn what an n8n workflow does by routing sample requests through a trigger, fields and an If node. Check each result before connecting a real account."
category: "n8n"
author: "Tech Updates"
date: "2026-12-24"
readingTime: "9 min read"
featuredImage: "/images/what-is-an-n8n-workflow.webp"
featuredImageAlt: "n8n Workflows. Triggers and actions. Three upright wooden dominoes in a row."
tags: ["n8n","Workflow automation","Triggers","Data mapping"]
keyTakeaways: ["A workflow defines the steps and an execution is one run of those steps.","Inspect the data entering a decision before fixing the branch that follows it.","A saved draft and the version handling live events can differ."]
faqs: [{"question":"Does an n8n workflow need AI?","answer":"No. A rule such as routing a request by department works with a simple condition. Add a model only when a step needs an interpretation you cannot express reliably as a rule."},{"question":"What is a node in n8n?","answer":"A node is a unit of work on the canvas. It can start a run, change the data, make a decision or communicate with another application."},{"question":"Do I need an API key to learn n8n?","answer":"You need access to an n8n instance. The manual trigger, field editing and decision steps in this exercise work without connecting an external service."},{"question":"Can one workflow have several outcomes?","answer":"Yes. A decision can send different records along different paths. Each path can prepare a different result or call a different application."},{"question":"Why does my workflow work manually but never run by itself?","answer":"Check the starting node. A manual trigger waits for you. Automatic runs need an appropriate event or schedule and a published version with that trigger configured."},{"question":"What should I check after a failed execution?","answer":"Find the first node whose output differs from what you expected. Look at its input, the field names and any external action that may already have succeeded before running it again."}]
---

## Short Answer

An n8n workflow is a set of connected steps that automates a process. A trigger starts it, each step handles some data and the connections show where the result goes next. For example, a workflow can read a support request, check the department and prepare a note for the right team.

You can learn the idea without connecting email or paying for an AI model. Start with a made up request and watch how one change sends it down a different path.

## What the Question Really Means

Think about a shared inbox. Every morning someone opens each request, finds the order reference and decides whether billing or delivery should handle it. They copy the reference into a list and mark unusual requests for review.

That person follows a procedure. The workflow turns the repeatable parts into steps a computer can follow. The most important work happens before opening the editor. You need to decide what counts as a billing request, where the information comes from and what should happen when a field is missing.

The [n8n workflow overview](https://docs.n8n.io/workflows/) describes the connected steps as nodes. You can think of the canvas as a map of the procedure. An execution is a particular trip through that map. If five requests arrive separately, you may see five executions of the same workflow.

That distinction helps when someone reports a problem. “The workflow is broken” gives you a large area to search. “The request with reference A17 reached the wrong team yesterday” gives you a particular input and result to compare.

## How It Works

### The trigger provides a starting point

A trigger answers the question of when to begin. A schedule can start a morning report. A form submission can start a request review. During practice, a manual trigger lets you decide exactly when a run begins.

The [node documentation](https://docs.n8n.io/workflows/components/nodes/) explains how to select the starting step and check which events an app supports. Some integrations offer actions without a matching trigger. Being able to create a record in an app does not guarantee that the same integration can listen for changes.

### Data gives the steps something to work on

A request might contain a reference, department and message. The next node can read those fields, create new ones or choose which to keep. The [n8n guide to working with data](https://docs.n8n.io/data/) explains how to inspect the information at each stage.

Imagine a small card traveling between desks. If one desk copies only the department onto a new card, the next person may have no reference to match to an order. An automated workflow can lose information in exactly that way. Inspect the output immediately after any step that changes fields.

### A condition chooses the path

An If node evaluates a condition. In this example it asks whether the department equals billing. The true path prepares a billing note. The false path sends the request for review.

The second path deserves attention. A department that fails the billing check could be delivery, a misspelling or an empty value. Calling that entire group delivery would silently turn missing information into an assignment.

## Practical Steps

### Create one example request

Open a new workflow in your n8n editor. Give it a recognizable name such as Practice request routing. Choose Add first step and select the manual trigger. Keep this exercise separate from any workflow connected to a real inbox.

Add an Edit Fields node after the trigger. In manual mapping, create two string fields. Name the first `reference` and give it the value `A17`. Name the second `department` and give it the value `billing`. Use fixed values for this first pass.

Run the workflow manually and open the field node. Check that the output contains both values in the same record. A JSON view should show an object like this within the output.

```json
{
  "reference": "A17",
  "department": "billing"
}
```

If you see quotation marks inside the value itself, check whether you copied JSON punctuation into an ordinary text field. The editor supplies the formatting when it displays the record.

### Add a decision

Connect an If node to the field node. Choose a string comparison. Drag the incoming department field into the first value or use the expression `{{ $json.department }}`. Choose the equality condition and enter the fixed text `billing` as the comparison value.

Run the workflow. Open the If node and inspect the true and false outputs. The first should contain A17. With just this one input, the other path should have no item to handle.

### Make the result visible

Attach an Edit Fields node to the true output and name it Prepare billing note. Add a field named `route` with the value `Billing desk`. Keep the incoming fields in the output or map the reference explicitly so you can trace the result.

On the false output, add a separate Edit Fields node called Prepare review note. Set its route to `Needs review`. Preserve the reference here as well. You now have two possible outcomes and no outgoing messages.

### Change the input and predict the result

Before each run, write down which branch you expect. Change the values in the original field node and run the whole example again.

| Reference | Department value | Expected route | Reason |
| --- | --- | --- | --- |
| A17 | billing | Billing desk | Exact match |
| A18 | delivery | Needs review | A different department |
| A19 | billling | Needs review | An extra letter |
| A20 | Empty string | Needs review | No department supplied |

Read the final reference as well as the route. A correct label attached to yesterday's order is still a wrong result. If the reference stays A17, look for a fixed value in the last node where you meant to map the current input.

### Decide whether to publish

The manual exercise can stay in draft. For a real process, replace the sample input with a permitted trigger and map the incoming data. Test against a separate destination where a mistake cannot reach customers.

[n8n's saving and publishing guide](https://docs.n8n.io/workflows/publish/) explains that the editor saves changes automatically while production uses a published version. Check the published version after changing an important rule. A successful run in the editor tells you about the version you just tested.

For a first production check, arrange one expected submission and write down its reference. Confirm that exactly one record appears at the destination before expanding the workflow to the rest of the team.

## Common Problems

### Every request takes the false path

Open the first value in the condition. If you typed the word department as fixed text, the node compares that word with billing on every run. Use the incoming field instead. Check for spaces and spelling differences in the actual value.

### A later step has an empty reference

Compare the output just before and after each Edit Fields node. Find where the reference disappears. Carry over the required field explicitly instead of passing every field from the original submission.

### A test shows an old record

Check the selected execution and look for pinned sample data. Compare the reference with the one you entered most recently. A familiar record can make a fresh change look ineffective.

## What Does Not Work

Adding a wait after a faulty condition leaves the condition unchanged. Adding an AI step to guess a missing department may make a routing error harder to explain. Keep uncertain requests visible until you know how staff actually resolve them.

A green execution alone also tells you little about the destination. A workflow can successfully prepare the wrong note. Define success using a reference, the intended recipient and the expected number of results.

## Safety and Limitations

When you connect a real application, give the workflow only the access it needs. Use the credential controls provided by n8n and keep private keys out of sample fields and screenshots.

Before retrying a failed run, inspect the receiving service. A ticket may already exist even if the following step failed. Use the original request reference to find it. Decide whether the correct recovery is to update that ticket or resume the remaining work. That habit prevents a small interruption from producing several copies of the same customer request.

## Key Takeaways

- A workflow defines the steps and an execution is one run of those steps.
- Inspect the data entering a decision before fixing the branch that follows it.
- A saved draft and the version handling live events can differ.

## Related Reading

- [How to Install n8n Locally With Docker and Keep Your Data](/articles/install-n8n-locally/)
- [How to Disable One Branch in an n8n Workflow With If or Filter](/articles/disable-branch-n8n-workflow/)

## FAQ

### Does an n8n workflow need AI?

No. A rule such as routing a request by department works with a simple condition. Add a model only when a step needs an interpretation you cannot express reliably as a rule.

### What is a node in n8n?

A node is a unit of work on the canvas. It can start a run, change the data, make a decision or communicate with another application.

### Do I need an API key to learn n8n?

You need access to an n8n instance. The manual trigger, field editing and decision steps in this exercise work without connecting an external service.

### Can one workflow have several outcomes?

Yes. A decision can send different records along different paths. Each path can prepare a different result or call a different application.

### Why does my workflow work manually but never run by itself?

Check the starting node. A manual trigger waits for you. Automatic runs need an appropriate event or schedule and a published version with that trigger configured.

### What should I check after a failed execution?

Find the first node whose output differs from what you expected. Look at its input, the field names and any external action that may already have succeeded before running it again.
