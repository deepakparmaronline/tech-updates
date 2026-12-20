---
title: "Is n8n Open Source? What Its License Lets You Build"
description: "Understand n8n's Community license, how it differs from open source and when a client service or a product with a workflow editor needs a closer look."
category: "n8n"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/is-n8n-open-source.webp"
featuredImageAlt: "Is n8n Open Source? License basics. A paper contract with a silver binder clip."
tags: ["n8n","Sustainable Use License","Community Edition","Workflow automation"]
keyTakeaways: ["The source is public, but the Sustainable Use License restricts how the software can be offered to others.","n8n distinguishes customers triggering a workflow from customers defining its logic.","Check the actual license for the version and features you intend to ship."]
faqs: [{"question":"Is n8n open source under the OSI definition?","answer":"No. The Sustainable Use License restricts certain commercial uses and redistribution. Public access to the repository lets you inspect the source while the license sets the terms for using it."},{"question":"Can a business run n8n Community internally?","answer":"The published license permits internal business use of the covered software. Check enterprise components separately and budget for hosting, monitoring, storage and any outside services your workflows call."},{"question":"Can I charge for building n8n workflows?","answer":"n8n's current guidance lists paid workflow creation, maintenance and training as permitted examples. Review who operates the installation and whether you also offer customers a way to design their own workflows."},{"question":"Does letting a client press Run require a commercial license?","answer":"n8n describes triggering a workflow built by your team as a permitted example under the stated conditions. Giving the client control over the workflow logic is a different product design."},{"question":"Can I remove the n8n logo and sell access?","answer":"n8n lists offering a rebranded version of its service among uses requiring commercial terms. The repository license also places conditions on notices. Discuss the proposed arrangement with n8n first."},{"question":"Does the Community license cover n8n Cloud?","answer":"No. The company describes the Community license as applying to the software you host yourself. A cloud subscription has separate terms, which you should check against the service you plan to provide."}]
---

## Short Answer

No. n8n publishes its source code, but its Sustainable Use License includes restrictions that fall outside the Open Source Initiative's definition of open source. You can run the covered Community software for internal business work under its terms. Offering customers a service where they create their own workflows is a different licensing question.

For a quick first check, ask who gets to decide what the workflow does. That is the distinction n8n uses in its current guidance for agencies and software companies.

## What the Question Really Means

A developer evaluating n8n might want to inspect the source before installing it. A business owner might want to avoid a monthly software subscription. A product manager might want to include a workflow builder in a paid application.

All three people could type the same question into a search engine. Each needs a different answer.

The developer can read the public repository. The owner can consider hosting Community and taking responsibility for operating it. The product manager needs to examine exactly which parts of n8n customers will be able to control.

Imagine a reporting service for local shops. Every Monday it collects sales totals and sends each shop a summary. Your staff created the automation. Each customer receives a report.

Now imagine a new screen where customers can add steps, decide which events trigger the workflow and connect an action of their choice. The server could be identical in both versions. The capability offered to the customer has changed considerably. That change is worth reviewing before the team starts building the screen.

## How It Works

### What open source requires

