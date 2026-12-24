---
title: "OpenClaw Beta Protects Archived Chats After Failed Updates"
description: "OpenClaw changes how cleanup checks archived chats after a failed upgrade. See what the beta preserves, where gaps can remain and how restart queues change."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-24"
readingTime: "9 min read"
featuredImage: "/images/openclaw-beta-chat-archive-recovery.webp"
featuredImageAlt: "OpenClaw Beta. Keeping archived chats. A partially open metal filing drawer with folders."
tags: ["OpenClaw","AI agents","Chat history","Software updates"]
keyTakeaways: ["The beta checks for evidence of a chat in the database before removing an archived original.","A database file alone cannot establish that every conversation survived an upgrade.","Incoming messages and background results now receive different treatment after a restart."]
faqs: [{"question":"Which OpenClaw version includes the changes?","answer":"The project lists them in v2026.12.21-beta.2, published on December 23. Check your installed build and release channel before assuming the fixes are present."},{"question":"Does this recover conversations already deleted?","answer":"The announcement describes preserving archived copies and handling rollback. It gives no guarantee that content removed from every available copy can be reconstructed."},{"question":"Does automatic cleanup use the new check?","answer":"Yes. The implementation places the check in a shared step used by both manual and automatic cleanup. That matters for people who never run a cleanup command themselves."},{"question":"What does chats-not-in-database mean?","answer":"It is a reason the cleanup preview can give for keeping an original. The check could not establish the required match. Investigate the affected chat and storage before removing anything."},{"question":"Does faster message saving mean faster replies?","answer":"A message can be stored immediately while an agent is still busy. The scheduling change affects which waiting task goes next. Model response time and ongoing work still matter."},{"question":"Should I move a production installation to the beta?","answer":"Review your normal release policy and test the upgrade on an isolated copy first. A team with important history should verify its backup and recovery process before changing channels."}]
---

OpenClaw published a beta on December 23 that changes how the AI agent platform protects chat history when an upgrade fails. The release also changes how a busy Gateway handles incoming messages after a restart, giving people a better chance to reach an agent before it works through a backlog.

## News Summary

