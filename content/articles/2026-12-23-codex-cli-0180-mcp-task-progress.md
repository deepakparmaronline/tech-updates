---
title: "Codex CLI 0.180.0 Adds Live Progress for Long MCP Tasks"
description: "Codex can now follow a tool task after a server accepts it. Learn how progress appears in the terminal, what scripts receive and when input is needed."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-23"
readingTime: "9 min read"
featuredImage: "/images/codex-cli-0180-mcp-task-progress.webp"
featuredImageAlt: "Codex CLI 0.180. Following long tasks. A vintage stopwatch leaning against a closed laptop."
tags: ["OpenAI Codex","MCP","Developer tools","Command line"]
keyTakeaways: ["Codex CLI can follow a task identifier returned by a compatible MCP server.","The terminal and codex exec can display progress while the final result is pending.","A polling retry checks an existing task and should leave the original tool invocation alone."]
faqs: [{"question":"When was Codex CLI 0.180.0 published?","answer":"The official GitHub release was published at 01:47 UTC on December 23, 2026. That was 7:17 a.m. in India on the same day."},{"question":"What does MCP mean in this release?","answer":"Model Context Protocol is the interface involved when Codex communicates with a supporting tool server. The change concerns servers that can accept a call and return a task identifier before completing the work."},{"question":"Will every command show a progress bar?","answer":"No. The implementation surfaces status information for supported tasks. It can display a short status message even when the server has no percentage to report. Ordinary commands may behave differently."},{"question":"Can a script read the progress messages?","answer":"The implementation includes progress in JSONL item.updated events for the relevant tool call. A script should keep the final result separate from those intermediate updates."},{"question":"What if the tool needs an answer?","answer":"The client can surface a waiting state and handle supported input requests during the task. Check the request in the original session before deciding whether to continue."},{"question":"Does closing a session guarantee the remote job stopped?","answer":"No. The implementation can request cancellation for a pending task. The server's recorded outcome is the evidence to check before assuming the work stopped or starting it again."}]
---

OpenAI published Codex CLI 0.180.0 on December 23 with support for following long running tool tasks after a server accepts them. Developers can see progress in the interactive terminal and in scripted runs while they wait for an answer or a request for input.

## News Summary

