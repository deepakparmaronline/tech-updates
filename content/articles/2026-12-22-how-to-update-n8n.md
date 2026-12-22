---
title: "How to Update n8n on Cloud, Docker Compose and npm Safely"
description: "Choose the right n8n update method, protect credentials and workflow data, check the npm version boundary and test a real trigger after the restart."
category: "n8n"
author: "Tech Updates"
date: "2026-12-22"
readingTime: "9 min read"
featuredImage: "/images/how-to-update-n8n.webp"
featuredImageAlt: "How to Update n8n. Back up and test your workflows. A compact home lab server on a shelf with tidy blue network cables."
tags: ["n8n","Docker Compose","Workflow maintenance","n8n Cloud"]
keyTakeaways: ["Find out which installation actually serves your workflows before updating anything.","Keep a recoverable database and the matching credential encryption key together in your recovery plan.","A successful update includes a working trigger and the expected downstream result."]
faqs: [{"question":"Does n8n Cloud require a terminal command?","answer":"No. An instance owner can select a version in the Cloud console under Instance settings and Updates. Changing the version requires saving and restarting the instance."},{"question":"Can I update to n8n 3 with npm?","answer":"The current n8n guide says the npm package stays on the last 2.x release. Plan a migration to a supported installation method if you need version 3 or later."},{"question":"Will a Docker update delete my workflows?","answer":"Properly mounted persistent storage survives ordinary container recreation. Data kept only inside a replaced container can disappear. Verify the database and volume locations before making changes."},{"question":"Is a workflow JSON export enough for recovery?","answer":"No. It is useful for inspecting or transferring a workflow, but a full recovery also depends on the database, encryption key, configuration and any separate storage used by the instance."},{"question":"How often should I review updates?","answer":"n8n recommends trying to update at least monthly. Review urgent notices as they arrive and choose a maintenance window that allows testing and recovery."},{"question":"Why does the editor still show the old version?","answer":"You may have downloaded a new image without recreating the service, kept an older tag in configuration or updated a different installation. Compare the running process with the instance behind your URL."}]
---

## Short Answer

To update n8n Cloud, open **Instance settings > Updates**, choose the version and select **Save and restart**. For Docker Compose, change the version used by your existing deployment, pull the image and recreate the affected services with their storage intact. For an existing global npm installation on the 2.x line, the documented update command is `npm update -g n8n`.

Before updating a server you manage, make a recoverable backup. A fresh editor with no workflows is a poor time to discover where the old database lived.

## What the Question Really Means

The address you use to open n8n rarely tells you how it was installed. A custom domain can point to a container, a process started by a service manager or a platform managed by someone else. Running a command on your own laptop might update an entirely different copy.

Start with the current version, the system responsible for launching n8n and the location of its persistent data. Find the deployment file or administrative console used for the previous change. If a hosting panel controls your containers, make version changes in the source it actually uses.

