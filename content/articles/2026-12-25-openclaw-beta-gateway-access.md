---
title: "OpenClaw Beta Keeps Read Only Limits Across Restarts"
description: "OpenClaw fixes how a Gateway restart handles read only requests and when workers stop after access changes. See what the beta can and cannot restore."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-25"
readingTime: "9 min read"
featuredImage: "/images/openclaw-beta-gateway-access.webp"
featuredImageAlt: "OpenClaw Beta. Access after a restart. A blank access badge beside a door reader."
tags: ["OpenClaw","AI Agents","Gateway","Access Control"]
keyTakeaways: ["The new beta preserves the sender's read restriction when work resumes across Gateway restarts.","A change to a person's role can now stop delegated work running with that person's rights.","The fix cannot recover a restriction already missing from an older saved record."]
faqs: [{"question":"When did the new OpenClaw beta appear?","answer":"GitHub records the publication of version 2026.12.21-beta.3 on December 24, 2026 at 09:58:30 UTC. The date embedded in the version label differs from the publication date."},{"question":"Is this a stable OpenClaw update?","answer":"GitHub marks the build as a prerelease. Check which version your installation runs before assuming these changes apply to your own workflows."},{"question":"Which requests does the restart change cover?","answer":"The project describes work passed from one chat to another with a restriction on writes. Recovery should preserve the original restriction while leaving permitted work available."},{"question":"Does the change repair every old saved request?","answer":"No. The maintainer says the fix cannot recreate a restriction an older build already left out. Review uncertain work using the original assignment and available records."},{"question":"Can a user stop a job they did not type directly?","answer":"The project says users can stop work running under their own rights even if another event initiated the turn. That does not give them control over unrelated users' jobs."},{"question":"Do the two permission fixes require a database migration?","answer":"The project describes both fixes as requiring no migration or new configuration. Review the full release notes for other changes that might affect an upgrade from your installed version."}]
---

OpenClaw's latest beta changes how an AI agent keeps its permissions when work resumes after a Gateway restart. It also stops more background tasks when the person whose access they use loses those rights.

## News Summary

