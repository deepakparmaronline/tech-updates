---
title: "What Does the Publish Button Do in Claude Artifacts?"
description: "Learn who can open a published Claude artifact, how the Share button differs and what happens to links and stored data if you choose to unpublish it."
category: "Claude"
author: "Tech Updates"
date: "2026-12-25"
readingTime: "9 min read"
featuredImage: "/images/claude-artifact-publish-button.webp"
featuredImageAlt: "Publishing in Claude. Who can open your link. A brass key on a paper envelope."
tags: ["Claude","Artifacts","Sharing"]
keyTakeaways: ["Publish on a legacy personal artifact creates a public link that other people can forward.","Check whether you are sharing an artifact, a team resource or a conversation.","Unpublishing a legacy artifact permanently removes its storage and prevents publishing that same artifact again."]
faqs: [{"question":"Can someone open a published artifact without signing in?","answer":"Anyone with the public link can view and use a legacy personal artifact. Features that call Claude can require an account and use the visitor's allowance."},{"question":"Does publishing send a message to my client?","answer":"The legacy publication flow gives you a URL to distribute. Copy it and decide who should receive it after you have checked the contents and access settings."},{"question":"Can someone save a copy of my artifact?","answer":"Anthropic says signed in users on eligible personal plans can copy and save published legacy artifacts. Assume a recipient could keep a copy even after you revoke the original link."},{"question":"What happens if I move to a Team plan?","answer":"Anthropic says public links created before upgrading to Team continue to work. Review older published items separately when moving client work into the organization."},{"question":"Can I embed a published artifact on my site?","answer":"For a published legacy artifact, use Get embed code and specify allowed domains. Confirm the embedded version works on your intended page and check the original public link separately."},{"question":"Can I publish the same artifact after unpublishing it?","answer":"Anthropic says a legacy artifact cannot be published again after that action. A later public release requires a new artifact and a new link."}]
---

## Short Answer

The **Publish** button on a legacy Claude artifact creates a public link. Anyone who gets the link can open the artifact, even if you originally sent it to just one person. Publishing also places the artifact in your library so you can find it outside the conversation.

If your screen says **Share** instead, pause and check the audience menu. Claude has different sharing controls for newer artifacts, older work made in a chat and organization accounts. The difference matters when a file contains client information or a private draft.

## What the Question Really Means

Imagine you built a small quotation calculator with Claude. A customer should be able to enter a quantity and see a proposed price. Your real cost, margin and notes about the negotiation should stay private.

Publishing can make the calculator available through a link. It does not decide which parts of the work are appropriate for a customer. A sample order might still show another buyer's details. The calculation itself might reveal a discount policy you intended to keep internal.

There are three decisions to make before sending anything. Choose the item you want to show, identify the people who should see it and decide whether those people may keep a copy. A public link is a poor fit if the answer to the second question is “only the person receiving this email.”

## How It Works

### Identify the control you actually have