The [official Codex release](https://github.com/openai/codex/releases/tag/rust-v0.180.0) appeared at 01:47 UTC on December 23. It changes the way Codex handles a tool that can acknowledge a request immediately but needs more time to return the result.

A compatible Model Context Protocol server can give Codex a task identifier. Codex can use that identifier to check the existing job, surface changes and collect the result when it is ready. The user can see whether the job is working or needs attention.

For a developer watching a quiet terminal, the difference matters. A server compiling a report and a server waiting for a decision may have looked equally inactive. The next useful action in those two situations is different.

## What Happened

The release brings together two changes. The [first implementation](https://github.com/openai/codex/pull/68372) handles the task itself. The [second change](https://github.com/openai/codex/pull/68972) carries status information back to the terminal and applications that read Codex events.

In a simple tool interaction, the client asks for something and receives a result. A longer job can return an acknowledgment first. Think of a service that accepts a request to analyze a large collection of build records and immediately assigns it a reference number.

The new handling applies when the client and server have negotiated task support. Once the server accepts the task, the implementation releases the slot used for the initial call. Codex can keep checking the existing task while allowing other calls to proceed.

A server can also ask for information after accepting the job. The implementation describes handling repeated input requests and forwarding the completed tool result back to the original conversation. The progress feature gives users a way to see those changes before the result arrives.

## Why It Matters

Consider a developer investigating a slow build. A connected service needs several minutes to compare results across releases. It starts collecting logs and then asks which of two branches should serve as the comparison point.

A user who sees only a waiting terminal might spend five more minutes expecting a report. Someone who sees that input is needed can choose the branch. If the service is still working, the same visibility can discourage starting a second expensive analysis.

This example illustrates the interaction. A particular build service would need to support the relevant protocol behavior to produce it.

The difference also matters for people building wrappers around Codex. A dashboard can distinguish a request that has been accepted from one that has delivered usable output. A queue can mark a job as waiting for a person without treating its original submission as a failure.

There is a separate reliability benefit in how status checks are retried. If a response to a progress check is lost, the original operation may still be running. Repeating the initial call could create a second report or consume more resources. Checking the existing identifier gives the client a narrower recovery option.

## Key Details

### How the client follows a job

The implementation describes polling with `tasks/get` and responding to supported input requests through `tasks/update`. It allows retries for temporary polling problems within the call deadline. The original tool invocation should remain a single operation through those checks.

| Stage | What the client has learned | What remains uncertain |
| --- | --- | --- |
| Accepted | The server supplied a task reference | Whether the work will succeed |
| Working | A progress update arrived | How much time is left |
| Waiting for input | The operation needs a response | Whether the requested choice is appropriate |
| Result returned | The tool produced an outcome | Whether the output meets the user's goal |
| Interrupted | The client stopped following the operation | What the remote service finally recorded |

A progress message can describe a phase without giving a reliable estimate of completion time. A label saying that files are being processed does not tell you how many remain.

### Where progress appears

The terminal interface updates the matching tool row and clears its progress when the operation finishes or is interrupted. The change also covers human readable output from `codex exec`.

For consumers of structured output, the implementation adds a `progress` field to relevant `item.updated` events in the JSON Lines stream. It associates updates with the original thread, turn and tool call. That association matters when several operations overlap or a developer switches conversations.

The client can suppress repeated updates and combine pending messages for a slow consumer. A script that counts lines to estimate work completed could therefore produce misleading numbers. Use the most recent meaningful state and keep the final outcome in a separate field.

### Other changes in the release

OpenAI also added an effort option to `codex exec` and `codex review`. Local runs gain controls for response detail and summaries. The release notes describe new ways to configure web search and memory reads for local execution.

Eligible sessions with workspace write access now default to automatic approval review, subject to explicit reviewer choices and managed policies. That setting concerns how actions are reviewed. It is separate from whether a remote tool can report progress.

## Who Is Affected

Developers using tools that submit lengthy work to a service have the clearest reason to inspect the update. A large report, an indexing job or a remote analysis can spend much of its time beyond the local terminal.

Teams that parse command output should also check their integrations. A parser that assumes every update contains the final answer could forward a status message into a report. A parser that discards unfamiliar fields may continue working but miss the new visibility.

Someone who uses Codex only for a short local explanation may see little difference from the MCP change. The server, tool and mode of operation all affect what appears.

## What Happens Next

A useful trial starts with a harmless task on a compatible test service. Record how many original calls reach the server and how many status checks follow. Let the service report two phases, ask a question and then return a recognizable result.

Check that a person using the terminal can identify the question and that a script receives the final answer once. Repeat with two overlapping tasks. The progress of one should stay attached to the correct task after the other completes.

For a recovery check, simulate a temporary failure in a status lookup within a controlled test. Count the original submissions again. A repeated lookup should leave that count unchanged. Inspect the service's own record if a cancellation occurs during the test.

These are suggested checks for local integrations. The maintainers describe tests for concurrent calls, interruptions, timeouts and input requests. The public changes cannot establish how every external server handles those situations.

For anyone reporting a problem, three timestamps can help a maintainer locate the delay. Record when the server accepted the task, when the last progress update appeared and when the final result reached the client. Use the same time zone for all three. If a result never arrived, say which record is missing. A log that ends at the last update can otherwise make a stalled client and a slow service look identical.

## What We Know and Do Not Know

The release confirms client support for following eligible tasks and showing their progress. The implementation records describe the messages, retry boundaries and cancellation requests involved.

The announcement gives no general speed improvement for the underlying operation. A five minute computation can still take five minutes. The value is knowing whether the server is working, waiting for someone or returning a result.

It also leaves a practical question for each integration. What happens on the server after a connection disappears? Until the destination confirms the outcome, operators should keep the original task reference and check it before submitting the same work again.

## Key Takeaways

- Codex CLI can follow a task identifier returned by a compatible MCP server.
- The terminal and codex exec can display progress while the final result is pending.
- A polling retry checks an existing task and should leave the original tool invocation alone.

## Related Reading

- [AI Code Review Checklist Before You Merge Generated Code](/articles/ai-coding-assistant-code-review-checklist/)
- [The GitHub Actions Workflow Developers Are Quietly Adopting](/articles/github-actions-automation/)

## FAQ

### When was Codex CLI 0.180.0 published?

The official GitHub release was published at 01:47 UTC on December 23, 2026. That was 7:17 a.m. in India on the same day.

### What does MCP mean in this release?

Model Context Protocol is the interface involved when Codex communicates with a supporting tool server. The change concerns servers that can accept a call and return a task identifier before completing the work.

### Will every command show a progress bar?

No. The implementation surfaces status information for supported tasks. It can display a short status message even when the server has no percentage to report. Ordinary commands may behave differently.

### Can a script read the progress messages?

The implementation includes progress in JSONL item.updated events for the relevant tool call. A script should keep the final result separate from those intermediate updates.

### What if the tool needs an answer?

The client can surface a waiting state and handle supported input requests during the task. Check the request in the original session before deciding whether to continue.

### Does closing a session guarantee the remote job stopped?

No. The implementation can request cancellation for a pending task. The server's recorded outcome is the evidence to check before assuming the work stopped or starting it again.
