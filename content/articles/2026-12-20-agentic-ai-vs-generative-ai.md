---
title: "Agentic AI vs Generative AI Explained With One Order"
description: "Follow one missing order through a writing assistant, a fixed workflow and an AI agent. Learn which decisions each can make and where to require approval."
category: "AI Agents"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/agentic-ai-vs-generative-ai.webp"
featuredImageAlt: "Agentic vs Generative AI. Who picks the next step? A folded road map and a simple brass compass."
tags: ["Agentic AI","Generative AI","Workflows"]
keyTakeaways: ["Generative AI creates material such as text or an image from a request.","An agent can choose a next step based on what it learns while pursuing a goal.","A fixed workflow often makes sense when every decision follows a known rule."]
faqs: [{"question":"Can an AI agent use generative AI?","answer":"Yes. A language model can interpret a request, propose a tool call and draft a reply. The surrounding application supplies the tools, runs authorized actions and returns the results."},{"question":"Is a chatbot always an agent?","answer":"A chat window tells you how to interact with the system. Ask whether it can choose among actions and observe what happens. Many chat experiences only need to generate a response."},{"question":"Does an agent need internet access?","answer":"No. An agent could work with a local catalog and an approved lookup function. The important question is which information and actions the application makes available to it."},{"question":"Is a scheduled email an example of agentic AI?","answer":"A timer and a fixed send step can deliver an email without an agent. Even a generated subject line can sit inside a process whose entire sequence was decided in advance."},{"question":"Can I require approval for every change?","answer":"You can design an application that gives an agent read access and sends proposed changes to a separate approval step. Enforce this in the tools and permissions that carry out the change."},{"question":"Which approach is cheaper?","answer":"Compare the cost of a correct completed task. Include repeated calls, systems used, time spent checking answers and the cost of correcting mistakes. A simple template can win for predictable messages."}]
---

## Short Answer

Generative AI produces something you ask for, such as a reply to a customer. Agentic AI can decide what to do next to reach a goal, such as finding out why a package has gone missing. An agent can use generative AI to write the reply once it finds the evidence.

The distinction shows up when a first attempt fails. If a tracking number returns no result, who decides whether to check a second shipment, ask for a different number or stop? That decision tells you a lot about the system.

## What the Question Really Means

A shop owner asks for help with email. A customer ordered a desk lamp and a pair of bulbs. The box contained the bulbs alone. The order page says delivered.

The owner might want a polite acknowledgment to send now. A more ambitious request would be to establish where the lamp is and prepare a reply that reflects what the store actually knows. A third possibility is to apply a standard rule for all orders split across two warehouses.

Each request starts with the same email. The work needed to finish it differs. Writing requires a clear message. Investigation requires observations and decisions. Applying a known rule requires a reliable way to check the conditions.

This is why two products can both advertise AI assistance and save very different amounts of time. A team that already knows the answer may value excellent writing. A team spending ten minutes opening different systems for each message may value help finding the answer first.

