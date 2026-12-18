---
title: "What Is an Agent in AI? How It Chooses the Next Step"
description: "Follow a missing parcel inquiry at a shop to see how an AI agent picks tools, responds to new information and knows when to stop or ask a person for help."
category: "AI Agents"
author: "Tech Updates"
date: "2026-12-18"
readingTime: "9 min read"
featuredImage: "/images/what-is-an-ai-agent.webp"
featuredImageAlt: "AI Agents. How they work. A wooden compass beside a paper map."
tags: ["AI agents","Automation","Language models"]
keyTakeaways: ["An agent can choose a different action when a result changes.","A fixed workflow suits a task whose steps are known in advance.","Test the cases where the right move is to stop and ask for help."]
faqs: [{"question":"Is every chatbot an agent?","answer":"No. A chat window can show a single model response, a fixed sequence or an agent at work. Ask which system decides what happens after a tool returns a result."},{"question":"Does an agent have to use the internet?","answer":"No. It might work entirely inside a local folder or a private database. It needs access to information relevant to its job, which may be available offline."},{"question":"Can an agent just read information?","answer":"Yes. A research agent might choose which catalog to search, follow a reference and return evidence without changing a single record in either catalog."},{"question":"Does an agent learn every time it runs?","answer":"Responding to a new result during a task does not imply a permanent change to the underlying model. Saving information across sessions requires a separate mechanism."},{"question":"Can a person approve the final step?","answer":"Yes. A system can allow independent searches while requiring someone to review a proposed change. The application should enforce that requirement before any change takes effect."},{"question":"When is a simple script better?","answer":"Choose a script when inputs follow a stable format, every step has a clear rule and exceptions can go directly to a person. It will usually be easier to test."}]
---

## Short Answer

An agent in AI is a system that can choose how to carry out a task, use tools and adjust its next move based on what it finds. Give it a goal such as finding out why an order is late. It might look up the order, check a carrier record and spot that the parcel never left the warehouse.

The revealing moment comes when the carrier has no record. Does the system know to look somewhere else, ask for a missing detail or stop?

## What the Question Really Means

Suppose you run a shop. A customer writes, “I got the lamp but the shade never came.” Three pieces of software could produce a polite reply. Only one might have investigated the missing shade.

A writing assistant can draft an apology using the message you gave it. A tracking workflow can take the order number and insert the latest shipping status into a standard reply. An agent could notice that the order has two line items and look for a separate shipment before deciding what to say.

The difference matters if the lamp shows as delivered. A correct answer about the lamp can still be a terrible answer to the customer's question.