There is also a difference between a routine patch and changing major versions. The [official npm installation guide](https://docs.n8n.io/hosting/installation/npm/) says n8n 3.0 and later are no longer published to npm. An npm command that finishes successfully can still leave you on 2.x by design.

## How It Works

An update replaces application code. On startup, the new application may apply changes to the database. Those migrations can make a return to the old code more complicated than simply selecting yesterday's image.

The [n8n backup guide](https://docs.n8n.io/deploy/host-n8n/keep-n8n-running/backup-and-restore.md) explains why a database copy alone can be incomplete. By default the .n8n user folder contains configuration with the credential encryption key. With default SQLite it also holds the database. A PostgreSQL installation needs its own database backup alongside the relevant user folder and configuration.

If you supply the key separately, preserve access to that exact value through your existing secret management system. Include any external file storage in the recovery plan. Avoid putting keys in a maintenance ticket or ordinary notes.

| Installation | Where the change belongs | What to confirm |
| --- | --- | --- |
| n8n Cloud | Instance settings | Owner access and restart window |
| Single n8n service in Compose | Existing Compose project and version setting | Persistent mounts and target image |
| Global npm on 2.x | Runtime account that starts n8n | Node version and executable path |
| Queue mode | Coordinated deployment across processes | Matching versions and migration sequence |

Read the [update guidance from n8n](https://docs.n8n.io/hosting/installation/updating/) and the release notes between your installed version and the target. Pay particular attention to nodes you use, changes in authentication and settings that affect incoming webhooks.

## Practical Steps

### Prepare a small recovery and test sheet

Record the version, backup timestamp, location of the recovery instructions and the next scheduled execution. Include one workflow that reads a credential, one that accepts a webhook and any workflow that handles a file. These can overlap.

For a self managed system, verify the backup in an isolated environment that cannot send real messages or process production events. Follow the storage system's instructions for a consistent snapshot. Copying a busy database file while it changes is a risky way to discover whether a backup works.

### Update a Cloud instance

Open the [n8n Cloud version controls](https://docs.n8n.io/manage-cloud/update-cloud-version/) as the instance owner. Select Instance settings in the sidebar. Under Updates, open the version list and compare the changelog. Choose the target and select Save and restart.

The guide describes one to two minutes of unavailability for a version change. Allow additional time for checks. Changing only the maintenance window, release track or cadence uses Save and does not require that restart. Confirm the displayed version when the instance returns.

### Update an existing Compose project

The following example assumes one application service named `n8n`, working persistent storage and no separate workers or runners. Start in the directory and project context used for the existing deployment. Inspect the running services before editing the version.

```sh
docker compose config --services
docker compose ps
docker compose images
```

Compare the output with your maintenance sheet. If the project appears empty, stop and locate the correct project name or configuration file. Once the backup is verified and active executions are accounted for, set the reviewed image tag in the existing configuration or the version variable it reads.

```sh
docker compose pull n8n
docker compose up -d n8n
docker compose ps
docker compose logs --tail 80 n8n
```

[Docker's Compose reference](https://docs.docker.com/reference/cli/docker/compose/up/) explains that bringing a service up with a changed image can recreate the container while preserving mounted volumes. Pulling alone only fetches the image. A restart of the old container alone can keep running the old code.

Inspect the logs privately for startup and migration errors. If your deployment uses additional services with matching version requirements, plan the whole update together instead of applying this single service example.

### Update a global npm installation

Under the account that runs the existing installation, record the runtime and application versions. For an existing global 2.x installation, use the documented update path after arranging a safe service stop and checking the target release.

```sh
node --version
n8n --version
npm update -g n8n
n8n --version
```

Restart through the existing service manager. Confirm that its executable path points to the installation you changed. Avoid starting a second interactive process beside a managed one. For a move to 3.x, follow the supported deployment instructions and test the migration separately.

### Verify the business result

Suppose a form normally adds a row to a sheet and sends an acknowledgment. Send one harmless test event with a unique reference to a test destination. Confirm one received event, one completed execution, one row with the expected fields and one acknowledgment.

If the normal workflow also attaches a file, open the attachment at the destination. A green execution record can coexist with an empty field or the wrong filename.

### Check the next scheduled run

Write down the expected local time and the timezone used by the production schedule. Compare that with the first automatic execution after maintenance. A manual test can pass even when a schedule is disabled or the new process uses a different timezone. Check the destination for the matching event reference before closing the maintenance record.

## Common Problems

An empty workflow list after an update often deserves a storage check before anything else. Compare the project name, database host, database name and volume mapping with the previous deployment. Avoid initializing new records while you investigate.

If workflows appear but credentials fail together, check the source of the encryption key and the user folder. Replacing all credentials immediately can hide a configuration mismatch.

If manual tests work but public requests fail, inspect the active workflow status, production webhook address and reverse proxy routing. Use a unique event reference to see whether a retry reached the application twice.

## What Does Not Work

Do not remove volumes as part of a routine update. A clean container is easy to recreate. The data it expects may be much harder to replace.

Avoid upgrading only the main process in queue mode and leaving workers on an older version. n8n calls for matching versions across main processes, workers and webhook processors. External task runner images must also match the n8n version.

A successful login checks only one part of the system. Keep the maintenance window open until you have evidence from the workflows the team relies on.

## Safety and Limitations

Agree in advance on the conditions for stopping the rollout. Repeated migration failures, unavailable credentials or duplicate customer actions all justify holding new work while you investigate.

If a migration cannot be reversed safely, recovery may require the matching database backup and old application configuration. Account for orders or messages received after the snapshot before replaying anything. Restoring yesterday's database cannot undo an email already delivered today.

Keep the previous version, test references and final results in the maintenance record. Next time, those details will tell you exactly which parts of the installation deserve a second look.

## Key Takeaways

- Find out which installation actually serves your workflows before updating anything.
- Keep a recoverable database and the matching credential encryption key together in your recovery plan.
- A successful update includes a working trigger and the expected downstream result.

## Related Reading

- [How to Install n8n Locally With Docker and Keep Your Data](/articles/install-n8n-locally/)
- [Is n8n Down? Check Cloud Status and Trace a Failed Workflow](/articles/is-n8n-down/)

## FAQ

### Does n8n Cloud require a terminal command?

No. An instance owner can select a version in the Cloud console under Instance settings and Updates. Changing the version requires saving and restarting the instance.

### Can I update to n8n 3 with npm?

The current n8n guide says the npm package stays on the last 2.x release. Plan a migration to a supported installation method if you need version 3 or later.

### Will a Docker update delete my workflows?

Properly mounted persistent storage survives ordinary container recreation. Data kept only inside a replaced container can disappear. Verify the database and volume locations before making changes.

### Is a workflow JSON export enough for recovery?

No. It is useful for inspecting or transferring a workflow, but a full recovery also depends on the database, encryption key, configuration and any separate storage used by the instance.

### How often should I review updates?

n8n recommends trying to update at least monthly. Review urgent notices as they arrive and choose a maintenance window that allows testing and recovery.

### Why does the editor still show the old version?

You may have downloaded a new image without recreating the service, kept an older tag in configuration or updated a different installation. Compare the running process with the instance behind your URL.
