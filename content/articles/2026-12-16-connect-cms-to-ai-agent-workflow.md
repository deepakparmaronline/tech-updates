---
title: "How to Connect a CMS to an AI Agent Workflow With Drafts"
description: "Connect an AI agent to WordPress with a draft workflow. Map fields, verify the saved post and prevent duplicate articles when a request times out."
category: "AI Agents"
author: "Tech Updates"
date: "2026-12-16"
readingTime: "8 min read"
featuredImage: "/images/connect-cms-to-ai-agent-workflow.webp"
featuredImageAlt: "Connect Your CMS. From draft to review. A red pencil on a stack of completely blank cream paper with a binder clip."
tags: ["AI agents","WordPress","Editorial workflow"]
keyTakeaways: ["Separate writing a draft from permission to publish it.","Save the CMS record ID alongside the original assignment.","Check for a saved post before repeating a request that timed out."]
faqs: [{"question":"Do I need a plugin to connect WordPress?","answer":"Standard posts are available through the WordPress REST API. Check whether your host permits the authentication method and whether the fields you need belong to a plugin with its own interface."},{"question":"Can the agent update an existing page?","answer":"Yes, if your integration supports that content type and the account has permission. Pass the verified record ID and check the current version for human edits before making a change."},{"question":"What should I do with a Markdown draft?","answer":"Convert it to the format the destination editor accepts. Preview a table, a list, a heading and a link before relying on the conversion for a full article."},{"question":"Can a workflow run without publishing anything?","answer":"Yes. Give the connector permission to create drafts and leave the final publication action with an editor. Confirm the status returned by the CMS after each write."},{"question":"How do I stop the same article appearing twice?","answer":"Assign each brief a unique reference and allow only one worker to claim it. Save the returned post ID. Check unresolved requests before sending another create operation."},{"question":"Where should an API credential live?","answer":"Store it in the approved credential manager for the integration. The drafting model needs the brief and permitted source material. Keep the secret out of prompts, post content and routine logs."}]
---

## Short Answer

Connect your CMS to an AI agent by putting a small integration between the model and the publishing API. Have the agent return a title, summary and body. Let the integration check those fields, create a draft and save its ID. Read the draft back before sending it to an editor.

For WordPress, a practical first milestone is one approved brief that produces one unpublished post, even if the same job runs twice. You can prove that with a short test article before connecting the rest of your editorial calendar.

## What the Question Really Means

Suppose a museum updates its visitor guide every month. A staff member supplies opening hours, ticket prices and accessibility notes. A writer turns those facts into a readable page. An editor checks the details against the booking system.

Where should the agent fit? It can organize the brief and suggest wording. A separate piece of software can decide which site receives the result, which fields it may change and whether the job needs a new post at all.

That last decision matters. A December exhibition announcement might deserve a fresh article. A change to permanent opening hours belongs on an existing page. If the integration treats every request as a new article, readers may find several versions of the same guide with conflicting instructions.

Write down the intended operation before choosing a tool. For this example, the assignment is to prepare a new exhibition announcement for review. The existing visitor guide stays untouched.

## How It Works

