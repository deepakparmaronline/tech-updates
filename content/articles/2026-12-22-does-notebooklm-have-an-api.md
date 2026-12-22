---
title: "Does NotebookLM Have an API? Personal and Business Access"
description: "Compare the Gemini Notebook API for personal accounts with the business API, check OAuth requirements and fix common errors when adding your first source."
category: "NotebookLM"
author: "Tech Updates"
date: "2026-12-22"
readingTime: "9 min read"
featuredImage: "/images/does-notebooklm-have-an-api.webp"
featuredImageAlt: "NotebookLM API. Which account do you need? A stack of spiral notebooks and a green pencil on a chalk gray desk."
tags: ["NotebookLM","Gemini Notebook","Google Cloud","OAuth"]
keyTakeaways: ["Google offers a personal Gemini Notebook API preview and a separate business route.","The personal preview requires user OAuth and rejects Workspace accounts.","Check the processing state of each new source before treating an import as complete."]
faqs: [{"question":"Can I use the NotebookLM API with a personal Gmail account?","answer":"Yes, Google documents a public preview for personal Google Accounts. Open Gemini Notebook once with that identity and configure the required OAuth access for your project."},{"question":"Can I use my Gemini API key?","answer":"The personal Gemini Notebook API requires an OAuth bearer token for a user. Its authentication guide explicitly says it does not accept API keys."},{"question":"Why do I get WORKSPACE_ACCOUNT_NOT_SUPPORTED?","answer":"That error identifies a Workspace account calling the personal preview. Confirm which identity authorized the app and consult your administrator for an approved business option."},{"question":"Can the API import a PDF?","answer":"The personal API documentation includes uploaded files such as PDFs. Check the source processing result after uploading and verify the document in the intended notebook."},{"question":"Can I ask a notebook questions through these methods?","answer":"The cited personal methods cover notebooks and sources. They do not establish a general chat endpoint. Check the current method reference for the exact operation your application needs."},{"question":"Does the business API use the same permissions?","answer":"No. Google documents a separate business setup with an active license, an authenticated user and the Cloud NotebookLM User role for notebook management."}]
---

## Short Answer

