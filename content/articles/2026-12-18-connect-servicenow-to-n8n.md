---
title: "How to Connect ServiceNow to n8n and Read One Incident"
description: "Set up the ServiceNow node in n8n, choose OAuth2 or basic authentication and verify a single test incident before your workflow starts updating tickets."
category: "n8n"
author: "Tech Updates"
date: "2026-12-18"
readingTime: "9 min read"
featuredImage: "/images/connect-servicenow-to-n8n.webp"
featuredImageAlt: "ServiceNow and n8n. Connect your instance. Two cables connected to a small network hub."
tags: ["n8n","ServiceNow","Workflow automation"]
keyTakeaways: ["Use the instance subdomain in the n8n credential and check which environment it identifies.","Copy the OAuth redirect address from the n8n instance that will make the connection.","Verify one known incident with Get before adding any operation that changes data."]
faqs: [{"question":"Does n8n have a built in ServiceNow integration?","answer":"Yes. Its ServiceNow node supports incidents and several other resources. Check the operations for your chosen resource before deciding whether a separate HTTP request is necessary."},{"question":"What goes in the Subdomain field?","answer":"For a standard instance such as example.service-now.com, enter example. Leave out the protocol, the rest of the domain and the path to the incident form."},{"question":"Which authentication method should I choose?","answer":"Use the method approved for your integration. OAuth2 uses a registered application and an authorization flow. Basic authentication uses an approved username and password where permitted."},{"question":"Where do I get the redirect URL?","answer":"Open the ServiceNow OAuth2 credential in your n8n environment. Copy the displayed redirect URL into the matching application registration in ServiceNow without changing its path."},{"question":"Why can I open a ticket in my browser but not in n8n?","answer":"Your browser and the workflow may be using different identities or instances. Check the credential, the incident identifier and the integration account's access to that record."},{"question":"Can I test without opening a new incident?","answer":"Yes. Use a manual trigger and Incident Get with an approved existing test record. Leave create, update and delete operations out of the initial workflow."}]
---

## Short Answer

To connect ServiceNow to n8n, add a ServiceNow node after a manual trigger, select a credential and enter your instance subdomain. Use OAuth2 with a registered application or basic authentication where your team permits it. Choose Incident and Get, then read one known test ticket.

The first useful result is a record whose number and description match the ticket in ServiceNow. A saved credential alone tells you very little about which records the workflow can actually read.

## What the Question Really Means

A help desk might want an alert when an incident changes priority. Another team might want a nightly summary of open tickets. Both need a connection, but they should start with a much smaller question. Can this n8n instance read the expected record as the intended user?

There are three parts to that question. The hostname determines which ServiceNow environment receives the request. The credential identifies who or what is asking. The node operation tells ServiceNow what the workflow wants to do.

Mixing those parts can produce a convincing false success. A training instance and a production instance might contain similar ticket numbers after a data refresh. If you only check that a request returned something, you could approve a connection to the wrong system.

## How It Works

The [n8n ServiceNow node reference](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.servicenow/) lists operations by resource. Incident supports Get for one record and Get All for a collection. It also offers actions that change tickets. Other resources have different choices. Pick the resource first, then confirm the operation.