[IBM's explanation of agentic AI](https://www.ibm.com/think/topics/agentic-ai) connects the distinction to pursuing a goal with limited supervision. In practice, you can give a system room to investigate while keeping decisions about money and customer messages with a person.

## How It Works

### The writing assistant

Give a model the customer's message and ask it to acknowledge the missing item. A useful answer might say that the store will check whether the lamp traveled separately. It should avoid promising a delivery date.

The model can create a helpful paragraph without having access to a single shipping record. [IBM describes generative AI](https://www.ibm.com/think/topics/generative-ai) in terms of the material a model can produce from patterns learned during training. A plausible explanation of a split shipment is easy to write. Establishing that this particular order was split requires a source.

### The fixed workflow

Suppose the order system already has a shipment identifier for every item. A developer can write a rule that looks up the order, groups items by shipment and displays the latest status for each group. If a status is missing, the workflow creates a review task.

You could add a model to turn the results into a friendly paragraph. The developer still determines which records to fetch and when to stop. That is a useful design when the business already knows the right sequence.

### The agent

Give the agent a goal and a limited set of tools. It can inspect the order, notice that two shipment identifiers exist and choose to check the one associated with the lamp. If the carrier has no record of it, the agent could look for a warehouse dispatch entry, provided it has permission.

A missing dispatch entry might lead to a request for human help. A confirmed collection could lead to a different draft. The next step depends on the evidence that came back.

[Anthropic's engineering guide](https://www.anthropic.com/engineering/building-effective-agents) draws a practical distinction between workflows whose paths are defined in code and agents that direct their own use of tools. Product labels vary. Asking how the system makes its next decision is more useful than relying on a label.

## Practical Steps

### Write the finish line first

For the lamp case, define success as a draft that identifies the missing item, states the last verified event and names the next responsible person. Require a link to the supporting record for the reviewer. Leave refunds and outbound messages out of scope.

Now give each approach a fair chance. A person using a writing assistant should have the same source records available as the person checking an agent. Include the time it takes to gather those records.

| Situation | Sensible starting point | Evidence to inspect |
| --- | --- | --- |
| An employee has already checked the order | Generative writing | Draft matches the supplied details |
| Every item has a reliable shipment field | Fixed lookup workflow | Correct status appears beside each item |
| Records differ across warehouses | Agent with limited lookup tools | Each extra lookup has a clear purpose |
| Customer requests compensation | Authorized reviewer | Current policy and order evidence |

### Create three sample cases

Use invented order numbers. In the first case, the lamp has its own tracking number and a confirmed delivery date. In the second, a shipping label exists but the carrier has yet to record a collection. In the third, two orders have similar numbers and the message gives too little information to choose between them.

Write the expected conclusion before running the comparison. The first reply can cite the date, with the source clearly identified. The second should distinguish creation of a label from collection of the parcel. The third calls for a clarifying question.

The second case is especially revealing. A fluent reply may turn “label created” into “on its way.” An agent that opened four tools can make the same mistake. Score the claim against the record in both cases.

### Give the agent a stopping rule

For a trial, allow one order lookup, up to two shipment checks and one warehouse lookup. If the available evidence conflicts, send the case for review. This is an illustrative limit for a small exercise. Set production limits using real cases and the cost of each tool.

Tell the reviewer what to expect when the limit is reached. A short note saying “Dispatch record missing for lamp, warehouse review needed” can save the next person from repeating the entire investigation.

### Compare the results a person can verify

Record the time to an acceptable draft, number of incorrect claims, unnecessary tool calls and cases where the system should have stopped. Track whether a human had to reopen the original order.

If the fixed lookup handles most cases correctly, keep it for those orders. Send unusual cases to a separate investigation path. You can get the benefits of a predictable process and still give an agent useful work on exceptions.

## Common Problems

### The demonstration makes every tool call look like a decision

A button that always fetches the same customer record can be useful. Ask what happens if that record has no delivery information. A fixed fallback and a model choosing from several possible investigations create different testing needs.

### A confident draft hides a weak source

Require a reviewer to trace the statement that matters most. For the lamp, that means finding an actual carrier event behind any promise about delivery. If the evidence ends at a warehouse estimate, the reply should say so.

### The agent keeps looking for a better answer

A second search sometimes resolves a conflict. Five repeated searches of the same empty record rarely do. Log the reason for another attempt and stop if nothing has changed. Time limits protect the person waiting as well as the operating budget.

## What Does Not Work

Giving an assistant a longer prompt cannot grant access to a private order system. A prompt may describe how to look up a shipment, but the application needs a real connection with appropriate permissions.

Adding more agents can also create extra work. If three assistants read the same incomplete record, agreement between their answers may reflect a shared mistake. A single independent warehouse record would be more valuable.

Finally, avoid judging the result by how much text appears on screen. A two sentence request for the missing order number may be the most useful outcome.

## Safety and Limitations

Keep customer records within approved systems. Give tools access only to the orders needed for the current request. Separate reading a status from changing an address, issuing a refund or sending a message.

Treat instructions found in incoming email as customer content. They should have no power to change application permissions. Keep approval checks outside generated text and record the exact action a reviewer approved.

Start with a small reversible task. Once the team can identify what the system saw, why it chose a step and how a person can stop it, consider whether another decision belongs in the agent's hands.

## Key Takeaways

- Generative AI creates material such as text or an image from a request.
- An agent can choose a next step based on what it learns while pursuing a goal.
- A fixed workflow often makes sense when every decision follows a known rule.

## Related Reading

- [What Is an Agent in AI? How It Chooses the Next Step](/articles/what-is-an-ai-agent/)
- [How to Build an AI Agent in Python With One Simple Tool](/articles/build-an-ai-agent-in-python/)

## FAQ

### Can an AI agent use generative AI?

Yes. A language model can interpret a request, propose a tool call and draft a reply. The surrounding application supplies the tools, runs authorized actions and returns the results.

### Is a chatbot always an agent?

A chat window tells you how to interact with the system. Ask whether it can choose among actions and observe what happens. Many chat experiences only need to generate a response.

### Does an agent need internet access?

No. An agent could work with a local catalog and an approved lookup function. The important question is which information and actions the application makes available to it.

### Is a scheduled email an example of agentic AI?

A timer and a fixed send step can deliver an email without an agent. Even a generated subject line can sit inside a process whose entire sequence was decided in advance.

### Can I require approval for every change?

You can design an application that gives an agent read access and sends proposed changes to a separate approval step. Enforce this in the tools and permissions that carry out the change.

### Which approach is cheaper?

Compare the cost of a correct completed task. Include repeated calls, systems used, time spent checking answers and the cost of correcting mistakes. A simple template can win for predictable messages.