[Anthropic's artifact sharing guide](https://support.claude.com/en/articles/9547008-share-artifacts) separates older chat artifacts from newer ones. The guide lists Publish for legacy artifacts on Free, Pro, Max and Ultra. It describes a separate organization link for legacy artifacts on Team and Enterprise.

| What appears on screen | What to check |
| --- | --- |
| Publish on an older personal artifact | Whether a public link is appropriate |
| Share and copy link for an older team artifact | Organization membership and files attached to the chat |
| Share on a newer artifact | Selected audience, individual invitations and access levels |
| Share in the conversation menu | Messages included in the conversation snapshot |

[Claude's artifact overview](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) covers the range of items you can create, including documents, slides and interactive work. Two colleagues can both describe their work as a Claude document while seeing different controls. Ask which button appears inside the open item before trying to follow a screenshot.

### A conversation has its own link

The [chat sharing instructions](https://support.claude.com/en/articles/10593882-share-and-unshare-chats) describe a snapshot of a regular Claude conversation. That snapshot can include a discussion you would never put in the final deliverable. Review the specific object that opens when you follow the link. A page full of prompts and responses is a different deliverable from the calculator.

For legacy work on Team and Enterprise, Anthropic also warns that people viewing a shared chat artifact can access attachments and files in that chat. A clean looking preview may therefore give an incomplete picture of the material shared.

## Practical Steps

### Prepare a version suitable for the audience

1. Open the finished item and examine every visible state. In a calculator, try a blank field, an unusually large quantity and an invalid value. Error messages and example results can contain text you forgot to replace.
2. Look for names, test addresses, private rates and links to internal folders. Review the source of an interactive artifact for confidential values. Remove them from the version intended for visitors.
3. Check the original chat for attachments. If it contains unrelated client files, create a clean example using approved material before sharing.
4. Confirm the account and workspace. A personal browser profile can be open beside a company account, and the sharing options can differ.
5. Pick the smallest audience that meets the need. For a public demonstration on a legacy personal artifact, open it, select Publish and copy the resulting link. For a private review, use an invitation where your artifact and organization support it.

### Test the recipient experience

For public material, try the copied address in a signed out browser. Check the page title, sample values, buttons and any sign in request. A visitor may be able to open the interface but need Claude to perform one particular action. Explain that requirement before sending the link.

For restricted material, ask an authorized colleague to open it with the intended account. Also verify that an account without permission cannot open the item. Do not send private information to an outside address merely to test access.

### Keep track of where the link goes

Record the artifact name, owner, audience and the places you put the URL. A link in a proposal, a help center and a pinned message creates three places to update if you replace the artifact. Include a date for reviewing access after a client project ends.

### Choose a delivery method for the calculator

Suppose the same calculator has three audiences. A public visitor needs to try a sample order. A customer needs to read a fixed quote. Your finance team needs to inspect the pricing assumptions. Those goals call for three different versions.

Give the visitor a demonstration built from fictional rates. For the customer, export the approved quote with its validity date and terms. Keep the underlying assumptions in a restricted workspace for the finance team. This separation also makes revisions easier. You can change the public example without changing a price already offered to a customer.

Before sending the final quote, compare its totals with the approved version and check the filename. A document called “client draft with internal rates” can disclose information even when its visible contents are clean.

## Common Problems

A client reports that a link requires a company login. Check whether you used the legacy Team or Enterprise sharing flow. Anthropic says that link stays inside the organization even when external sharing is available for other artifacts. Repeatedly copying the same URL will produce the same result.

Another visitor can open the artifact but sees almost nothing. Test with a fresh session. The creator may be looking at information saved in personal storage that a new visitor cannot access. Include safe starter values or a short explanation of what to enter.

Sometimes the creator cannot find Publish at all. Open the artifact itself and look for Share. On a managed plan, ask the owner which sharing options the organization permits. Moving customer material to a personal account to find a different button can expose it outside the intended workspace.

## What Does Not Work

Deleting the email that contains a link does little if someone has already copied the address. Change access on the artifact. For a newer shared item, open Shared and review the audience beside Copy link. Restricting the link to invited people still leaves existing invitees with access. Remove individual permissions as needed.

Deleting the original conversation is also an unreliable way to stop access to a newer artifact. Check its sharing settings directly and verify the result from another session.

An embed domain list controls where a published item can be embedded. A visitor with the public URL may still open it directly. Treat the decision to make the item public separately from the choice of websites that can display it.

## Safety and Limitations

**Unpublish has lasting consequences for legacy artifacts.** Anthropic says the action revokes access, permanently deletes personal and shared storage data used by the artifact and prevents publishing that same item again.

Before using it for routine cleanup, determine whether anyone depends on saved entries. Preserve information you are authorized and required to keep through an approved method. If private information has already been disclosed, follow your organization's incident process promptly. A copied file or screenshot may still exist after link access ends.

For a harmless public calculator, a link may be exactly what you want. For a client quotation, an invitation to an approved workspace or a reviewed static document may make the audience much easier to control. Choose based on what another person should be able to do after they open the result.

## Key Takeaways

- Publish on a legacy personal artifact creates a public link that other people can forward.
- Check whether you are sharing an artifact, a team resource or a conversation.
- Unpublishing a legacy artifact permanently removes its storage and prevents publishing that same artifact again.

## Related Reading

- [What Are Claude Artifacts? A Practical Guide for Beginners](/articles/what-are-claude-artifacts/)
- [How to Download Files from Claude AI Without Losing Them](/articles/how-to-download-file-from-claude-ai/)

## FAQ

### Can someone open a published artifact without signing in?

Anyone with the public link can view and use a legacy personal artifact. Features that call Claude can require an account and use the visitor's allowance.

### Does publishing send a message to my client?

The legacy publication flow gives you a URL to distribute. Copy it and decide who should receive it after you have checked the contents and access settings.

### Can someone save a copy of my artifact?

Anthropic says signed in users on eligible personal plans can copy and save published legacy artifacts. Assume a recipient could keep a copy even after you revoke the original link.

### What happens if I move to a Team plan?

Anthropic says public links created before upgrading to Team continue to work. Review older published items separately when moving client work into the organization.

### Can I embed a published artifact on my site?

For a published legacy artifact, use Get embed code and specify allowed domains. Confirm the embedded version works on your intended page and check the original public link separately.

### Can I publish the same artifact after unpublishing it?

Anthropic says a legacy artifact cannot be published again after that action. A later public release requires a new artifact and a new link.
