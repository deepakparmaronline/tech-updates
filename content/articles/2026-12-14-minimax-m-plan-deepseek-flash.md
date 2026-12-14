---
title: "MiniMax Adds DeepSeek Flash to M Plan for Coding Tasks"
description: "MiniMax has added DeepSeek Flash to M Plan. See how its proposed split with M4 works, what its cost claim covers and what a developer can measure."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-14"
readingTime: "7 min read"
featuredImage: "/images/minimax-m-plan-deepseek-flash.svg"
tags: ["MiniMax","DeepSeek","Coding agents"]
keyTakeaways: ["MiniMax announced a hosted DeepSeek Flash option for M Plan subscribers.","The proposed workflow keeps planning and review with M4 while delegating smaller tasks.","The reported reduction concerns token costs under company described conditions."]
faqs: [{"question":"Is this a new version of DeepSeek?","answer":"The announcement concerns access through MiniMax. It adds a model choice for subscribers and describes how that choice can fit into an existing coding session."},{"question":"Does the change lower the monthly fee?","answer":"The reported savings concern the work performed with a given allowance. A subscription price change would need separate confirmation in your billing terms."},{"question":"Who operates the Flash deployment?","answer":"The announcement describes a deployment run by MiniMax. Check the provider details in your account before assuming it uses a direct DeepSeek connection."},{"question":"Should I move every coding task to Flash?","answer":"Start with an assignment that has a clear expected answer. Keep work with many connected decisions together until a comparison shows that splitting it helps."},{"question":"How should I compare the two approaches?","answer":"Use the same input and acceptance criteria. Include every retry, review time and the amount of allowance used to reach an acceptable result."},{"question":"What if my editor does not show the option?","answer":"Check the provider selected in the editor and the models available in the subscription account. A third party integration may expose a different selection from the provider's own tool."}]
---

MiniMax added DeepSeek Flash to its M Plan subscription on December 13, giving coding agent users a second way to handle repetitive work when longer sessions consume their allowance quickly.

## News Summary

The change gives developers using MiniMax Code and compatible agent tools a way to divide a job between two models under the same subscription. MiniMax suggests letting M4 plan the work and check the result while Flash handles smaller assignments.

The company says that arrangement reduced token costs by 72 percent in a set of routine development tasks. The distinction between token costs and a subscription bill is central to the announcement. Someone who pays the same monthly fee may get more work through the plan without seeing a smaller charge on their card.

## What Happened

