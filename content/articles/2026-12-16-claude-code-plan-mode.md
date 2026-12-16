---
title: "What Is Plan Mode in Claude Code? How to Review Changes"
description: "Start Claude Code in plan mode, check the status bar and review a proposed change before editing. Learn why the plan sidebar can behave differently."
category: "Claude"
author: "Tech Updates"
date: "2026-12-16"
readingTime: "8 min read"
featuredImage: "/images/claude-code-plan-mode.webp"
featuredImageAlt: "Claude Code. Plan before editing. A folded blueprint and a pencil on a white table."
tags: ["Claude Code","Plan mode","Code review"]
keyTakeaways: ["Start a terminal session with the plan permission flag when you want to review an approach first.","A visible plan sidebar can coexist with ordinary editing permissions.","Check the proposed tests and the actual file changes separately."]
faqs: [{"question":"Does Claude Code plan mode prevent every file change?","answer":"No. Anthropic says its file editing tools are usually restricted during planning, but shell commands can affect files. Review the tools and permissions available to the session before relying on a particular boundary."},{"question":"How do I start Claude Code in plan mode?","answer":"From the intended project directory, run claude --permission-mode plan and look at the status bar. Confirm that plan mode is active before describing the work you want researched."},{"question":"Why does the slash plan command open a sidebar?","answer":"Newer terminal versions can display a plan alongside the conversation in a wide fullscreen session. That view can keep the current permission mode. Check the indicator before assuming editing has paused."},{"question":"Can I change the plan before accepting?","answer":"Yes. Ask Claude to keep planning and explain the change you want. In the terminal approval flow Anthropic also documents Ctrl+G for opening the proposed plan in your text editor."},{"question":"Does approving a plan run the tests automatically?","answer":"Approval lets Claude proceed under the selected permissions. Ask for specific tests in the plan and check the actual results afterward. A proposed test and a successful run are different records."},{"question":"When should I skip a separate planning step?","answer":"A small change with an obvious location and an easy check may need little investigation. Use more planning when the same behavior appears in several places or when the consequences of a mistake are unclear."}]
---

## Short Answer

Plan mode in Claude Code lets you inspect a proposed approach before Claude starts implementing it. Run `claude --permission-mode plan` in the project directory and check the status bar. Ask Claude to identify the relevant files, explain the current behavior and propose a test you can review.

One detail matters if you expect the files to remain untouched. Anthropic says shell commands can still change files during planning. Also, a visible plan in a sidebar can leave your existing permission mode active.

## What the Question Really Means

Imagine a customer reports that a website charges for shipping on an order that qualifies for free delivery. You can ask a coding assistant to change the number it sees on the checkout page. But the price might come from a server calculation shared by the cart, a mobile app and the invoice.

A useful planning session answers a question before anyone edits the code. Where does the final amount come from? If a display component merely shows an amount supplied by another service, changing that component could make the screen disagree with the receipt.

Plan mode gives you a place to review that reasoning. You can ask for the path from the customer's basket to the final charge and decide whether the proposed fix belongs in one file or several.

It works especially well when you understand the business rule better than the code. You can check whether the plan handles a coupon correctly even if you have never seen the programming language used by the service.

## How It Works

