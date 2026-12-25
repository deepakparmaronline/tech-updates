---
title: GitHub Actions Not Running on Schedule? Check These First
description: >-
  Scheduled GitHub Actions can appear broken when the real cause is branch
  state, schedule syntax, delays, or workflow configuration.
category: GitHub
author: Deepak Parmar
date: 2026-10-01T00:00:00.000Z
readingTime: 5 min read
featuredImage: /images/github-actions-scheduled-workflows.svg
tags:
  - GitHub Actions
  - CI/CD
  - automation
  - workflows
  - DevOps
keyTakeaways:
  - Filter Actions history by the schedule event before debugging the job.
  - >-
    Inspect the default branch, workflow activation and timezone when a
    scheduled run never exists.
  - >-
    Use an observable diagnostic workflow in a test repository; a successful
    manual run does not prove scheduled execution.
faqs: []
editorialFormat: flexible
editorialContribution: >-
  Read-only filtered CLI investigation, a safe signal-only workflow example with
  locally checked logging commands, and a verified UTC-to-India time conversion.
---
A workflow that runs when you press Run workflow, but never appears at the expected time, is a frustrating problem. Do not rewrite the job first. Find out whether GitHub created a scheduled run at all. A scheduled run that exists but fails needs a different fix from one that never starts.

## Inspect the event, not just the most recent run

Open the workflow's run history in Actions. Look for event type schedule, not just a successful manual run. If you work with the authenticated GitHub CLI, the following read-only command filters the history for the schedule event. Replace OWNER/REPO and the workflow filename with yours.

```bash
gh run list --repo OWNER/REPO \
  --workflow nightly.yml \
  --event schedule --limit 10 \
  --json event,headBranch,headSha,createdAt,startedAt,status,conclusion,url
```

The [GitHub CLI run list documentation](https://cli.github.com/manual/gh_run_list) describes the event and workflow filters. We checked the command-line options and JSON fields using the installed CLI on December 25, 2026; it was not run against a live repository to manufacture a result.

If a scheduled run is there, open its URL. A queued run points to execution capacity; a completed failure points to the job's own error. If the list is empty, move on to checking the default branch and the trigger.

## Work through the three cases

**No scheduled run at all:** inspect the YAML file on your repository's default branch, and verify that Actions and the specific workflow are enabled. GitHub schedules execute from that branch, not a feature branch where you tested a manual run. An inactive public repository may have scheduled workflows disabled after 60 days. In Enterprise Managed Users accounts, a deprovisioned scheduled-workflow actor can also prevent runs.

**The run is late:** compare the actual start timestamp with the schedule timezone. GitHub documents that high load, especially near the start of an hour, can delay or even drop scheduled jobs. Avoid scheduling everything at minute zero if exact timing isn't essential. Check [GitHub Status](https://www.githubstatus.com/) for a wider Actions incident before touching your pipeline.

**The run exists but the expected result is absent:** inspect the first skipped or failed job. Look for conditions that apply to workflow_dispatch but not schedule, required permissions, missing environment configuration, and application errors. A green manual run does not prove that the scheduled event uses the same branch or inputs.

GitHub's [events reference](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule) describes these scheduling constraints.

## Build a small signal-only diagnostic

If the workflow has too many moving parts, use a separate temporary diagnostic workflow in an appropriate test repository. It only prints the event, reference, commit and start time. It does not check out code, publish a release or modify a repository.

```yaml
name: Schedule signal check
on:
  schedule:
    - cron: '17 5 * * *'
  workflow_dispatch:

permissions:
  contents: read

jobs:
  signal:
    runs-on: ubuntu-latest
    steps:
      - name: Show run context
        run: |
          printf 'event=%s\nref=%s\nsha=%s\n' "$GITHUB_EVENT_NAME" "$GITHUB_REF" "$GITHUB_SHA"
          date -u +'started_utc=%Y-%m-%dT%H:%M:%SZ'
```

Here 05:17 UTC converts to 10:47 in India, which we verified using the Python timezone library. The minute is deliberately away from the top of an hour. If you need a local timezone in a place that observes daylight saving, GitHub's [workflow syntax reference](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#onschedule) documents timezone-aware scheduling; choose the timezone explicitly rather than assuming a fixed offset all year.

The diagnostic shell commands were exercised locally with synthetic GitHub environment variables. They produced the expected event, branch, commit and UTC timestamp fields. The sample has not been deployed to GitHub Actions, so this is a checked logging example, not a measurement of GitHub's scheduler reliability.

The four values let you compare a manual dispatch and a scheduled run. If both exist but have different event types or commit identifiers, you have evidence to investigate before changing production. If neither produces the expected entry, inspect the workflow configuration.

Do not add a permanent second scheduler to disguise a missed trigger. If your real task creates reports or publishes content, it should also track which dates it already completed to avoid duplicate work after a delayed run or manual retry.