The [record of MiniMax's announcement](https://aipick.news/items/xkq2jvkqfhepevf3g1vf69r8u) dates the company's post to the afternoon of December 13 in China. [National Business Daily](https://m.nbd.com.cn/articles/2026-12-13/4677192.html) reported the change at 4:14 p.m. local time, followed by [Yicai's account](https://www.yicai.com/brief/103480048.html) of the rollout. The reports describe a deployment operated by MiniMax and access through tools its subscribers already use.

The immediate issue for developers was how quickly demanding sessions consumed their allowance. According to [IT Home's coverage of the announcement](https://www.ithome.com/1/041/188.htm), MiniMax presented a second model as a way to give users a choice over the cost of individual parts of a job.

That is a narrower change than the launch of a new foundation model. DeepSeek Flash is the model being offered through another provider's plan. The new decision for a subscriber is where to send the next piece of work and how much of the project's context that piece needs.

## Why It Matters

A coding session can include long stretches of fairly repetitive work. Consider a team preparing to change the name of a field in a report. Someone needs to decide which systems must continue accepting the old name. Someone also needs to find examples of the field in sample files, tests and documentation.

The first decision requires an understanding of how the product is used. The second task can be described in a few sentences and checked against a list of files. Paying the same processing cost for both may be unnecessary if the smaller assignment can be completed reliably elsewhere.

The tradeoff appears when the second model needs repeated explanations. A worker that cannot see the original discussion may miss a compatibility requirement. Passing the entire history along can erase some of the savings. A developer now has a reason to consider how much information each task actually requires.

For teams that already pay for M Plan, the value will depend on what runs out first. A team limited by its review capacity may gain little from generating more proposed changes. A developer repeatedly waiting for allowance to return during routine work has a different calculation.

## Key Details

### Two ways to assign a task

MiniMax describes keeping complex work with M4 when every step depends on decisions made earlier. It also describes using M4 as a coordinator for work that can be split into independent pieces. The company's example assigns repeated searches, coding and test execution to Flash.

The following example illustrates how a team could evaluate the idea. It does not describe a test performed by this publication.

| Stage | Possible assignment | Evidence to request |
| --- | --- | --- |
| Define the change | M4 and the developer | A short list of behavior that must stay the same |
| Locate references | Flash | File names and the reason each matters |
| Prepare sample cases | Flash | Inputs and expected outputs |
| Resolve conflicting results | M4 and the developer | A decision linked to the original requirement |
| Accept the change | Project maintainer | Reviewed changes and independent test results |

### What the reported savings mean

IT Home identifies the model as DeepSeek V4.1 Flash and reports support across M Plan tiers. The report attributes both the lower token cost and an estimate of roughly three times the task capacity to MiniMax. Neither figure establishes a universal exchange rate between the two models.

For a simple illustration, imagine a job costing one hundred units in a baseline comparison. A reduction of 72 percent would leave twenty eight units on the same measure. If reviewers then spend another hour correcting the output, the total business cost may still rise. The example uses fictional units because each team's prompts and review process differ.

The reports also describe pricing aligned with DeepSeek's published API schedule, including differences by time of use. A direct API charge and the allowance available to a subscriber are separate measures. Check the account's actual usage display before forecasting a month of work.

## Who Is Affected

Developers who regularly delegate well defined tasks have the most obvious opportunity to experiment. Good candidates include collecting references, drafting small test cases against a fixed rule and explaining independent parts of a repository.

People working on tightly connected changes may prefer to keep the reasoning in one place. A change to a shared data format can affect imports, reports and public documentation in ways that become clear only after several rounds of investigation. Splitting ownership too early can create disagreements about which behavior is correct.

Teams with rules about model providers have another practical question. The announcement describes MiniMax operating the deployment. A familiar model name alone cannot establish which service receives a request or what terms govern it. The person responsible for approving tools should check the actual account and deployment before sending private project material.

## What Happens Next

A useful first comparison would take a few completed tasks with known outcomes. Use copies of the original inputs and keep the acceptance criteria fixed. Record which model handled each stage, how many attempts were needed and how much time a reviewer spent checking the answer.

For a search assignment, compare the returned file list with the list already confirmed by a maintainer. Count missed files as well as irrelevant ones. For a test writing assignment, check whether the proposed test would have caught the original bug before it was fixed.

Then compare the amount of plan allowance consumed per accepted result. A cheaper attempt that fails twice should carry the cost of all three attempts. Record the time of day if the applicable rate varies. Otherwise a comparison between a morning run and an evening run may mix pricing changes with model differences.

## What We Know and Do Not Know

The reports establish that MiniMax announced the additional choice and described a way to use it with M4. They also establish the company's stated cost rationale. They do not give enough detail to reproduce the result across every language, repository size or agent framework.

The public figures leave questions about the distribution of task difficulty, the cost of unsuccessful attempts and how much human correction was needed. An average can hide a particularly expensive group of failures. Developers should check their most common tasks and their hardest ones separately.

Availability in a subscription also does not guarantee that every third party interface displays the option immediately. Confirm the selected model in the tool you use and inspect the usage record after a small request.

## Key Takeaways

- MiniMax announced a hosted DeepSeek Flash option for M Plan subscribers.
- The proposed workflow keeps planning and review with M4 while delegating smaller tasks.
- The reported reduction concerns token costs under company described conditions.

## Related Reading

- [Novita Discloses MiniMax Request Routing and Privacy Issue](/articles/novita-minimax-request-routing-privacy-incident/)
- [How to Build a Small AI Model Evaluation Set](/articles/ai-model-evaluation-set/)

## FAQ

### Is this a new version of DeepSeek?

The announcement concerns access through MiniMax. It adds a model choice for subscribers and describes how that choice can fit into an existing coding session.

### Does the change lower the monthly fee?

The reported savings concern the work performed with a given allowance. A subscription price change would need separate confirmation in your billing terms.

### Who operates the Flash deployment?

The announcement describes a deployment run by MiniMax. Check the provider details in your account before assuming it uses a direct DeepSeek connection.

### Should I move every coding task to Flash?

Start with an assignment that has a clear expected answer. Keep work with many connected decisions together until a comparison shows that splitting it helps.

### How should I compare the two approaches?

Use the same input and acceptance criteria. Include every retry, review time and the amount of allowance used to reach an acceptable result.

### What if my editor does not show the option?

Check the provider selected in the editor and the models available in the subscription account. A third party integration may expose a different selection from the provider's own tool.
