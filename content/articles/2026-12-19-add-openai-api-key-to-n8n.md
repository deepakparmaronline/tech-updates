---
title: "How to Add an OpenAI API Key to an n8n Node Safely"
description: "Save your OpenAI API key in an n8n credential, connect it to a node, run a small example and tell a billing problem apart from an invalid key error."
category: "n8n"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/add-openai-api-key-to-n8n.webp"
featuredImageAlt: "OpenAI in n8n. Connect your API key. A small brass key resting on a laptop trackpad."
tags: ["n8n","OpenAI API","Credentials","Workflow automation"]
keyTakeaways: ["Store the secret in an OpenAI credential and select that credential in the node.","Check which API project pays for the request before you run a test.","Start with a manual trigger and one made up input before connecting the rest of your workflow."]
faqs: [{"question":"Where do I paste my OpenAI key in n8n?","answer":"Open the credential selector in the OpenAI node, create an OpenAI credential and paste the secret in the API Key field. Save it and select the saved entry in your node."},{"question":"Do I need an Organization ID?","answer":"The n8n guide says to enter it if you belong to multiple organizations. Otherwise leave the field blank. A project name and an organization ID serve different purposes."},{"question":"Will my ChatGPT Plus subscription pay for the node?","answer":"OpenAI bills API usage separately. If you use your own key, check billing for its API organization and project before running the workflow."},{"question":"Can I use the same credential in another node?","answer":"Yes, provided the node supports that credential and you have permission to use it. Confirm that both operations should charge the same project before reusing it."},{"question":"Can I see an old secret key again?","answer":"OpenAI only shows the full secret at creation. If it is lost, create a replacement, update the application and safely retire the old key after checking dependent workflows."},{"question":"Does n8n Cloud always require my own key?","answer":"Some supported nodes offer Gateway credits. Check which option is selected. Choose an OpenAI credential when you specifically want to authenticate with your own API key."}]
---

## Short Answer

To add an OpenAI API key to an n8n node, open the node's credential selector, create a new OpenAI credential and paste the key into **API Key**. Save the credential, select it in the node and choose an operation and model your API project can use. Leave **Organization ID** blank if you belong to only one organization.

The key comes from the OpenAI API platform. Keep it out of the prompt, sample JSON, workflow notes and screenshots. The prompt should contain only the task and the information needed to complete it.

## What the Question Really Means

A workflow often has several places where you can type text. A field called input might accept a paragraph. An expression might pull a value from a previous step. A credential connects the node to a service. Putting the same string in those three places has very different consequences.

Imagine you want to sort incoming messages into two folders, delivery and returns. The message changes on every run. The account that pays for classification usually stays the same. Keep the message in the workflow data and the account secret in a saved credential.

This also gives you a useful way to diagnose trouble. If the account connects but the node sends an empty message, inspect the input mapping. If n8n cannot authenticate at all, inspect the credential. If the result says “delivery” but the message belongs under returns, work on the classification instructions.