Yes. Google offers a **Gemini Notebook API** for personal Google Accounts in public preview and separate APIs for Gemini Notebook for business. Google now calls [the former NotebookLM product Gemini Notebook](https://blog.google/products-and-platforms/products/search/back-to-school-study-tools/).

For a personal project that collects articles into a notebook, start with the personal API and user authorization. For a company integration, check the business setup first. An ordinary Workspace login cannot call the personal preview simply because the user can open notebooks in a browser.

## What the Question Really Means

People looking for a NotebookLM API usually want one of three things. They want to collect material automatically, keep an inventory of notebooks or build a chat application that answers questions about a source collection.

The first two jobs have documented management methods. The third needs a closer look. Creating a notebook and making a file available to it are separate operations from generating an answer with citations. A web interface that supports all three activities does not guarantee the same coverage through an API.

Write down the exact result your program needs. “Add these five public URLs to a reading notebook and report which ones failed” is a complete integration goal. “Build a research assistant” leaves important questions about retrieval, permissions and response generation unresolved.

## How It Works

### Personal accounts

Google's [personal API overview](https://developers.google.com/notebook/docs?csw=1) describes an early public preview. It supports creating and managing notebooks and sources. Listed inputs include web pages, YouTube videos, text, Markdown and file uploads such as documents, images and audio.

The service runs at `notebook.googleapis.com`. Your application uses a Google Cloud project, but a user authorizes access to their own notebooks. [Google's authentication guide](https://developers.google.com/notebook/docs/authentication) requires OAuth 2.0 and a personal Google Account that has already signed into Gemini Notebook at least once.

A read only scope covers methods for listing and retrieving notebooks and sources. A broader notebook scope permits supported writes such as creating a notebook or adding a source. Choose according to what the application actually does.

### Business accounts

The [business notebook management reference](https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-notebooks) describes another preview. It includes creating, retrieving, sharing and deleting notebooks and listing recently viewed notebooks. Its examples use a licensed user with the Cloud NotebookLM User role.

Google's [business setup guide](https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/set-up-notebooklm) covers the Cloud project and Discovery Engine API. The [source management guide](https://docs.cloud.google.com/gemini/enterprise/notebooklm-enterprise/docs/api-notebooks-sources) also describes batch additions and file uploads. Google Docs and Slides require the relevant Drive authorization.

| Question | Personal preview | Business management API |
| --- | --- | --- |
| Whose identity is involved? | Personal Google Account | Authenticated licensed user |
| Which service should I investigate? | Gemini Notebook API | Discovery Engine and business setup |
| What can I test first? | List a user's notebooks | Retrieve a permitted business notebook |
| What commonly blocks access? | Wrong account type or missing OAuth scope | License, role, project or region mismatch |

A list of recently viewed business notebooks has a narrower purpose than a complete inventory. If you need to reconcile every company notebook, establish what the selected method returns before using an empty result as evidence that a notebook is gone.

## Practical Steps

### Build a small personal reading list

Imagine a student who bookmarks five public research articles every Friday. Begin with one public article and a new notebook containing no private records. This makes a mistaken import easy to recognize.

1. Open Gemini Notebook in the browser with the intended personal account. Verify the profile picture or email.
2. Select a Google Cloud project you are allowed to use. Follow the developer guide for enabling the Gemini Notebook API and configuring an OAuth client.
3. Request the narrowest scope for the test. If you only need an inventory, start with the read only permission.
4. For the import test, obtain consent for the write scope and create a notebook with a distinctive display name.
5. Save the resource name returned by the service. Use that exact name when adding the source.
6. Record the source name in the response. Check its processing state until it succeeds, fails or reaches your application's waiting limit.

The [official quickstart](https://developers.google.com/notebook/docs/quickstart) shows the request sequence and headers, including the bearer token and the project header. The following example shows only the body for a public web source. Substitute a page you have permission to use.

```json
{
  "display_name": "Gemini API developer guide",
  "web_content": {
    "url": "https://ai.google.dev/gemini-api/docs"
  }
}
```

Submit the source to the sources collection under the returned notebook name. Keep the response separate from your original URL list. Display names are convenient for people, but two notebooks can have similar titles. The resource name gives your program a specific destination.

### Treat processing as a separate step

Google describes ingestion as asynchronous. A successful request can create a source before the system finishes processing it. The quickstart checks for `ACTIVE` or `FAILED`.

For a weekly import, keep a row with the intended notebook, original address, returned source name, last checked time and processing status. After a timeout, check the existing source again before sending another create request.

Suppose four sources become active and the fifth remains pending. Report four ready and one pending. That distinction gives the student a useful answer and prevents an automatic retry from adding every article a second time.

### Prepare a business test with the right owner

Ask the project administrator to confirm the approved project and location, the user license and role, and the source types allowed for the pilot. Pick one harmless document shared with the test user. Verify that the business notebook is visible in the correct project before attempting a batch.

If the application needs to run unattended, confirm the supported identity flow for the exact methods. A successful interactive request with an employee's account does not establish permission for an unattended service.

### Decide how to handle updated sources

A reading list often contains a page whose address stays the same while its contents change. Decide whether your project needs a historical snapshot or a current reference. For a research assignment, record when you imported the page and which edition you intended to study.

Run a small reconciliation before the next import. Compare the planned addresses and stored identifiers with the sources the API returns. Flag any missing item for inspection. An unchanged title alone cannot tell you whether the notebook contains the correct edition of a document.

## Common Problems

### A 403 appears before any notebook is created

Read the error details. The personal preview can return `WORKSPACE_ACCOUNT_NOT_SUPPORTED` for a Workspace identity. Trying the same account with more project permissions will not change its type. If several Google accounts are open, check which one granted consent.

### A 404 says the account cannot be found

Google documents an unusual first use condition. A new personal account that has never opened Gemini Notebook can receive an account not found message during creation. Sign in to the product once with the authorizing user. Distinguish this from a missing resource name in a retrieval request.

### Listing works but adding a source fails

Check the granted scope. A read only token is sufficient for an inventory but cannot authorize an upload. On a business integration involving a Drive source, also confirm that the user can open the original document and has granted the required access.

## What Does Not Work

An API key copied from an unrelated Gemini tutorial cannot substitute for user consent. Likewise, changing the host in a business request to the personal service leaves the wrong resource structure and authorization assumptions in place.

Do not build a workflow around copying private browser cookies into an unofficial script. That exposes account access and leaves the integration dependent on behavior outside the documented API.

## Safety and Limitations

Both routes discussed here carry preview labels. Check the current method list, support terms and account restrictions before committing to a production deadline. Build a way to pause imports and reconcile partial runs.

Keep OAuth tokens out of shared notebooks and diagnostic screenshots. Store only the identifiers needed for recovery. A personal account is an appropriate place to test public reading material. Moving company documents there to avoid a Workspace error can violate the rules that protect those documents.

## Key Takeaways

- Google offers a personal Gemini Notebook API preview and a separate business route.
- The personal preview requires user OAuth and rejects Workspace accounts.
- Check the processing state of each new source before treating an import as complete.

## Related Reading

- [What Does NotebookLM Do? A Guide to Using Your Own Sources](/articles/what-does-notebooklm-do/)
- [How to Connect NotebookLM to Gemini and Check Your Sources](/articles/connect-notebooklm-to-gemini/)

## FAQ

### Can I use the NotebookLM API with a personal Gmail account?

Yes, Google documents a public preview for personal Google Accounts. Open Gemini Notebook once with that identity and configure the required OAuth access for your project.

### Can I use my Gemini API key?

The personal Gemini Notebook API requires an OAuth bearer token for a user. Its authentication guide explicitly says it does not accept API keys.

### Why do I get WORKSPACE_ACCOUNT_NOT_SUPPORTED?

That error identifies a Workspace account calling the personal preview. Confirm which identity authorized the app and consult your administrator for an approved business option.

### Can the API import a PDF?

The personal API documentation includes uploaded files such as PDFs. Check the source processing result after uploading and verify the document in the intended notebook.

### Can I ask a notebook questions through these methods?

The cited personal methods cover notebooks and sources. They do not establish a general chat endpoint. Check the current method reference for the exact operation your application needs.

### Does the business API use the same permissions?

No. Google documents a separate business setup with an active license, an authenticated user and the Cloud NotebookLM User role for notebook management.
