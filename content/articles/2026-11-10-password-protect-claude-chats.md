---
title: Can You Password Protect Claude Chats on a Shared Device?
description: Check who can reopen a Claude chat on your phone, in a browser or through a shared link. See what an app lock, Incognito and turning off Memory each protect.
category: Claude
author: Deepak Parmar
date: '2026-11-10'
readingTime: 4 min read
featuredImage: /images/password-protect-claude-chats.svg
tags:
- Claude
- Chat privacy
- Sharing
- iPhone
keyTakeaways:
- A phone app lock leaves separate browser sessions untouched.
- Turning off Memory for one conversation still leaves it in your history.
- Review the invitation, link and snapshot before sharing a conversation.
faqs: []
updated: '2026-12-27'
editorialContribution: A three route privacy check traces how the same chat could be reached from an app, browser or shared snapshot. Includes a harmless rehearsal and an invitation audit.
editorialFormat: flexible
---

You lock the Claude app on your phone, hand it to a friend and remember that Claude is also open in Safari. Can they still see yesterday's chat?

If the browser is signed in to the same account and can open that conversation, yes. The lock on the app does nothing to the browser tab. Anthropic's published controls do not document a separate password or PIN that travels with one saved Claude conversation.

Which control helps depends on how someone could reach the text. Start with the route they already have.

## Someone is borrowing your phone

On an iPhone that supports app locking, touch and hold the Claude icon on the Home Screen. If **Require Face ID** appears, select it and confirm. Your phone may offer Touch ID or a passcode instead. [Apple explains how app locking works](https://support.apple.com/guide/iphone/lock-or-hide-an-app-iph00f208d05/ios), including when authentication is required again.

Consider who knows the device passcode. If that person can use the same code to open the app, the lock may do little for you.

### Rehearse the handoff with a harmless message

Before lending a device, try this yourself with a regular conversation containing only a made up shopping list. Use a distinctive word such as “kumquat” so you can recognize the chat without opening anything personal.

1. Quit the locked app and reopen it. Check that the authentication screen appears before any conversation is visible.
2. Open each browser you normally use for Claude. Check whether you can find the shopping list without signing in again.
3. Look for any exported copy you saved to Files or Downloads. Test whether you can open the copy with Claude closed.

Treat every successful route separately. Sign out of the browser before the handoff if it opens your history. Keep downloaded copies in a location only you can access. If you cannot isolate your sessions, use a separate device account or avoid lending the unlocked device.

This is a check for you to perform. We did not test a personal iPhone or Claude account.

## Someone already has a link

A phone lock cannot withdraw a link. Open **Settings > Privacy > Shared chats** on Claude and find the conversation. Then open its sharing settings. Look for both the audience and what was visible at the moment of sharing.

**An email invitation** is tied to the address you invited. Forwarding the invitation alone does not let a different account in. The invitation includes your name and the chat title, so even the title deserves a quick review. [Anthropic's invitation guide](https://support.claude.com/en/articles/16762496-share-a-chat-with-specific-people) describes how to remove someone under **People with access** or turn off the entire share.

**A public link** lets anyone with the URL view the snapshot without signing in. Anthropic says Team and Enterprise users cannot create these public links. On plans that allow them, switch sharing off to invalidate the link. A search engine instruction to keep the page out of results does nothing to stop a recipient opening the URL. See the [public link rules](https://support.claude.com/en/articles/16762437-public-links-for-shared-chats).

Here's an easy mistake. You attach a proposal, ask Claude to extract the budget, then share the result for feedback. The public snapshot excludes the attached file. The budget printed in the reply is still visible. Read the conversation from the first message through the shared answer, including any artifacts.

Messages added after an invitation stay outside its snapshot unless you update the share. Turning sharing off cannot recall a screenshot. Within an organization, some recipients may also be able to continue a shared conversation with a copy of its files.

## You want a new conversation to stay out of history

For a new chat outside a project, select the ghost icon before typing. [Anthropic's Incognito instructions](https://support.claude.com/en/articles/12260368-use-incognito-chats) describe the tradeoff. Claude skips existing memory and keeps the conversation out of normal history and future memory entries. You cannot convert it to a saved regular chat later.

Incognito still has a default retention period of 30 days. Organizational policies can extend that period, and account owners can receive these chats in organizational exports. Follow your workplace rules for restricted material.

Inside a project, you may see a **Memory** switch in the plus menu instead. Turning it off before your first message prevents memory use and updates in that conversation. The chat remains in history and can still appear in searches of past conversations. That detail matters if you are [managing Claude memory](/articles/does-claude-have-memory/) on a shared computer.

If your goal is to keep a chat for tomorrow while hiding it from another person who uses the same login, neither setting solves that problem. Use separate accounts before you start.
