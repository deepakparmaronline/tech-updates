---
title: "How to Cancel an n8n Cloud Subscription and Save Workflows"
description: "Cancel n8n Cloud from Billing, confirm renewal has stopped and save your workflows before the instance shuts down. Learn which data a backup leaves out."
category: "n8n"
author: "Tech Updates"
date: "2026-12-23"
readingTime: "9 min read"
featuredImage: "/images/how-to-cancel-n8n-subscription.webp"
featuredImageAlt: "Cancel n8n Cloud. Save your workflows first. A paper calendar and a portable hard drive on an oak desk."
tags: ["n8n Cloud","Subscription management","Workflow backups"]
keyTakeaways: ["Download and check your workflows before canceling the Cloud plan.","The Resubscribe button confirms that the cancellation took effect.","Scheduled runs and webhooks stop when the paid period ends, so arrange a replacement before that date."]
faqs: [{"question":"Where is the n8n cancellation button?","answer":"Open the n8n Cloud console for the correct instance and select Billing. Choose Cancel plan and confirm the prompt. Check for Resubscribe afterward."},{"question":"Does cancellation stop workflows immediately?","answer":"The current paid subscription guide says the instance keeps working through the period already paid for. Workflows stop when that period ends unless you stop them earlier."},{"question":"Can I download credentials with the Cloud backup?","answer":"The workflow backup download excludes credentials. An exported workflow can still contain credential names, identifiers or manually supplied headers. Protect the file and plan to reconnect services separately."},{"question":"When does n8n delete the paid instance?","answer":"n8n says it stops the instance at the end of the billing period and deletes it five days later. The backup retention period is separate from access to a running instance."},{"question":"Can I get my execution history back by resubscribing?","answer":"The cancellation guide says execution history is excluded from the restore. Preserve any required records through an approved process while you still have access."},{"question":"Does canceling n8n Cloud stop charges from other providers?","answer":"It affects the selected n8n Cloud plan. Check any separate hosting, database, messaging and model provider subscriptions you set up for your automations."}]
---

## Short Answer

To cancel a paid n8n Cloud subscription, open the **Cloud console**, select **Billing**, choose **Cancel plan** and confirm. The button should change to **Resubscribe**. Your instance continues working until the end of the period you already paid for.

Download your workflows first. Once the paid period ends, scheduled jobs and incoming webhooks stop running. If a form sends customer inquiries to n8n, give those submissions another destination before the cutoff.

## What the Question Really Means

You may want to stop a renewal, end an automation immediately or move the same work to a server you control. These are separate jobs. The cancellation button handles the subscription. It does not automatically move a form, preserve your run history or disconnect a paid service that a workflow uses.

Consider a small business that uses n8n to receive a contact form, create a record in a spreadsheet and email the sales team. The owner can still open the website after the subscription ends. A visitor may still see the form. What happens to the submission depends on where that form sends it and how the site handles a failed request.

That is why the most useful check happens outside the billing screen. Find out which systems depend on the instance and whether someone will notice when an event fails to arrive.

## How It Works