The [WordPress posts reference](https://developer.wordpress.org/rest-api/reference/posts/) describes a collection of posts and individual records. Send a creation request to the collection. To change an existing post, address its specific ID. The distinction gives you a reliable way to continue work after the first save.

An integration can be a small service you maintain or a workflow builder with an HTTP request step. In either case, keep a record of each assignment outside the model conversation. A table with a unique brief reference, destination site, post ID, current state and last confirmed change is enough for a simple pilot.

| Value | Who supplies it | What the integration checks |
| --- | --- | --- |
| Brief reference | Editorial queue | One active assignment per reference |
| Title | Drafting agent | Present and appropriate for the assigned topic |
| Body | Drafting agent | Allowed formatting and valid links |
| Category | Editorial settings | A valid ID for this site |
| Status | Integration | Draft on the first save |
| Post ID | CMS response | Belongs to the intended site and brief |

The [WordPress authentication handbook](https://developer.wordpress.org/rest-api/using-the-rest-api/authentication/) describes application passwords for remote requests over HTTPS. An authorized site manager can provide a dedicated account with the capabilities the workflow actually needs. Keep the connection details in the integration. Someone editing the brief should be able to change a sentence without changing the account or destination.

## Practical Steps

### Start with a disposable example

Use a staging site and a fictional exhibition. Put three facts in the brief. The show opens on January 8, admission is free and the gallery closes at four. Ask for a title, one sentence of summary and a short paragraph. Tell the writer to leave out any detail the brief does not establish.

Include one question the brief cannot answer, such as whether parking is available. A useful result flags that omission for the editor. A claim about free parking is a failed test even if the API accepts the draft.

### Build the request from allowed fields

Map the approved result to the fields your CMS expects. Here is an illustrative body for a request to the WordPress posts collection at `/wp-json/wp/v2/posts`.

```json
{
  "title": "Winter exhibition opens January 8",
  "excerpt": "Admission to the winter exhibition is free.",
  "content": "<p>The winter exhibition opens January 8. The gallery closes at 4 pm.</p>",
  "status": "draft"
}
```

Set the status in your own workflow. If the model returns an extra field asking for immediate publication, reject the unexpected field. Use a proper JSON encoder so quotes and line breaks in a title survive the trip.

### Check the saved version

Record the ID from the response. Retrieve that post with the same authorized account and compare the title, opening date, status and assigned category. Open the preview in the editor. A successful response tells you a request worked. Only the saved record and preview tell you what the editor received.

Try an actual formatting problem next. Put a table of dates in the brief, add a link to a public information page and include an apostrophe in the title. Check the preview at phone width. Links that work in a writing tool can break when a CMS changes a relative path.

### Send the same brief through again

Use the original brief reference. When the workflow finds the saved ID, have it report that the draft already exists. Count the matching posts in the CMS. There should be one.

Now change the closing time in the original brief. This time request a revision explicitly. If an editor has changed the draft since the previous save, stop and show both versions. A simple check of the saved modification time can flag a likely conflict. For concurrent editing, use any version controls the destination supports and keep an editor involved when a safe update cannot be guaranteed.

## Common Problems

The most confusing failure happens when WordPress saves a post but the response never reaches your workflow. The job looks unfinished. Sending the same creation request again may produce a second draft.

Mark the assignment as awaiting confirmation. Check recent drafts under the integration account and compare the site, title, time and brief details. If the CMS supports a searchable unique external reference, use it. Ask an editor to resolve ambiguous matches before another write.

Another common surprise is a missing custom field. A search description supplied by a plugin might appear in the dashboard but have no writable field in the standard post request. Consult the plugin documentation and read back a test value before adding it to the required fields.

If the images disappear, check whether the editor received a media reference it can actually resolve. A path on the machine that generated the draft will usually mean nothing to the server displaying the article.

## What Does Not Work

A title makes a poor record key. Two branches of a museum might both publish “Holiday opening hours.” A human can also rename the article after reviewing it. Store the site and record ID together.

A long prompt promising careful behavior cannot enforce account permissions. Test what the connection allows with a harmless draft in staging. If the only available connection has wider access than the workflow needs, resolve that design problem before using it on live material.

Avoid retrying every error in the same way. A temporary service interruption may clear. An invalid category will continue to fail until someone corrects the mapping. A missing permission needs review by the account owner.

## Safety and Limitations

Treat imported text as material to process. A sentence inside a document should have no power to change the destination, approve itself or request access to another site. Keep editorial rules separate from the facts the agent reads.

Start with public source material and keep a short record of what changed. For the museum example, an editor should be able to trace the date and price to the brief and see which version reached WordPress. Avoid keeping a second copy of confidential correspondence in routine logs.

Measure the first ten assignments by time to approved draft, corrections needed and duplicate records. A fast first draft with a long cleanup queue may cost more than the original process. The strongest sign that the connection works is an editor who can find the right draft, verify the facts and finish the job without searching through automation logs.

## Key Takeaways

- Separate writing a draft from permission to publish it.
- Save the CMS record ID alongside the original assignment.
- Check for a saved post before repeating a request that timed out.

## Related Reading

- [What Does AI Agent Deployment Cost per Completed Task?](/articles/ai-agent-deployment-cost/)
- [AI Automation Needs a Human Gate, Not Full Autopilot](/articles/ai-automation-human-review-gates/)

## FAQ

### Do I need a plugin to connect WordPress?

Standard posts are available through the WordPress REST API. Check whether your host permits the authentication method and whether the fields you need belong to a plugin with its own interface.

### Can the agent update an existing page?

Yes, if your integration supports that content type and the account has permission. Pass the verified record ID and check the current version for human edits before making a change.

### What should I do with a Markdown draft?

Convert it to the format the destination editor accepts. Preview a table, a list, a heading and a link before relying on the conversion for a full article.

### Can a workflow run without publishing anything?

Yes. Give the connector permission to create drafts and leave the final publication action with an editor. Confirm the status returned by the CMS after each write.

### How do I stop the same article appearing twice?

Assign each brief a unique reference and allow only one worker to claim it. Save the returned post ID. Check unresolved requests before sending another create operation.

### Where should an API credential live?

Store it in the approved credential manager for the integration. The drafting model needs the brief and permitted source material. Keep the secret out of prompts, post content and routine logs.