Before you start, decide whether you intend to use your own OpenAI account. The [n8n credential guide](https://docs.n8n.io/integrations/builtin/credentials/openai/) lists a **Use Gateway credits** option for supported nodes on n8n Cloud. That route changes how you arrange access. The rest of this guide follows the path for your own key.

## How It Works

### What gets saved

You give the credential a name you can recognize later. The node uses that saved connection when it calls OpenAI. A label like “Support sandbox December” helps a teammate distinguish a test credential from a production one without seeing any of the secret.

Several types of nodes can use an OpenAI credential. The regular OpenAI node offers operations such as generating a response or analyzing an image. An OpenAI chat model attached to an agent supplies the model for that agent. If you are looking at the agent's instructions and cannot find a key field, open the connected model node.

### What a successful connection proves

Saving a credential and running an operation answer different questions. A connection check may succeed while the chosen model is unavailable to the project. The specific operation can also need a different kind of input from the one you supplied.

There is a separate billing check. [OpenAI explains how billing works](https://help.openai.com/en/articles/8156019) for ChatGPT and the API platform. A paid ChatGPT receipt shows that you paid for ChatGPT. Check the API account that owns your key for usage and billing details.

## Practical Steps

### 1. Prepare a small workflow

Create a separate workflow with a manual trigger and a single OpenAI node. Leave any email delivery, database updates and schedules disconnected. Set up the test with invented text so you can share a harmless version of the input if you need help.

For a team project, confirm the approved API organization and project with the owner. Use the narrowest permission set that supports the operation. Give the key a descriptive name so the owner can recognize its purpose in a usage review.

### 2. Create the key with the credential form ready

Open the [API keys page](https://platform.openai.com/api-keys) in the intended account and check the selected project. In n8n, open the OpenAI node and choose the option to create a credential. Keep these two windows near each other.

Choose **Create new secret key** on the API platform. Copy the secret directly to the API Key field in n8n. [OpenAI's key management instructions](https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key) explain why this step matters. The full value is visible only when you create it. Cancel any screen sharing before you do this.

Enter the organization ID from organization settings if you belong to more than one organization. Save the credential. Return to the node and check that the selected name is the one you just created.

### 3. Pick a text operation

The [OpenAI node reference](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-langchain.openai/) lists **Text** and **Generate a Model Response**. Version 2 of the node, available from n8n 1.117.0, supports the Responses API. An older saved workflow may show different operations. Check the node version before you spend time looking for an exact label.

Select a text model available to your project. Use a fixed input for the first request so the test does not depend on a connection to a spreadsheet or inbox.

> Choose one label, delivery or returns. Reply with the label alone. Message: My parcel has not arrived and the tracking page has stopped changing.

### 4. Run once and inspect the result

A real request can incur charges. Once you have confirmed that cost is acceptable, execute the small workflow manually. Look at the input item count before running it. You want one item. Inspect the actual returned text and find the field that contains it before you map that field into a later node.

The expected label for this example is “delivery.” This is a sample expectation. A successful run on your account should also show which credential, operation and model you used. Record their names in a setup note without recording the secret.

### 5. Change one thing at a time

Try “I bought the wrong size and want to send it back.” Expect “returns.” Next, replace only the message with a value from an earlier node and inspect the resolved input. Keeping the instruction fixed makes it much easier to spot a missing field.

Before enabling a schedule, add a path for uncertain results. A message that says “My replacement never arrived and I need a refund” may deserve human review. Decide what happens to that case before allowing the output to move real tickets.

## Common Problems

| Symptom | Check first | What to do next |
| --- | --- | --- |
| Invalid key message | Saved credential name and key status | Check for a revoked key or an incomplete paste |
| Permission error on one model | Project access and allowed operations | Choose a permitted model or contact the project owner |
| Quota message | API usage and billing | Review the applicable limit before another request |
| Temporary rate limit | Number of items and concurrent runs | Respect the suggested wait time and reduce the batch |
| Success with blank text downstream | Output field mapping | Inspect one full response and select its text field |

A workflow that works manually but fails on schedule deserves a closer look at item counts. A trigger can deliver many records where you expected one. Count the inputs to the model step, including any loop that can send the same item through again.

When reporting a problem, include the node version, operation, time and sanitized error wording. Leave out authorization headers, raw keys, customer messages and private account details.

## What Does Not Work

Pasting a secret into the model prompt sends private information into the wrong part of the workflow. Adding a key to a normal data field can also leave it in execution records. Use the credential form provided by the integration.

Creating more keys rarely resolves a billing limit. Repeating the same request in a fast loop can make a temporary limit worse. Pause automatic runs while you read the error and identify which account and operation produced it.

## Safety and Limitations

Anyone with access to a workflow may be able to trigger work that costs money, depending on permissions. Review who can edit and execute the workflow and who can use its credential. Keep test credentials separate from production where possible.

If you accidentally expose a key, revoke the exposed key promptly, check recent usage and replace it in affected connections. For routine planned rotation, inventory the workflows first, switch them to the replacement and verify each critical path before retiring the old key.

Finally, check what leaves n8n. A support message can contain an address, order number and phone number even when the model only needs a sentence about a delay. Send the smallest useful input and review execution history settings before accepting real customer data.

## Key Takeaways

- Store the secret in an OpenAI credential and select that credential in the node.
- Check which API project pays for the request before you run a test.
- Start with a manual trigger and one made up input before connecting the rest of your workflow.

## Related Reading

- [How to Install n8n Locally With Docker and Keep Your Data](/articles/install-n8n-locally/)
- [How to Connect ServiceNow to n8n and Read One Incident](/articles/connect-servicenow-to-n8n/)

## FAQ

### Where do I paste my OpenAI key in n8n?

Open the credential selector in the OpenAI node, create an OpenAI credential and paste the secret in the API Key field. Save it and select the saved entry in your node.

### Do I need an Organization ID?

The n8n guide says to enter it if you belong to multiple organizations. Otherwise leave the field blank. A project name and an organization ID serve different purposes.

### Will my ChatGPT Plus subscription pay for the node?

OpenAI bills API usage separately. If you use your own key, check billing for its API organization and project before running the workflow.

### Can I use the same credential in another node?

Yes, provided the node supports that credential and you have permission to use it. Confirm that both operations should charge the same project before reusing it.

### Can I see an old secret key again?

OpenAI only shows the full secret at creation. If it is lost, create a replacement, update the application and safely retire the old key after checking dependent workflows.

### Does n8n Cloud always require my own key?

Some supported nodes offer Gateway credits. Check which option is selected. Choose an OpenAI credential when you specifically want to authenticate with your own API key.
