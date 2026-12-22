---
title: "Which Tasks Suit Agentic AI? A Practical Selection Test"
description: "Learn which tasks suit agentic AI with a missing delivery example, a simple test for choosing tools and a way to compare results with a fixed workflow."
category: "AI Agents"
author: "Tech Updates"
date: "2026-12-22"
readingTime: "9 min read"
featuredImage: "/images/which-tasks-suit-agentic-ai.webp"
featuredImageAlt: "Choosing Tasks for AI Agents. When a fixed workflow falls short. A few paper case folders with colored index tabs and a pencil on a walnut table."
tags: ["AI agents","Task selection","Workflow design"]
keyTakeaways: ["An agent earns its place when new evidence changes which action to take next.","Start by comparing real cases that look alike but require different investigations.","Measure correct resolutions, review time and the cost of mistakes together."]
faqs: [{"question":"Is sorting email a good first agent task?","answer":"Sorting into known labels usually needs only a classifier. Investigating an email about an open case across several systems can justify an agent if the next lookup depends on what it finds."},{"question":"Can one task use rules and an agent?","answer":"Yes. A rule can check that a request has a valid order number, an agent can investigate discrepancies and another rule can reject any draft missing its evidence."},{"question":"Does a task need many steps to qualify?","answer":"Length alone tells you little. A hundred identical calculations can run in a spreadsheet. A short investigation can involve several genuinely different choices even when it takes only two lookups."},{"question":"What if the agent cannot find an answer?","answer":"Give it an explicit way to return an unresolved case. Require the evidence it checked, the missing fact and a question the next person can act on."},{"question":"Should an agent handle every exception?","answer":"Keep unfamiliar cases visible to a reviewer. A recurring exception with a clear resolution may deserve a small change to the ordinary workflow instead of ongoing model calls."},{"question":"What should a first pilot produce?","answer":"A private recommendation with links to the records that support it is a useful first output. It gives reviewers something concrete to check before any decision reaches a customer."}]
---

## Short Answer

Agentic AI is most appropriate for a task with a clear goal and a route that changes as evidence comes in. Investigating a missing delivery fits. Adding up the items on an invoice usually does not.

Try this quick test. Take two requests that start with the same sentence. Would an experienced colleague open different tools after seeing the first result? If so, write down why. That decision is where an agent might help.

## What the Question Really Means

A team can spend hours on a job that needs very little judgment. Consider a warehouse worker who downloads an order file, checks a column, looks up the shipping zone and sends a report to the same address every Friday. The work crosses several systems. A scheduled script could still describe every step in advance.

Now consider the message “The second box never arrived.” There may be one order with two tracking numbers, a replacement on a different order or an item that has yet to ship. The correct next question changes with the answer.

The useful unit to evaluate is the investigation inside the job. Making an agent responsible for all of customer service would also give it simple calculations, personal data and difficult decisions about compensation. Those activities deserve separate choices.

## How It Works

[Anthropic's guide to building agents](https://www.anthropic.com/research/building-effective-agents) distinguishes paths defined by developers from systems where a model decides how to use tools. [OpenAI's practical guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) highlights difficult decisions, hard to maintain rules and information buried in ordinary language. In practice you can use these clues to choose a small piece of work.

| Work in the delivery case | First approach to try | Reason |
| --- | --- | --- |
| Check whether the order exists | Database lookup | An exact identifier settles it |
| Extract the item mentioned in a message | One model request with a review option | The input varies and the output has a known shape |
| Trace a missing item across split shipments | Agent with restricted lookup tools | Each result can change the next source |
| Approve an unusual refund | Authorized reviewer | The decision commits money and may require an exception |

### Follow the evidence through two orders

For order A, the packing list assigns a lamp to parcel two. Its tracking record shows a future delivery date. A draft can explain the split and point to the second tracking record. The first parcel's delivery photo would add little.

For order B, the lamp appears on a packing list, but the carrier has no scan for that parcel. The next useful record may be a handoff manifest. If the manifest has no entry, the agent should record the gap. It cannot infer that a driver lost the parcel.

That difference gives you something to evaluate beyond the quality of the prose. Did the system consult the right record and distinguish an absent scan from evidence of loss?

## Practical Steps

### Collect decisions before picking software

Ask a colleague to walk through a handful of resolved examples. At each step record what they learned, what they opened next and what would have sent them elsewhere. Include one case where they had to ask the customer for more information.

Cover the final answer and see whether another person could reproduce the decision using the same records. If the first colleague relied on an undocumented agreement with a supplier, make that gap visible before building anything.

### Write a narrow assignment

A useful instruction might read as follows.

> Investigate the missing item for the assigned order. Use the order lines, packing list and tracking history available for that order. Return one finding, supporting record references and any remaining uncertainty. If the item cannot be matched, ask for clarification. Do not contact the customer or change the order.