The [n8n paid cancellation guide](https://support.n8n.io/article/i-want-to-cancel-my-subscription) describes the timeline for an ordinary Cloud subscription. The billing period determines when the instance stops. A separate schedule governs deletion and backup retention.

| Point in time | What n8n says happens | What to plan |
| --- | --- | --- |
| After confirmation | Renewal stops and Resubscribe appears | Save the confirmation and end date |
| End of the paid period | Instance and workflows stop | Complete the handover before this point |
| Five days after the period ends | The stopped instance is deleted | Avoid relying on continued editor access |
| Up to 90 days after the subscription ends | Backups can be retained | Keep your own verified export |
| Within 100 days | Account data is deleted under the stated process | Preserve records you are permitted to retain |

The five days following shutdown are not five extra days of normal service. A scheduled report due the morning after the paid term ends may already be missing.

The guide says that resubscribing within 90 days restarts the subscription and restores the instance from the latest available backup. It specifically excludes execution history. A recent change that never reached a backup may also be missing.

## Practical Steps

### Confirm which service you pay for

Open a recent invoice and check the workspace or instance it belongs to. If you run n8n on a rented server, your main charge may come from a hosting provider. A Cloud cancellation cannot close that hosting account.

For a company plan, identify who owns the subscription and who receives billing email. A person who edits workflows every day may have different access from the person who manages the account.

### Make a list of active dependencies

Open the workflows that matter to the business. Record the trigger, destination, expected frequency and the person who will check the first result after the move. Use a private document and avoid listing secret values.

| Workflow | Incoming event | Replacement check |
| --- | --- | --- |
| Contact form | Website webhook | One test inquiry reaches the new inbox |
| Daily sales summary | Scheduled run | Report covers the intended local date |
| File transfer | New cloud folder item | One file arrives with the correct contents |
| Customer reminder | Due date in another system | One message reaches a test recipient |

Include workflows that other workflows call. A parent process can appear to import successfully while a reference to a smaller shared process still points to the old environment.

### Export the workflows

The [Cloud backup documentation](https://docs.n8n.io/manage-cloud/download-workflows/) says instance owners can open the Cloud console and choose Export. On the Data export page, open Workflow backups, choose the backup and select Download workflows. If there is only one backup, you may see it directly.

Check the date on the latest backup. Compare it with the last time you edited an important workflow. n8n warns that a workflow must have been saved and that one deleted within 24 hours of its first save may be absent from a backup.

For a recent change, open the individual workflow and use the relevant file export control. The [workflow import and export guide](https://docs.n8n.io/workflows/export-import/) describes Export JSON. Keep the filename and revision date clear so a person restoring the workflow can identify the current copy.

### Verify the copy

Open the downloaded file in an approved local editor or an isolated test environment. Check several recognizable node names, the final destination and any branches added recently. Compare the total number of expected workflows with the export.

Plan how to reconnect credentials using your existing secure process. Keep a record of who can authorize each connection. A file containing every node can still fail on its first request if the destination account was never connected.

### Complete the cancellation

Return to the Cloud console and open Billing. Select Cancel plan and read the prompt for the selected subscription. Confirm the cancellation and check that Resubscribe replaces the previous control. Save a private record of the confirmation and the date service ends.

If you manage several instances, compare the name on the confirmation with the invoice again. Do not click Resubscribe just to check whether cancellation worked.

### Test the transition

If the automation is moving, send a sample event with a unique reference to the new destination. Confirm it appears once and only once. Check both the receiving system and any outgoing email.

For a scheduled workflow, document the last run on the original instance and the first expected run on the replacement. Check the timezone and reporting interval. Avoid leaving both schedules active for the same period.

For example, suppose a daily report covers orders received before midnight. Write down the last order reference included in the old report. When the new report arrives, check the two orders on either side of that boundary. If one appears twice or disappears entirely, review the date filters before sending the report to customers. A successful run alone would miss that error.

## Common Problems

### The Export page shows no backups

A new instance or one that has been offline for a long time might have no available snapshot. Save important workflows individually while the editor is accessible. Check that the file includes the most recent changes.

### Export is unavailable for this instance

The current Cloud documentation describes a limitation for instances n8n hosts on PostgreSQL. It directs affected users to a support ticket link on the Export page. Use that route early enough to obtain the files before access ends.

### The billing page has no cancellation control

Check whether you are in the Cloud console for the correct subscription. Look for an existing Resubscribe button. If the account is managed by someone else or the plan is subject to an agreement, ask the billing owner or official support to confirm the renewal status.

## What Does Not Work

Deleting the workflow that uses the most executions does not cancel the plan. Removing a browser bookmark or signing out also leaves the renewal unchanged.

A screenshot of the workflow canvas is useful for explaining the design. It cannot replace the saved JSON, connection details and a working test of the replacement.

Do not assume a successful import has moved incoming traffic. A website or payment service may still send events to the old address until its configuration changes.

## Safety and Limitations

Treat workflow exports as private operational files. n8n warns that JSON can include credential names and identifiers. An HTTP Request node imported from a command may also contain an authentication header. Review and remove sensitive material before sharing a troubleshooting example.

Keep only the records your organization permits you to retain. If customer data appears in execution logs, follow the existing retention policy instead of copying everything into a personal archive.

After the paid term ends, check the original billing record and the replacement results. A confirmed cancellation and a working business process are two separate outcomes worth documenting.

## Key Takeaways

- Download and check your workflows before canceling the Cloud plan.
- The Resubscribe button confirms that the cancellation took effect.
- Scheduled runs and webhooks stop when the paid period ends, so arrange a replacement before that date.

## Related Reading

- [Is n8n Free? Community Edition and Cloud Costs Explained](/articles/is-n8n-free/)
- [How to Update n8n on Cloud, Docker Compose and npm Safely](/articles/how-to-update-n8n/)

## FAQ

### Where is the n8n cancellation button?

Open the n8n Cloud console for the correct instance and select Billing. Choose Cancel plan and confirm the prompt. Check for Resubscribe afterward.

### Does cancellation stop workflows immediately?

The current paid subscription guide says the instance keeps working through the period already paid for. Workflows stop when that period ends unless you stop them earlier.

### Can I download credentials with the Cloud backup?

The workflow backup download excludes credentials. An exported workflow can still contain credential names, identifiers or manually supplied headers. Protect the file and plan to reconnect services separately.

### When does n8n delete the paid instance?

n8n says it stops the instance at the end of the billing period and deletes it five days later. The backup retention period is separate from access to a running instance.

### Can I get my execution history back by resubscribing?

The cancellation guide says execution history is excluded from the restore. Preserve any required records through an approved process while you still have access.

### Does canceling n8n Cloud stop charges from other providers?

It affects the selected n8n Cloud plan. Check any separate hosting, database, messaging and model provider subscriptions you set up for your automations.