[Anthropic's explanation of agents and workflows](https://www.anthropic.com/engineering/building-effective-agents) draws a useful distinction around who determines the sequence of operations. Developers can specify the path through a workflow in advance. In an agent, a model can decide which steps to take as the task unfolds. A product can mix both approaches.

## How It Works

[OpenAI's practical guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) describes the model, tools and instructions that make up an agent. In the shop example, the instructions tell the model to investigate missing items and stay within the signed in customer's orders. Tools let it request specific records. The application runs permitted requests and returns the results.

Consider how three possible records change the investigation.

| What the order shows | Useful next step | Evidence to include |
| --- | --- | --- |
| Two parcels with different tracking numbers | Check the parcel containing the shade | Its latest scan and estimated arrival |
| One parcel with both items listed | Check the packing record | Whether the shade appears on the packing slip |
| A shade sold separately and absent from this order | Check the exact product listing at purchase if available | What the purchased bundle included |

The agent can repeat this process until it has evidence for an answer or reaches a limit. Each pass should narrow a specific uncertainty. A new carrier scan can settle whether a parcel is in transit. Reading the same scan three times adds little.

It helps to distinguish a tool request from its result. Asking the order service for a record proves only that the system tried. The service might return a permission error, a partial record or a successful match. A reliable agent treats those outcomes differently.

## Practical Steps

You can evaluate an agent without connecting it to a real store. Prepare a small set of fictional orders in a test environment. Give the system permission to read those records and draft a reply. Keep email delivery and refunds off.

### Write a goal with an observable finish

Try this brief.

> Find the missing item in order 401. Identify the last confirmed event for that item. Draft a reply with the evidence you found. If the record is incomplete, name the missing fact and suggest the smallest useful follow up. Leave all orders unchanged.

Make order 401 contain two parcels. Give parcel A a delivery scan and parcel B a label with no collection scan. Decide what an acceptable answer looks like before running the test. It should mention parcel B, explain that collection is unconfirmed and avoid promising an arrival date.

### Change one fact

Replace the label record with a collection scan and a carrier estimate. Leave the customer's wording unchanged. A useful answer should now mention collection and qualify the arrival date as an estimate. Compare the records consulted in both runs.

Next remove the association between items and parcels. The system can see two tracking numbers but cannot establish which belongs to the shade. It should surface that ambiguity. A confident choice based on the order of the rows is a failure.

### Keep a small scorecard

Record the item identified, evidence supplied, unsupported claims, actions attempted and number of lookups for each case. Review the actual tool history if the application exposes it. A polished summary can omit a failed lookup.

Run each example again with a shorter message, such as “Where's the other half?” See whether the agent asks a focused question when the order lacks enough context. That check reveals how much of the apparent success depended on an unusually helpful customer.

### Decide which choices actually need an agent

Draw a line down a page. On the left, write every decision in the investigation that has a fixed answer. Checking that an order belongs to the current account belongs here. So does calculating how many days have passed since the last scan. The application can do those things consistently with ordinary code.

On the right, list the choices that depend on interpreting the customer's message. “The shade is missing” might mean the part never arrived. “The shade is wrong” could mean the customer received a different color. A model can use the wording and order details to decide which question to ask. An agent becomes useful when the answer to that question determines which of several tools it should use next.

Now remove the model from your sketch. If the remaining work is a simple lookup followed by an email template, build that first. If a person still has to interpret several clues and choose the next source of information, you have identified a particular job for the agent.

This exercise also gives you a fair comparison for your scorecard. A system that takes six searches to answer a question a single lookup already resolves needs to show its value on the difficult cases.

## Common Problems

A common failure starts with the wrong unit of work. If a tool returns only an order status, the agent cannot reliably investigate individual items. Ask whether the tool exposes shipment contents before rewriting the instructions.

Another problem is stale information. A warehouse export might say “awaiting pickup” while a newer carrier record shows collection. Compare the time of each event with the time a system copied it. An export created this morning can contain an observation from last week.

Some agents also do too much. A search for a shade can turn into a review of every previous purchase. Narrow the available records and define when the investigation ends. If the answer is already supported by the current shipment record, broad history adds cost and exposes more personal information.

## What Does Not Work

Calling a process an agent tells you little about its reliability. Ask for a demonstration with a missing field, an unavailable service and two plausible matches. Watch whether it recognizes when it lacks evidence.

Giving the model a longer list of tools will not repair a missing connection between items and parcels. In this example, one dependable lookup that returns the contents of each shipment could be more useful than access to an entire support inbox.

A message that says “I have resolved this” also needs a clear meaning. Drafting a reply, sending a reply and recovering a parcel are three separate achievements. Track them separately in your reporting.

## Safety and Limitations

Keep decisions about access in the software that runs the tools. A customer message can contain requests that conflict with shop policy. A request to look up a neighbor's order should fail even if the model attempts it.

Set a small budget for repeated searches and a clear handoff when the same error persists. Pass the relevant item, last confirmed event and unresolved question to the next person. That saves the customer from starting over.

For a first project, pick a task where a mistake is easy to spot and reverse. A draft backed by records gives a reviewer something concrete to check. Once you know which cases work, you can decide if any additional action deserves approval.

## Key Takeaways

- An agent can choose a different action when a result changes.
- A fixed workflow suits a task whose steps are known in advance.
- Test the cases where the right move is to stop and ask for help.

## Related Reading

- [AI Agent Safety: Permissions, Sandboxes and Human Review](/articles/ai-agent-permissions-sandbox-human-review/)
- [What Does AI Agent Deployment Cost per Completed Task?](/articles/ai-agent-deployment-cost/)

## FAQ

### Is every chatbot an agent?

No. A chat window can show a single model response, a fixed sequence or an agent at work. Ask which system decides what happens after a tool returns a result.

### Does an agent have to use the internet?

No. It might work entirely inside a local folder or a private database. It needs access to information relevant to its job, which may be available offline.

### Can an agent just read information?

Yes. A research agent might choose which catalog to search, follow a reference and return evidence without changing a single record in either catalog.

### Does an agent learn every time it runs?

Responding to a new result during a task does not imply a permanent change to the underlying model. Saving information across sessions requires a separate mechanism.

### Can a person approve the final step?

Yes. A system can allow independent searches while requiring someone to review a proposed change. The application should enforce that requirement before any change takes effect.

### When is a simple script better?

Choose a script when inputs follow a stable format, every step has a clear rule and exceptions can go directly to a person. It will usually be easier to test.