Set a limit on lookups and a clear end condition. In this pilot, finding the second parcel and its current status could end the investigation. Conflicting identifiers or a missing permission should also end it, with a handoff.

### Compare against the cheapest credible alternative

Give the same cases to a fixed sequence that always retrieves the order and all its tracking records. Ask one model to summarize that packet. This gives the agent a fair competitor. Comparing only against people switching between slow browser tabs can make an expensive design look unusually good.

Keep a separate set of cases for the final comparison. Include delayed updates, multiple units of the same item, a canceled line and an order collected in person. Score each answer against the information available at the time of the complaint. Tomorrow's delivery confirmation would give either system an unfair advantage.

### Put minutes beside accuracy

Suppose the fixed workflow resolves 35 of 50 sample cases correctly and the agent resolves 40. That is five more correct findings. If each agent result takes an extra minute to check, the team has spent 50 additional minutes for those five gains.

A ten minute saving on each extra case would just cover that review time. Tool charges, waiting time and any extra mistakes still matter. These are example numbers for a decision sheet. Replace them with measurements from the pilot.

### Separate missed opportunities from costly errors

Give reviewers three columns for each case. Mark whether the proposed answer is supported, whether the case needed help and whether the system asked for help at the right time. One combined accuracy number hides important differences.

An unnecessary handoff for a parcel due tomorrow costs a few minutes. Telling a customer that a missing item is on the way when there is no shipment record can delay a legitimate investigation for days. If the agent improves the easy cases by guessing on the difficult ones, narrow the assignment to the cases it can recognize reliably.

## Common Problems

### A convincing explanation hides a poor search

A draft that says “Your package is on its way” sounds reassuring. Ask reviewers to identify the exact parcel and timestamp supporting the statement. Score the answer as unsupported if it points to the first parcel. Tracking the wrong item is a substantive failure even if both eventually arrive.

### Every case takes the long route

Compare the tools used on easy and difficult examples. If every case opens every record, try retrieving the same packet in one pass. The agent may be adding wait time without making a useful choice.

### The goal keeps moving

One reviewer may want a likely cause while another wants a reply ready to send. Agree on a sample accepted result and a sample escalation. Otherwise a change in reviewer preference can look like a change in model quality.

## What Does Not Work

Telling a system to “do whatever it takes” gives it no reliable way to know when to stop. Repeating a lookup against an unchanged carrier record can consume the budget without improving the answer. Let the system return a pending status and use an ordinary timer for the next check.

Adding a second agent to critique the first also leaves a missing record missing. If the problem is that a warehouse scan never reaches the support system, improve that connection. Better evidence benefits a fixed workflow and a human investigator too.

Avoid a pilot that contains only successful orders. It rewards confident answers and tells you very little about the cases that cause the most trouble.

## Safety and Limitations

Limit access at the tool itself. A lookup for an assigned order should refuse unrelated orders even if a customer pastes a different number into the message. Treat customer text as case information. It cannot grant permission to inspect someone else's account.

Use a copy of historical data with unnecessary personal details removed. Keep outbound messages and refunds disabled in the pilot. Check whether the supporting links remain usable by the reviewer without exposing private details to everyone who receives the report.

Finally, agree on a reason to stop the experiment. An unauthorized lookup attempt deserves investigation even when average accuracy improves. A simpler design that gives the same decisions with less review deserves to stay in place.

## Key Takeaways

- An agent earns its place when new evidence changes which action to take next.
- Start by comparing real cases that look alike but require different investigations.
- Measure correct resolutions, review time and the cost of mistakes together.

## Related Reading

- [What Is an Agent in AI? How It Chooses the Next Step](/articles/what-is-an-ai-agent/)
- [How to Build a Small AI Model Evaluation Set](/articles/ai-model-evaluation-set/)

## FAQ

### Is sorting email a good first agent task?

Sorting into known labels usually needs only a classifier. Investigating an email about an open case across several systems can justify an agent if the next lookup depends on what it finds.

### Can one task use rules and an agent?

Yes. A rule can check that a request has a valid order number, an agent can investigate discrepancies and another rule can reject any draft missing its evidence.

### Does a task need many steps to qualify?

Length alone tells you little. A hundred identical calculations can run in a spreadsheet. A short investigation can involve several genuinely different choices even when it takes only two lookups.

### What if the agent cannot find an answer?

Give it an explicit way to return an unresolved case. Require the evidence it checked, the missing fact and a question the next person can act on.

### Should an agent handle every exception?

Keep unfamiliar cases visible to a reviewer. A recurring exception with a clear resolution may deserve a small change to the ordinary workflow instead of ongoing model calls.

### What should a first pilot produce?

A private recommendation with links to the records that support it is a useful first output. It gives reviewers something concrete to check before any decision reaches a customer.