OpenClaw published [version 2026.12.21-beta.3](https://github.com/openclaw/openclaw/releases/tag/v2026.12.21-beta.3) on December 24 at 09:58:30 UTC, or 3:28 p.m. in India. GitHub marks the release as a prerelease. The date in its name precedes the actual publication by several days.

Two changes matter for anyone who lets an agent hand work to another conversation or continue a task after the original user steps away. A request limited to reading should keep that restriction during recovery. Work that depends on a person's permissions should respond when those permissions change.

An earlier OpenClaw update dealt with the preservation of archived conversations after a failed update. This release addresses a different question. When unfinished work comes back, what is it still allowed to do?

## What Happened

### Recovery could retain the person and lose a limit

A Gateway coordinates work between conversations and tools. When a task is interrupted, the software can use a saved record to continue it. That record needs enough information to establish both where the result belongs and what the original sender allowed.

In the [project's account of the restart fix](https://github.com/openclaw/openclaw/pull/231472), a request passed between chats could lose a restriction after repeated interruptions. A recovery record still identified the requester, but the sender's limit on the work could be missing. An answer could return to the intended conversation while the task had a different set of permissions.

The change preserves the restriction alongside the requester as work resumes. The maintainer says the existing storage format already had room for that information. Work that was allowed to make changes should retain that ability.

### Delegated work now follows role changes more closely

A separate [change to work running under a user's rights](https://github.com/openclaw/openclaw/pull/231143) addresses what happens when someone loses access during a task. The contributor describes a situation where a direct conversation stopped after a role change while a worker acting for the same person remained active.

The fix ties more of that work to the person whose rights it uses. The project says a reduction in role now reaches workers contacted on the person's behalf, activity started by events in their chats and background commands associated with those workers.

The same change gives people a way to stop work using their rights even when they did not type the message that started it.

## Why It Matters

A manager asks an assistant to inspect a shared project board and list overdue tasks. The manager can normally change deadlines, but the assignment is a review. The assistant passes part of the work to another conversation.

Two different facts now have to travel together. The manager has access to the board. This particular request permits reading only. If the system simply restores everything the manager can normally do, the recovered job can have more power than the original request.

Now imagine the manager moves to a different department before the review finishes. The company removes responsibility for the project board. Even if the agent remembers the original assignment perfectly, it needs to account for the change in the manager's current access.

Those examples illustrate why the two fixes belong together. One preserves a restriction attached to a particular job. The other responds to a later change affecting the person. A long running assistant needs both pieces of information to make the right decision.

For someone reviewing agent activity, a chat transcript can tell only part of the story. A message that says “review complete” does not tell you what happened in another worker, whether any records changed or when the original user lost access.

## Key Details

### What the project checked

The contributor behind the recovery change reports comparing restricted work with ordinary work that had permission to write. The account describes tests on Linux using actual Gateway processes and scripted model responses. The contributor checked both the tool result and the state of the files involved.

According to that report, restricted work stayed within its limits on the corrected build, while the permitted work still completed. The contributor also describes a compatibility check using work originally started on an earlier published release.

The comparison is useful because a system that refuses everything could satisfy a narrow check for unwanted changes while breaking legitimate tasks. The reported results cover the cases the contributor examined. They do not establish how every outside integration behaves.

### What happens to a scheduled task

A chat can receive a new event without the original user typing a fresh message. The project describes changes to the decision about whether work can start on behalf of someone removed from an approved sign in list.

Where the required access is gone, the project says the event is refused with a reason. If the person still has another recognized route into the service, the outcome can differ. Removing one sign in method and removing all access are separate administrative decisions.

This distinction matters when someone changes teams. A routine report can still be useful after its original owner leaves. The organization needs to decide who should own future runs, whether that person has access to the same information and whether the recipients are still appropriate.

| Situation | Question for the person responsible |
| --- | --- |
| A review continues after maintenance | Does the job still carry its original limits? |
| A staff member changes role | Which active jobs depended on the previous role? |
| An automated report no longer starts | Does the recorded owner still have access? |
| A worker stops after a permission change | Which results had already reached another service? |

## Who Is Affected

The changes are most relevant to installations that delegate tasks between conversations, run scheduled work under a person's account or keep jobs active through Gateway maintenance. A team using short, direct chats may rarely encounter those conditions.

Administrators responsible for access reviews should pay particular attention to work that continues outside the visible conversation. A person responsible for a business process may only see a missed report. The platform team may have a notice explaining that its former owner no longer qualifies to run it.

People using the beta also face a practical distinction between stopping a job and undoing its effects. An email delivered before a role change may already be in a recipient's inbox. A ticket created in an external service may still exist. Check those systems before asking someone to repeat a partially completed job.

## What Happens Next

Teams considering the beta can start by identifying which jobs need a person to retain access throughout execution. For each recurring task, record the owner, approved purpose, destination and what should happen if the owner changes roles.

A useful review after planned maintenance is to check whether an interrupted task reached the expected destination and stayed within its original assignment. Compare the activity record with the receiving service's own history. An apparently successful reply can hide a missing result, while a stopped run may have completed part of its work.

If an old job has an uncertain record of its permissions, check the original request before deciding whether it should continue. The maintainer explicitly says the new code cannot reconstruct a restriction that was already missing. A fresh assignment with a clear owner may be easier to review than an ambiguous recovered job.

Organizations that normally wait for stable software should track the next regular release and compare its notes with the beta. The presence of a change in a prerelease does not tell an administrator which build a managed provider currently runs.

## What We Know and Do Not Know

The release notes and contributor records document the two changes, the reasoning behind them and the results of specific checks. They also describe limits on what the software can recover from older records.

Those sources do not establish how many real installations encountered the behavior, whether a particular customer experienced an unauthorized change or how quickly providers will adopt the build. A report about a software defect is insufficient evidence of an incident at any particular organization.

For an operator investigating a specific job, the most useful evidence remains the original request, the access in effect at the time and the result recorded by the destination. The beta improves how OpenClaw carries that information through an interruption. It cannot supply a missing history of every action that came before it.

## Key Takeaways

- The new beta preserves the sender's read restriction when work resumes across Gateway restarts.
- A change to a person's role can now stop delegated work running with that person's rights.
- The fix cannot recover a restriction already missing from an older saved record.

## Related Reading

- [OpenClaw Beta Protects Archived Chats After Failed Updates](/articles/openclaw-beta-chat-archive-recovery/)
- [Should AI Agents Have Their Own Identity and Permissions?](/articles/ai-agent-identity-and-access/)

## FAQ

### When did the new OpenClaw beta appear?

GitHub records the publication of version 2026.12.21-beta.3 on December 24, 2026 at 09:58:30 UTC. The date embedded in the version label differs from the publication date.

### Is this a stable OpenClaw update?

GitHub marks the build as a prerelease. Check which version your installation runs before assuming these changes apply to your own workflows.

### Which requests does the restart change cover?

The project describes work passed from one chat to another with a restriction on writes. Recovery should preserve the original restriction while leaving permitted work available.

### Does the change repair every old saved request?

No. The maintainer says the fix cannot recreate a restriction an older build already left out. Review uncertain work using the original assignment and available records.

### Can a user stop a job they did not type directly?

The project says users can stop work running under their own rights even if another event initiated the turn. That does not give them control over unrelated users' jobs.

### Do the two permission fixes require a database migration?

The project describes both fixes as requiring no migration or new configuration. Review the full release notes for other changes that might affect an upgrade from your installed version.