[Anthropic's workflow guide](https://code.claude.com/docs/en/common-workflows) describes a mode in which Claude reads the project and proposes a plan. While the mode is active, the terminal status bar displays “plan mode on.” The plan can include what Claude discovered, the change it recommends and how to check the result.

The [permission mode reference](https://code.claude.com/docs/en/permission-modes) explains the distinction between planning and the actions available to the session. Claude can inspect files, explore with shell commands and write a plan. Edits through its file tools are usually blocked until approval. The treatment of shell commands depends on the session and its settings.

That distinction becomes important for ordinary development work. A command that appears to inspect a project might refresh a cache or regenerate an output file. A test suite might write snapshots. If the assignment is strictly observational, decide what tools are appropriate before starting.

There is also a version difference. Anthropic documents a plan sidebar in Claude Code v2.1.346 and later when the session starts in fullscreen mode in a terminal at least 110 columns wide. In a session using that sidebar, asking for a plan can leave the current permissions in effect. The startup flag is a clearer choice for a session devoted to planning.

## Practical Steps

### 1. Record the starting state

Open the correct repository and confirm the branch. If the project uses Git, check for existing work so you can distinguish it from changes made later.

```sh
git status --short --branch
claude --permission-mode plan
```

Keep a note of any modified files. If someone is already working on the same calculation, coordinate with them before accepting a change. Do not discard their edits to get a clean starting point.

### 2. Give Claude a small case it can reason about

Suppose the store offers free delivery on a merchandise subtotal of $50 or more after discounts. An order of exactly $50 still shows a fee. A useful first request might read as follows.

> Trace the delivery fee from the cart to checkout. Identify the code that decides eligibility. Explain what happens at $49.99, $50 and $50.01 after discounts. Propose the smallest correction and the tests you would add. Stop for review before implementation.

The three amounts help reveal whether the problem concerns the boundary itself. Adding “after discounts” also gives Claude a reason to check which subtotal enters the calculation.

### 3. Inspect the evidence

Ask for the file and function behind each claim. Follow the path through at least one caller. Check whether the code uses cents or dollars and whether it receives the total before or after a coupon. If the plan assumes one currency across all stores, check whether that matches the real project.

| Example order | Expected result under this sample rule | What it catches |
| --- | --- | --- |
| $49.99 with no coupon | Delivery fee applies | Threshold set too low |
| $50 with no coupon | Free delivery | Equality handled incorrectly |
| $50.01 with no coupon | Free delivery | Amount just above the threshold |
| $55 with a $6 discount | Delivery fee applies | Wrong subtotal used |
| $55 with a $5 discount | Free delivery | Discount and equality together |

This table is an example specification. Replace it with the actual policy for the product you maintain.

### 4. Revise the proposal

If the plan changes the cart display but ignores checkout, ask Claude to explain the disagreement and keep planning. If it proposes a broad rewrite, ask which part is necessary to make the failing example pass. A good revision should make it easier to see what remains unchanged.

At the terminal approval prompt, read the choices carefully. Anthropic documents a keep planning option and a way to edit the plan with Ctrl+G. Approval exits plan mode and starts work under the permissions described by the selected choice.

### 5. Verify the implementation

After an authorized change, inspect the diff, review new files and read the test results. Compare the actual behavior with each row in your table. If the project has a checkout preview, confirm that the cart and final receipt agree. Record any check that could not run and why.

## Common Problems

One common problem is a plan that repeats the ticket in more technical language. “Update the shipping calculation and add tests” still leaves you guessing which calculation matters. Ask for one worked example showing the values entering and leaving the relevant function.

Another is a plan based on old information. A teammate may have changed the implementation while you were discussing the approach. Check the branch and relevant files again if the session has been open for a while.

Keyboard shortcuts can also surprise you. In the documented terminal flow, Shift+Tab at the approval prompt can approve the plan. If you intend to leave without approval, dismiss that prompt with Escape first and check which mode the interface shows.

## What Does Not Work

A longer plan cannot settle an unclear business rule. If nobody knows whether taxes count toward free shipping, ask the product owner to decide that question before writing tests that enforce a guess.

Avoid approving a plan just because it lists many files. A broad list may indicate that Claude found every mention of a phrase without tracing which code actually runs. Ask which change would affect the failing example and which files appear only in documentation.

Typing “make a plan” also cannot guarantee a particular set of permissions. The current mode and tool configuration determine the actions available.

## Safety and Limitations

For sensitive work, use an appropriate isolated environment and limit access to what the task needs. Remove private customer records from examples. A fictional basket with the same amounts can demonstrate a rounding issue perfectly well.

Review the tools Claude proposes to run before allowing any operation that affects shared systems. Local tests and a change to a live service have very different consequences. Keep deployment decisions explicit.

A useful stopping point is when you can explain three things in your own words. You know why the error happens, where the change belongs and which result would prove the proposed fix wrong. At that point the plan has done its job.

## Key Takeaways

- Start a terminal session with the plan permission flag when you want to review an approach first.
- A visible plan sidebar can coexist with ordinary editing permissions.
- Check the proposed tests and the actual file changes separately.

## Related Reading

- [How to Open Claude Code in the Terminal](/articles/how-to-open-claude-code-in-terminal/)
- [How to Use Claude Code in VS Code: Setup and Safe Workflow](/articles/how-to-use-claude-code-in-vs-code/)

## FAQ

### Does Claude Code plan mode prevent every file change?

No. Anthropic says its file editing tools are usually restricted during planning, but shell commands can affect files. Review the tools and permissions available to the session before relying on a particular boundary.

### How do I start Claude Code in plan mode?

From the intended project directory, run claude --permission-mode plan and look at the status bar. Confirm that plan mode is active before describing the work you want researched.

### Why does the slash plan command open a sidebar?

Newer terminal versions can display a plan alongside the conversation in a wide fullscreen session. That view can keep the current permission mode. Check the indicator before assuming editing has paused.

### Can I change the plan before accepting?

Yes. Ask Claude to keep planning and explain the change you want. In the terminal approval flow Anthropic also documents Ctrl+G for opening the proposed plan in your text editor.

### Does approving a plan run the tests automatically?

Approval lets Claude proceed under the selected permissions. Ask for specific tests in the plan and check the actual results afterward. A proposed test and a successful run are different records.

### When should I skip a separate planning step?

A small change with an obvious location and an easy check may need little investigation. Use more planning when the same behavior appears in several places or when the consequences of a mistake are unclear.
