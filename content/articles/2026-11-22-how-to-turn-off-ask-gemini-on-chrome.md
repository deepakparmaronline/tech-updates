---
title: How to Turn Off Ask Gemini in Chrome and Stop Tab Sharing
description: Hide the Ask Gemini button in desktop Chrome, stop an unwanted keyboard shortcut and check whether a new chat automatically includes the tab you're viewing.
category: Gemini
author: Deepak Parmar
date: '2026-11-22'
readingTime: 4 min read
featuredImage: /images/how-to-turn-off-ask-gemini-on-chrome.svg
tags:
- Google Chrome
- Gemini in Chrome
- Tab sharing
- Keyboard shortcuts
keyTakeaways:
- Unpin Gemini removes the button at the top of the browser.
- Turn off automatic tab sharing separately if you want to choose which pages to include.
- Use Update tabs to inspect a conversation that was open before you changed the default.
faqs: []
updated: '2026-12-31'
editorialContribution: A two tab check distinguishes the default in a new conversation from tabs selected in an existing one, with separate checks for keyboard and suggestion controls.
editorialFormat: flexible
---

Right click the top of your Chrome window and choose **Unpin Gemini** to remove the Ask Gemini button. You can also open Chrome's three dot menu, choose **Settings**, then **AI innovations** and **Gemini in Chrome**. Under **Preferences**, switch off **Show Gemini at the top of the browser**.

If all you wanted was a cleaner toolbar, you're done. You can use **Pin Gemini** to reverse the change.

If you're concerned about which page Gemini can see, leave the button available for a moment. It makes it easier to check what you're sharing before you hide it.

## Check the tabs in an existing chat first

Think of the difference between removing a shortcut to a meeting and leaving the meeting itself. Hiding the button doesn't tell you which tabs are selected in an open conversation.

In a regular Gemini in Chrome chat, find **Update tabs** in the text box. [Google's instructions for Gemini in Chrome](https://support.google.com/chrome/answer/16283624?hl=en) say a check mark identifies a shared tab. Select a checked tab to remove it. Open the list again to confirm the selection changed.

To change what happens next time, return to **Settings** and open **AI innovations**, then **Gemini in Chrome**. Look under **Permissions** and turn off **Share current tab by default**. Microphone access, precise location and permission to browse for you are separate controls. You can leave them alone if your only goal is to choose pages manually.

## A two tab check that needs no private data

Use two public pages with clearly different titles, such as a museum's opening hours and a weather forecast. Close any sensitive pages you don't need. You won't have to send a prompt.

1. Open the museum page in the Chrome profile you just changed. Start a new Gemini chat and inspect **Update tabs**. Check whether the museum page is selected automatically.
2. If you want to test manual selection, choose the public museum page yourself. Confirm the check mark appears, then remove it. Skip this step if you prefer to share nothing.
3. Switch to the forecast tab. Use **Start new chat** in Gemini, looking under **More options** if necessary. Check the list again. With automatic sharing off, the forecast should stay unselected unless you add it.

If the museum page was checked in an earlier chat but the forecast is clear in the new one, the new default may already be working. Go back to the old conversation and check its selections separately. If both fresh chats select the current page, confirm you're using the profile where you changed Permissions and that you started a new chat each time.

This check follows Google's documented controls for regular desktop chat. We didn't change a signed-in Chrome profile. The check shows what's selected now. It can't confirm deletion of previously shared content or account activity.

## The button is gone but Gemini still opens

Watch what appears when you press the keys. Opening the panel, moving focus and selecting part of a page are separate actions. [Google's shortcut list](https://support.google.com/chrome/answer/16988996?hl=en) gives these defaults.

| Action | Windows | Mac |
| --- | --- | --- |
| Open or close Gemini | Alt + G | Control + G |
| Switch focus between Gemini and the tab | Alt + Shift + G | Control + Command + G |
| Start selection mode | Ctrl + Alt + G | Control + Shift + G |

If selection mode interrupts another shortcut, changing the first row won't address it. In the Gemini panel, open **More options**, then **Settings & help** and **Open Chrome settings**. Select the edit control beside the matching shortcut and choose a combination that doesn't conflict.

For interruptions outside Chrome, check **Use shortcut across OS apps**. To remove the system tray or Mac menu bar entry too, look under Preferences for the setting that pairs that entry with the keyboard shortcut.

## What if the prompt is below the address bar?

A suggestion underneath the address bar has its own menu. Use the settings control beside that suggestion and choose **Dismiss** for just that idea. To stop future suggestions there, follow **Settings**, **Suggestions, powered by AI**, then turn off **Show suggestions**.

That control applies to suggestions. Don't use a right click menu entry on a webpage as the test for whether the toolbar button is hidden. If you're unsure which experience you're seeing, compare [Gemini in Chrome and the standalone Gemini app](/articles/what-is-gemini-in-chrome/) before changing any more settings.
