---
title: "Dify 1.21.1 Adds a Beta Plugin for Claude Code and Codex"
description: "Dify users can build and test apps from local coding agents. The release also adds MCP access choices and a required upgrade order for workflow workers."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-25"
readingTime: "9 min read"
featuredImage: "/images/dify-1-21-1-claude-code-codex.webp"
featuredImageAlt: "Dify 1.21.1. Building apps with agents. A laptop seen from the side in a studio."
tags: ["Dify","Claude Code","Codex","MCP"]
keyTakeaways: ["The plugin builds and tests Dify drafts from a local session and asks before publishing.","Workspace access and permission to make changes are separate decisions for MCP clients.","Operators need updated resume workers before other components write the new checkpoint format."]
faqs: [{"question":"When did Dify release version 1.21.1?","answer":"GitHub records the release on December 25, 2026 at 04:20:58 UTC. The main release is marked as a regular release, while the included agent plugin carries a beta label."},{"question":"Does the plugin work in a remote coding session?","answer":"The tagged guide requires Claude Code or Codex running locally. A remote session cannot use the sign in state or command line installation on your computer through this setup."},{"question":"Can a developer review the app before it goes live?","answer":"Yes. Dify describes a proposal and draft testing process followed by a publication decision. Review both the draft results and its destination before approving that step."},{"question":"Do I need a microphone to use Point and Talk?","answer":"No. The canvas accepts a typed request. Voice input requires a configured default model for speech recognition, according to the release notes."},{"question":"What changes for an MCP client that only inspects apps?","answer":"The user can limit access to reading and select the workspace scope. Some operations that can expose sensitive information require write access even if their names sound like simple downloads."},{"question":"Why does worker order matter during an upgrade?","answer":"New components can save paused runs in a format the previous workers cannot read. The team responsible for resuming those runs needs compatible workers available throughout the transition."}]
---

Dify released version 1.21.1 on December 25 with a beta plugin that lets Claude Code and Codex users build and test workflow apps from a local coding session. The user gets to review the proposed app and decide when to publish it.

## News Summary