The [ServiceNow credential guide](https://docs.n8n.io/integrations/builtin/credentials/servicenow/) documents two authentication methods. Both use a subdomain. For a standard address such as `https://example.service-now.com/`, the value in that field is `example`.

| Item | Where it comes from | Why it matters |
| --- | --- | --- |
| Subdomain | The approved ServiceNow instance | Sends the request to the intended environment |
| Client ID and secret | The registered OAuth application | Identify the client in the OAuth flow |
| Redirect URL | The n8n OAuth credential | Returns the authorization flow to the right n8n installation |
| Record identifier | The approved test incident | Lets you compare a known record with the result |

An OAuth application and a ServiceNow user serve different purposes. Registering the application lets the connection process begin. Access to the requested records still depends on the permissions applied to the integration.

## Practical Steps

### Prepare a small test

Choose a nonproduction instance and a test incident that contains no personal information. Note its number, short description and system identifier. Pick a distinctive description such as “Training room projector check” so you can spot a mismatch.

Create a new workflow with a Manual Trigger. Add the ServiceNow node and connect the two. Leave unrelated nodes out of the test. In particular, leave out email, chat notifications and any step that writes back to ServiceNow.

### Set up the approved credential

For OAuth2, open a new ServiceNow OAuth2 credential in n8n. Copy its OAuth Redirect URL. The address belongs to this installation, so avoid copying one from a tutorial or from a different environment.

An authorized ServiceNow administrator can open System OAuth, choose Application Registry, select New and create an OAuth API endpoint for external clients. Use a name that identifies the integration and environment. Put the exact n8n address in Redirect URL. Use the organization's approved process to generate and store the client secret.

Enter the client ID, client secret and instance subdomain in the n8n credential. Complete the connection through the approved account. Verify the instance and identity shown during authorization. Stop if the screen names a different environment.

For basic authentication, use the username, password and subdomain fields in the corresponding credential instead. Use this route only if your instance permits it. Save the values inside the credential manager so they do not appear in plain text in workflow expressions.

### Retrieve one ticket

Select the saved credential in the ServiceNow node. Choose Incident as the resource and Get as the operation. Supply the identifier requested by the node. When the field expects a system ID, use the record's sys_id. A visible number such as INC0012345 is a different value.

Execute the test manually and open the node output. Compare the returned number, system ID and short description with the original. If the output includes timestamps, compare the time zone before assuming the record is stale.

For the projector example, a useful test note might read “Training instance, expected projector ticket, all three fields match, one item returned.” Keep credentials and the full ticket body out of the note.

### Test what the next step will receive

Add a field selection step that keeps only the number and short description. Run the same test again. Check that the next node would receive one item with those two values. This small exercise catches a common issue where the connection works but a later expression reads the wrong field.

### Choose the right next workflow

After the first read, decide whether your real task starts with a known ticket or a question about a group of tickets. A support form that already has the system ID needs a different design from a morning report about unassigned work.

For a known ticket, pass the identifier from an approved input into Get. Compare it with the returned record before preparing the next step. When the input is blank, stop and send a clear message to the workflow owner. Picking the first item from a collection would risk attaching the wrong issue to a request.

For a report, try a narrow collection query against the test instance. Arrange a small set of records whose expected membership you know. For example, choose two tickets assigned to the training group and one assigned elsewhere. Check both which records appear and which one stays out. A result count of two can still be wrong if it includes the unrelated ticket.

Before sending a report anywhere, decide how to represent a successful query that found zero tickets. Give a failed request a different outcome. A report saying “no incidents” during an authentication failure could send a team home believing the queue was empty. Keep the last successful check time visible so a reader can judge whether a quiet report is current.

## Common Problems

If the authorization page complains about the redirect, compare the registered address with the one shown in n8n. Check the protocol, host, path and trailing slash. A copied development address can survive long after a workflow moves to a hosted installation.

If the service reports an authentication failure, confirm that the credential belongs to the correct instance and remains valid. If it reports access denied, check the integration identity and the specific record access with the ServiceNow owner. Avoid expanding privileges simply to make the error disappear.

If Get returns no usable record, verify the identifier type. If a collection returns nothing, start again with a known single incident. That helps separate a connection problem from a filter that excludes every item.

## What Does Not Work

A successful browser login does not prove that a separate workflow identity can read the same data. Likewise, fetching every incident to find one test ticket creates extra work and can expose unrelated information.

Changing the node to an HTTP Request will not fix a missing permission. A custom request is useful when the built in node lacks an operation and the approved API supports it. Review the exact endpoint and required fields before choosing that route.

## Safety and Limitations

Keep the workflow manual until the result is predictable. Before adding writes, define how the workflow will recognize an event it already handled. A repeated delivery should not create two tickets for the same request.

Review who can see execution data and how long it stays available. Incident descriptions can contain customer details or internal instructions. Pass on only the fields the destination needs and test the failure path with fictional information.

When you move to production, repeat the single record check with an approved production test case. Verify the new credential and target instance independently before enabling any schedule or notification.

## Key Takeaways

- Use the instance subdomain in the n8n credential and check which environment it identifies.
- Copy the OAuth redirect address from the n8n instance that will make the connection.
- Verify one known incident with Get before adding any operation that changes data.

## Related Reading

- [How to Disable One Branch in an n8n Workflow With If or Filter](/articles/disable-branch-n8n-workflow/)
- [Is n8n Down? Check Cloud Status and Trace a Failed Workflow](/articles/is-n8n-down/)

## FAQ

### Does n8n have a built in ServiceNow integration?

Yes. Its ServiceNow node supports incidents and several other resources. Check the operations for your chosen resource before deciding whether a separate HTTP request is necessary.

### What goes in the Subdomain field?

For a standard instance such as example.service-now.com, enter example. Leave out the protocol, the rest of the domain and the path to the incident form.

### Which authentication method should I choose?

Use the method approved for your integration. OAuth2 uses a registered application and an authorization flow. Basic authentication uses an approved username and password where permitted.

### Where do I get the redirect URL?

Open the ServiceNow OAuth2 credential in your n8n environment. Copy the displayed redirect URL into the matching application registration in ServiceNow without changing its path.

### Why can I open a ticket in my browser but not in n8n?

Your browser and the workflow may be using different identities or instances. Check the credential, the incident identifier and the integration account's access to that record.

### Can I test without opening a new incident?

Yes. Use a manual trigger and Incident Get with an approved existing test record. Leave create, update and delete operations out of the initial workflow.