The [Open Source Definition](https://opensource.org/osd) includes requirements for redistribution and use across fields of activity. In particular, a qualifying license cannot reserve a particular business use by restricting what people may do in that field.

The [n8n repository license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) grants rights to use and modify covered software subject to conditions. It limits use to internal business purposes, personal use or noncommercial use. It also restricts distribution and provision of the software to others. Those limits explain why describing the entire repository as open source can create the wrong expectation.

The company's [Community license overview](https://github.com/n8n-io/n8n-docs/blob/main/docs/n8n-community-license/README.md) uses the term fair code. You may also encounter the expression “source available.” Both help explain how you can inspect the implementation while still needing to check the proposed use.

### Different parts of the repository have different terms

The license file identifies enterprise code through file and directory names. It addresses third party components separately and states a restriction for branches outside the main development branch. A public file listing alone gives you an incomplete picture of what you can include in a product.

If your plan depends on an enterprise feature, identify that feature before estimating the cost of hosting. An installation that starts successfully can still lack the access controls or management tools required by your company.

### A result is different from access to the builder

[n8n's support guidance](https://support.n8n.io/article/can-i-use-your-license-for-my-use-case) describes cases where a business can build and operate automations for clients. Its distinction turns on whether people outside the organization can create or configure workflows. The company applies that distinction even if a different interface sits between the customer and n8n.

## Practical Steps

### 1. Draw the workflow in plain language

Write one sentence for the customer and one for your team. For the reporting service, the customer connects a shop account and asks for a report. The team chooses the data fields, calculates totals and sends the approved output.

Then list every place someone can change the process. Include administrative screens, configuration files, API calls and any assistant that can act for a customer. A design review that looks only at the visible editor can miss an important control elsewhere.

### 2. Identify which example comes closest

The following table summarizes examples from the [official n8n license FAQ](https://github.com/n8n-io/n8n-docs/blob/main/docs/n8n-community-license/license-faq.md). It is a starting point for a review of your own agreement.

| Proposed use | How n8n describes it | Detail worth checking |
| --- | --- | --- |
| Employees automate a weekly internal report | Internal business use | Who can edit the workflow |
| A consultant charges to build an automation | Permitted service example | Whether the sale also includes hosted editor access |
| A client triggers a process built by your staff | Permitted under the stated conditions | Whether the customer can change the process |
| Customers build automations inside your own app | Commercial terms required | Which controls define steps and conditions |
| You offer n8n under your own brand | Commercial terms required | Distribution, branding and service terms |

### 3. Review one product change at a time

Suppose the shop owner wants to choose the month covered by a report. In a fixed workflow, the month could simply be input data. The process still follows the same steps.

Next, the owner asks for a screen that can add a condition. When sales fall below a chosen value, the customer wants the system to create a task in another application. If the screen lets customers assemble their own conditions and actions, it starts to look like workflow configuration.

Some designs sit between those examples. A menu of prepared options might select one existing report or might generate an entirely new workflow. Write down what the software actually changes behind the menu. Ask n8n to review unclear cases before promising a customer that a feature is included.

### 4. Prepare a useful licensing question

A vague question like “Can we use n8n in our app?” leaves too much open. Describe the product, deployment and controls in a short example.

> We host Community on our infrastructure. Our staff maintain one reporting workflow. Customers connect an account and request an existing report. We plan to add a screen that lets customers define a condition and choose a follow up action. Which terms apply to the current and proposed versions?

Use fictional names and omit tokens, client records and private infrastructure details. Keep the response with the design document so that the team can revisit it when the product changes.

### 5. Estimate the operating cost separately

For a fair budget, include the server, database, backups, maintenance time and support. Add the subscriptions for services the workflows call. A free license for a particular deployment will not pay for a model request or a messaging provider.

Compare those costs with the current cloud or commercial offer for the same responsibilities. A small team may prefer paying for managed operations even when it qualifies to host Community.

## Common Problems

### Someone assumes all commercial work is prohibited

A company using n8n for its own operations is an example of internal business use. The fact that the company earns revenue tells you little about what it provides to an external customer. Examine the service being sold.

### The customer never sees an n8n screen

The support guide includes other interfaces, APIs and agents acting for users. A conversational interface that creates workflows for customers can raise the same question as a visual editor. Ask what the assistant can actually create or change.

### An old explanation focuses on who owns the connected account

The current support examples specifically discuss customers connecting their own accounts to workflows you build. Check the current text and the control users have over the workflow. Record the date of your review because vendor guidance can change.

## What Does Not Work

Changing a product name or putting a separate login page in front of an editor does little to explain the underlying rights. Likewise, paying for infrastructure gives you a place to run software. You still need the applicable permission to provide it to others.

An informal forum answer about a different architecture may omit the one feature that changes your situation. Use the repository terms and current vendor guidance as the starting documents.

## Safety and Limitations

This article summarizes published material reviewed on December 20, 2026. Your specific agreement and the version you deploy matter. Seek written clarification from n8n and appropriate legal advice for a commercial launch or an uncertain distribution arrangement.

Keep a copy of the applicable terms with the release record. Review access when a new partner joins, when a customer gains editing rights or when an internal automation becomes part of a paid product. Those changes can matter even if the n8n version stays exactly the same.

## Key Takeaways

- The source is public, but the Sustainable Use License restricts how the software can be offered to others.
- n8n distinguishes customers triggering a workflow from customers defining its logic.
- Check the actual license for the version and features you intend to ship.

## Related Reading

- [Is n8n Free? Community Edition and Cloud Costs Explained](/articles/is-n8n-free/)
- [How to Install n8n Locally With Docker and Keep Your Data](/articles/install-n8n-locally/)

## FAQ

### Is n8n open source under the OSI definition?

No. The Sustainable Use License restricts certain commercial uses and redistribution. Public access to the repository lets you inspect the source while the license sets the terms for using it.

### Can a business run n8n Community internally?

The published license permits internal business use of the covered software. Check enterprise components separately and budget for hosting, monitoring, storage and any outside services your workflows call.

### Can I charge for building n8n workflows?

n8n's current guidance lists paid workflow creation, maintenance and training as permitted examples. Review who operates the installation and whether you also offer customers a way to design their own workflows.

### Does letting a client press Run require a commercial license?

n8n describes triggering a workflow built by your team as a permitted example under the stated conditions. Giving the client control over the workflow logic is a different product design.

### Can I remove the n8n logo and sell access?

n8n lists offering a rebranded version of its service among uses requiring commercial terms. The repository license also places conditions on notices. Discuss the proposed arrangement with n8n first.

### Does the Community license cover n8n Cloud?

No. The company describes the Community license as applying to the software you host yourself. A cloud subscription has separate terms, which you should check against the service you plan to provide.