The [OpenClaw v2026.12.21-beta.2 release](https://github.com/openclaw/openclaw/releases/tag/v2026.12.21-beta.2) addresses a sequence in which older conversations could disappear from view after an update rolled back. The archived files could still exist even though the active database lacked the chats. A later cleanup could then remove the surviving originals.

The beta adds a check before that removal. It also addresses access to imported conversations after a rollback and a later attempt to update. Those changes matter most to people carrying older file based chat histories into a newer installation.

GitHub records the release at 14:11 UTC on December 23, or 7:41 p.m. in India. The date in the version name is earlier than the publication date. This is a beta release, so administrators should check which build their system actually runs.

## What Happened

### A successful import could outlive its database

An upgrade can do several jobs before it is ready to serve users. It may move existing conversations into a database, verify the import and put the original files in an archive. A failure later in startup can still cause the software to return to the previous version.

The [project's rollback investigation](https://github.com/openclaw/openclaw/issues/230341) describes a controlled reproduction with two agents. One already had a conversation in a database. The other had three older transcripts waiting for their first import. The investigator arranged for the update to stop after the data preparation step and before the new service was ready.

That timing is important. A record indicating that the import succeeded could be accurate at the moment it was written. After rollback removed the new database, that record was no longer sufficient evidence that the conversations were available.

On another attempt, an agent could have a database again without the conversations from the first import. A cleanup process looking only for an earlier success and an existing database could reach the wrong conclusion.

### Cleanup now looks for the chat itself

The [change to archive cleanup](https://github.com/openclaw/openclaw/pull/230494) describes a check against the contents of the agent's database. For the ordinary imported history covered by the change, the process looks for the conversation identifier and compares a message with the original file.

The extra comparison addresses a subtle problem. An automated task might repeatedly use the same conversation identifier. If a fresh conversation appeared under that identifier after a rollback, a search for the identifier alone could mistake the new conversation for the old one.

## Why It Matters

A personal assistant may spend months collecting preferences, decisions and the reasons behind them. A team might use a separate agent for each project. In either setting, a working chat window tells you very little about the history attached to another agent.

Consider an operations team that uses one agent for current requests and another for weekly planning. After an update, the current agent replies normally. The planning agent also opens, but its last three discussions about a supplier change are absent. A basic check of service availability would pass.

If the older files remain on disk, the team still has material to investigate. If cleanup removes the only originals, a separate backup may become the only remaining source. That makes the timing of maintenance important even for users who rarely look inside the storage directory.

The difference also changes what a team should record during an upgrade. A total number of conversations can hide a loss in one agent if another agent created new sessions. A small sample of known conversations per agent can reveal a problem that the total misses.

## Key Details

### What the archive check can establish

The implementation says the first message the database holds for a chat must be present in the original file for the ordinary comparison. Where the relevant file or database cannot be read, the process keeps the original. The cleanup preview can report `chats-not-in-database`.

| Observation | What it tells an operator | Useful follow up |
| --- | --- | --- |
| The service starts | The current build can run | Open an older conversation for each agent |
| A chat identifier exists | A record uses that identifier | Compare recognizable messages |
| The opening message matches | There is evidence of shared content | Inspect a middle exchange and the end |
| The archive remains | Cleanup retained a copy | Review the reason before changing storage |

The change description identifies limits. A check of one message can miss a gap later in a transcript. The handling of chats moved to cold storage or a database archive can rely on the identifier alone. Some older formats can also leave files on disk because the import assigned new message identifiers.

The result is a better basis for a cleanup decision, with less certainty than a complete comparison of every message. Administrators who need a full history for project records should keep their own verification process.

### What changes when the Gateway restarts

A separate [Gateway persistence change](https://github.com/openclaw/openclaw/pull/230452) describes a busy conversation where an incoming message was still waiting 93 minutes after a restart alongside 43 older command results. The maintainers reported that example to explain a failure mode. It is not a typical waiting time for all users.

The beta saves incoming messages promptly after restart. A related [queue scheduling change](https://github.com/openclaw/openclaw/pull/230481) lets a person's message take a turn ahead of waiting background results when the active turn finishes.

The queue still has to make progress on background work. The implementation describes a rule that gives the oldest eligible waiting entry a turn after five consecutive messages from people. A request to send immediately and an interrupt retain their own priority.

That creates a practical difference for someone watching a long task. A correction such as “use the revised folder” can reach the agent earlier. It does not undo work the agent already completed.

## Who Is Affected

The archive change deserves the most attention from people upgrading installations that contain older transcripts, especially after an interrupted upgrade or an automatic return to a previous build. Anyone responsible for multiple agents should check each history separately.

The restart change matters in a different setting. An agent that runs commands or delegates work can receive many results while a person is waiting to correct its instructions. Users of a quiet personal conversation may see little difference.

Teams that monitor storage may notice that some archived files remain longer. Check the reason given by the preview before classifying that space as waste. A file retained because the database could not be read may deserve investigation even when the current chat appears normal.

## What Happens Next

For a planned upgrade, prepare a small record of the existing state. Note the installed version, agent names and a few conversation dates. Choose one older transcript, one recent transcript and one that spans several work sessions. Keep the contents private.

After the change, open the same examples. Compare the first exchange, an exchange near the middle and the last response. Check attachments separately when they matter to the work. If an example is missing, preserve the available files and record the sequence of update attempts before asking for help.

For a restart test, use a disposable conversation without external actions. Send one clearly labeled message while background results are waiting. Record when the message appears, when the agent starts handling it and when the reply arrives. Those three times reveal whether a delay involves saving, scheduling or the work itself.

A useful issue report can include version numbers, the update route, whether rollback occurred and which type of history was missing. Avoid posting private transcripts or a complete database in a public issue.

## What We Know and Do Not Know

The beta notes confirm changes to rollback behavior, archive retention and message scheduling. The engineering records explain the conditions that motivated the fixes and describe some limits of the comparisons.

They do not establish how many installations experienced the problem or whether every previously affected conversation can be restored. The number of files in one reproduction cannot answer either question.

For someone facing an empty history today, the first practical question is whether an original or independent backup still exists. For someone planning a future upgrade, the strongest check is whether the conversations they rely on remain readable after the new version starts.

## Key Takeaways

- The beta checks for evidence of a chat in the database before removing an archived original.
- A database file alone cannot establish that every conversation survived an upgrade.
- Incoming messages and background results now receive different treatment after a restart.

## Related Reading

- [OpenClaw Beta Lets Backup Models Resume After Quota Limits](/articles/openclaw-beta-tool-result-recovery/)
- [What Does AI Agent Deployment Cost per Completed Task?](/articles/ai-agent-deployment-cost/)

## FAQ

### Which OpenClaw version includes the changes?

The project lists them in v2026.12.21-beta.2, published on December 23. Check your installed build and release channel before assuming the fixes are present.

### Does this recover conversations already deleted?

The announcement describes preserving archived copies and handling rollback. It gives no guarantee that content removed from every available copy can be reconstructed.

### Does automatic cleanup use the new check?

Yes. The implementation places the check in a shared step used by both manual and automatic cleanup. That matters for people who never run a cleanup command themselves.

### What does chats-not-in-database mean?

It is a reason the cleanup preview can give for keeping an original. The check could not establish the required match. Investigate the affected chat and storage before removing anything.

### Does faster message saving mean faster replies?

A message can be stored immediately while an agent is still busy. The scheduling change affects which waiting task goes next. Model response time and ongoing work still matter.

### Should I move a production installation to the beta?

Review your normal release policy and test the upgrade on an isolated copy first. A team with important history should verify its backup and recovery process before changing channels.