The [official GitHub release](https://github.com/langgenius/dify/releases/tag/1.21.1) appeared at 04:20:58 UTC, or 9:50 a.m. in India. It gives developers a way to move from a plain language description to a working draft in a Dify workspace. People who prefer the visual editor can also point to a part of a workflow and request a change by typing or speaking.

The release introduces a separate choice about what connected agents can do in a workspace. Users can limit an MCP client to reading or allow changes, then choose how broadly that grant applies.

For operators, the most immediate issue may be an upgrade requirement. A change to how paused workflows are saved means an installation running a mix of old and new workers needs a specific rollout order.

## What Happened

### A coding session can now produce a Dify app

Dify's [plugin guide for the 1.21.1 release](https://raw.githubusercontent.com/langgenius/dify/1.21.1/connectors/agent-plugin/README.md) describes a setup process that installs a matching version of difyctl, checks the server, opens a browser for sign in and asks the user to choose a workspace. The command line tool provides the connection between the coding agent and Dify.

The user describes an app, such as a workflow that reads a support question and produces a draft reply based on an approved policy. The agent can prepare a specification, build the app, import it into the selected workspace and run draft tests. Publication comes after the user agrees.

The [implementation record for the plugin](https://github.com/langgenius/dify/pull/48564) describes a diagnostic tool that checks the installation, server connection and account state. That distinction can help developers work out whether a failed attempt came from a connection problem or from the design of the app itself.

Dify identifies the plugin as a beta. The version number on the main platform release therefore tells only part of the story for teams considering it for production work.

### The canvas gets a smaller editing loop

A developer who already has an app may only need to change one instruction. Point and Talk lets a user select a node or blank area in a Workflow or Chatflow and describe the desired edit. Dify says the change appears in the draft and can be undone.

A team could use this to revise the wording of a response or connect two existing steps. Speaking requires a default speech recognition model. A written request can serve the same purpose in an office where voice input would be inconvenient.

## Why It Matters

Building a workflow often involves someone who knows the business rule and someone who knows the software. A request such as “route refund questions to the support team” sounds complete until the first example arrives with a missing order number.

The new process gives those two people an opportunity to examine actual draft behavior before approving a release. The business owner can supply a normal case, an incomplete request and an exception. The developer can compare the result of each run with the expected action.

For example, an internal returns assistant might need to handle three situations.

| Sample request | Expected draft behavior |
| --- | --- |
| Order number and reason supplied | Prepare the appropriate next step |
| Order number missing | Ask for the missing detail |
| Exception outside the written policy | Flag the case for a person |

These are proposed acceptance tests for a hypothetical app. Dify has not claimed that its plugin can infer a particular company's policy from a short request. Someone still has to decide what counts as a correct result.

The distinction becomes more important when a generated workflow can contact customers or update a record. A draft that produces fluent text can still select the wrong destination. Inspect the actual connections and use harmless test data before allowing real actions.

## Key Details

### Local session and cloud workspace mean different things

Dify's tagged instructions list Dify Cloud and supported installations managed by customers. They specify version 1.20 or later for the usual self hosted setup and describe a separate requirement for version 1.19 with its OpenAPI feature enabled.

The coding session itself must run on the user's computer under the documented setup. A cloud session launched from a desktop interface can still execute elsewhere. That remote environment cannot see the command line utility or browser approval stored on the local machine. Someone using a hosted Dify workspace can still meet the requirement by running the coding agent locally.

### Access choices for connected agents

The release puts MCP client connections under Agent access via MCP in account settings. MCP stands for Model Context Protocol, a way for applications to expose tools and information to an AI client. Dify describes a common OAuth sign in process and controls for reviewing or disconnecting clients.

A user can choose the current workspace or all workspaces they belong to. They can also choose whether the client may make changes. Existing user permissions continue to apply. Dify puts some sensitive operations, including exporting a workflow definition, behind write access because the export could disclose confidential information.

For a team trying the feature, a reasonable starting point is one test workspace. A request to inspect an app and a request to build one can justify different levels of access.

## Who Is Affected

Developers who already use Claude Code or Codex locally have the most direct reason to examine the plugin. People who work mainly in Dify Studio may find the canvas controls more relevant. Administrators have a separate reason to review which clients users connect and how workspace boundaries are applied.

Teams with custom interfaces should also read the changes to published app responses. Dify says its published streams omit several pieces of internal execution information, including inputs and outputs for individual nodes and some usage details. A dashboard that previously relied on those fields needs a compatibility check.

The release also changes the web application build and startup process for custom deployments. Dify says its official web image handles the new entry point. Teams maintaining their own build scripts should review the versioned upgrade notes.

## What Happens Next

For administrators planning a rolling update, Dify recommends replacing the workers that resume paused workflows first. The new Graphon component can read older saved replies and writes version four checkpoints when work pauses. A worker still running 1.21.0 cannot read the newer format.

Consider an approval flow that pauses on Friday and receives a reply on Monday. The component saving Friday's work and the one reading it on Monday may be running different software. A test that starts and finishes immediately would miss that problem.

Dify advises draining older consumers before upgraded components can create the new checkpoints. During a rollback it recommends keeping compatible resume workers available until affected runs finish. Its verification guidance includes testing a pause and resume and checking the public sign in path for installations using MCP.

For a product team, a useful first trial is a disposable app with a known result. Compare the draft against existing examples and record how much revision it needs before deciding whether to expand access.

## What We Know and Do Not Know

The release and tagged instructions establish the intended plugin workflow, its local execution requirement and the access settings available for MCP clients. The main release is available on GitHub. That does not establish which features have appeared in every hosted tenant.

The project describes improvements in Studio performance, but the release does not provide a measured time saving for the example support workflow above. A team evaluating the plugin should count review time, failed drafts and corrections alongside initial generation time.

There is also no reason to assume that a successful draft run validates every external integration. A useful release decision still depends on what the app reads, what it changes and who approved the result.

## Key Takeaways

- The plugin builds and tests Dify drafts from a local session and asks before publishing.
- Workspace access and permission to make changes are separate decisions for MCP clients.
- Operators need updated resume workers before other components write the new checkpoint format.

## Related Reading

- [How to Open Claude Code in the Terminal](/articles/how-to-open-claude-code-in-terminal/)
- [What Is an n8n Workflow? A First Example With No API Key](/articles/what-is-an-n8n-workflow/)

## FAQ

### When did Dify release version 1.21.1?

GitHub records the release on December 25, 2026 at 04:20:58 UTC. The main release is marked as a regular release, while the included agent plugin carries a beta label.

### Does the plugin work in a remote coding session?

The tagged guide requires Claude Code or Codex running locally. A remote session cannot use the sign in state or command line installation on your computer through this setup.

### Can a developer review the app before it goes live?

Yes. Dify describes a proposal and draft testing process followed by a publication decision. Review both the draft results and its destination before approving that step.

### Do I need a microphone to use Point and Talk?

No. The canvas accepts a typed request. Voice input requires a configured default model for speech recognition, according to the release notes.

### What changes for an MCP client that only inspects apps?

The user can limit access to reading and select the workspace scope. Some operations that can expose sensitive information require write access even if their names sound like simple downloads.

### Why does worker order matter during an upgrade?

New components can save paused runs in a format the previous workers cannot read. The team responsible for resuming those runs needs compatible workers available throughout the transition.
