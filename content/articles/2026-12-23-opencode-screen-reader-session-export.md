---
title: "OpenCode 2.6.7 Adds Screen Reader Controls and Speech Cues"
description: "OpenCode 2.6.7 gives desktop users a screen reader setting and spoken task updates. See how browse mode works and what a Markdown session export includes."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-23"
readingTime: "9 min read"
featuredImage: "/images/opencode-screen-reader-session-export.webp"
featuredImageAlt: "OpenCode 2.6.7. Screen reader support. A pair of charcoal headphones on a desktop beside a compact keyboard."
tags: ["OpenCode","Screen readers","Developer tools","Accessibility"]
keyTakeaways: ["OpenCode Desktop now lets you choose how it detects a screen reader.","The app can announce when an agent starts thinking and when you ask it to stop.","Desktop and web users can save a full session as Markdown or JSON."]
faqs: [{"question":"Where is the screen reader option in OpenCode?","answer":"Open Settings, choose Appearance and look for Screen reader below Reduce motion. You can also search for the setting by name."},{"question":"Which setting should I try first?","answer":"Start with Auto. If your reader works elsewhere but OpenCode misses it, try On with the same session and reader running."},{"question":"Does the thinking announcement read the model's reasoning?","answer":"No. It signals a change in activity. The speech cue leaves out the reasoning text and elapsed time."},{"question":"Does Stopping mean the agent has stopped?","answer":"It means OpenCode has sent the request. Wait for the final state and inspect any files the agent may already have changed."},{"question":"Can I still get a JSON export?","answer":"Yes. Choose JSON in the Export menu. The implementation also keeps the existing /export action for JSON and adds a separate Markdown command."},{"question":"Will a Markdown export include tool output?","answer":"The full format can contain tool details. Inspect the file for private paths, source code and sensitive output before sending it to anyone."}]
---

OpenCode released version 2.6.7 on December 22, giving desktop users control over screen reader detection. Developers who follow an AI coding session by ear can now hear when the agent starts thinking or begins to stop, without moving away from the code they are reading.

## News Summary

The [OpenCode 2.6.7 release notes](https://github.com/anomalyco/opencode/releases/tag/v2.6.7) list a new Screen reader control under Settings, then Appearance. The default, Auto, uses system detection. On lets people enable support when detection misses their setup. Off disables that support in the app.

There is a second change for readers who use a keyboard to explore a conversation. The desktop app now presents the conversation as a feed inside a larger document. That gives a screen reader a way to browse across the surrounding controls as well as the messages.

The release also adds a way to take the exchange out of the app. On Desktop and OpenCode Web, the Export menu and command palette offer full session transcripts in Markdown as well as JSON.

## What Happened

The project published the release on GitHub at 10:06 UTC on December 22, or 3:36 p.m. in India. Two changes behind the announcement tackle separate parts of the same experience. One concerns what a person can hear while an agent is working. The other concerns how a person can move around the app.

The [speech and settings change](https://github.com/anomalyco/opencode/pull/74793) describes a problem with relying entirely on the operating system. Some people run a portable copy of NVDA, a screen reader for Windows. If automatic detection misses that reader, a person can have speech in other apps and still miss activity updates in OpenCode. A manual switch gives that person a direct way to check whether detection is the problem.

The [native browse mode change](https://github.com/anomalyco/opencode/pull/74804) reorganizes the information the desktop app gives to assistive software. A screen reader needs to know which parts of a window belong together. A list of messages, a text editor and a row of window buttons each call for a different kind of navigation.

OpenCode now groups the main application content under one document when assistive support is active. That includes the sidebar, header, messages and the area where a user enters a prompt. The operating system's window controls stay outside that document.

## Why It Matters

Consider a developer reading a long test failure while an agent checks which change introduced it. The developer wants to stay at the first line where the expected and actual results differ. Moving to the bottom of the chat to look for signs of activity can mean losing that place.

A brief announcement can answer one question without interrupting the search for the other. The developer can hear that the agent has entered a thinking phase and keep reading the error. The implementation limits how often it announces the transition. It also leaves the reasoning text and the running clock out of that cue.

Stopping a task presents a different problem. Suppose a developer realizes the agent is looking at the wrong project and asks it to stop. There is a gap between sending that request and receiving confirmation. During that gap, starting a second task on the same files can make it hard to tell which task changed what.

The new cue gives the request its own audible state. A developer who hears it can wait for confirmation, check the working files and decide whether to start again. An interruption cannot tell the developer whether an earlier edit already reached disk. The project history or local changes still answer that question.

## Key Details

### What the three settings do

| Setting | How OpenCode responds | When to use it |
| --- | --- | --- |
| Auto | Uses system detection | Your reader is detected when you start the app |
| On | Enables assistive support explicitly | Your reader is active but the app misses it |
| Off | Disables the app's screen reader support | You want to turn off the behavior in OpenCode |

The implementation also describes a native environment setting called `OPENCODE_ACCESSIBILITY`. A value of `on` or `off` can override the choice saved in the interface. An unset value or `auto` leaves the saved preference in control. This detail matters if a team starts OpenCode through a shared launcher.

For example, if the menu shows On but the behavior never changes, check how the desktop process starts. A launcher can pass a value that differs from the one in a terminal window. The native app reads the override once, so a running copy may keep the value it saw earlier. Save your work before closing the app to check a change.

### How browse mode handles a long chat

The new arrangement has three levels, a window, a pane and a document. Inside the document, the timeline has the role of a feed. That means the reader can encounter the messages as part of the application instead of entering a second document just to read the conversation.

There is a limit to what that promises. A message can sit outside the visible area while the app still keeps it loaded for navigation. The change addresses those messages. It does not establish that a reader can jump straight to any point in a conversation whose older messages have yet to load.

### What goes into a saved session

The [Markdown export implementation](https://github.com/anomalyco/opencode/pull/74448) describes a full transcript format that can include thinking and tool entries. That makes the saved file different from the short spoken cue. Even if the reader announced just a change of state, the file can contain much more of the exchange.

A support engineer looking for one failed command can open a Markdown copy in a familiar editor and search for the error. A team that processes sessions with an existing script can keep choosing JSON. The command palette has a separate Export session as Markdown action, which helps avoid changing the output of an existing JSON workflow.

## Who Is Affected

People who use screen readers with the native desktop app have the clearest reason to look at the new setting. A person who already hears announcements in Auto may want to leave that choice alone and try moving between the conversation and sidebar.

For teams that support developers, the update changes the questions worth asking when someone reports silence. Can the person read existing messages? Can they reach the prompt? Do they hear a change when a task starts? The answers separate a navigation problem from an announcement problem.

The release has another change for developers who work on web pages. The [desktop HTML preview change](https://github.com/anomalyco/opencode/pull/72714) opens a local HTML file in the Files panel and keeps the file tree available. The preview can use linked styles, scripts, images and local links. A developer can check a page while keeping its source files nearby. The release makes no promise that a page shown there will be accessible to every reader.

## What Happens Next

A useful first check after updating is to open a short, familiar conversation. Find the first message using the reader's browse commands, move to the prompt and return to the message. Then repeat that route in a longer conversation with an earlier reply above the visible area.

For an activity check, ask the agent to explain a small sample of code without editing anything. Listen for a transition while keeping your place in an earlier message. A short answer may arrive before there is much to hear. If you need to check stopping, use a disposable example where an interruption has no effect on real work.

Record the version of OpenCode, operating system, reader version, selected mode and the exact action that failed. A report that says “I could read the previous reply in Auto, but only heard the next task start in On” gives a maintainer a much narrower problem to reproduce.

If you attach a transcript, make a copy and keep only what illustrates the problem. A few lines can show when a tool ran. A whole session may also contain unrelated work from earlier that day.

## What We Know and Do Not Know

The release confirms the setting, the two kinds of speech cues, native browse support and the transcript choices. The implementation explains how OpenCode decides when to announce a change. In particular, it can clear a pending stopping cue if a task ends before the app delivers the announcement. A fast stop can therefore sound different from one that takes a few seconds.

What remains open is how consistently those changes work across reader versions, operating systems and individual speech preferences. The release provides no compatibility table or measured success rate for those combinations. A useful assessment will need to cover both halves of the experience, whether a person can follow a task as it runs and whether they can get back to the exact line they were reading.

## Key Takeaways

- OpenCode Desktop now lets you choose how it detects a screen reader.
- The app can announce when an agent starts thinking and when you ask it to stop.
- Desktop and web users can save a full session as Markdown or JSON.

## Related Reading

- [Best OpenCode Alternatives for AI Coding](/opencode-alternatives/)
- [OpenCode 2.6.6 Brings GUI Plugins to Web and Remote Servers](/articles/opencode-web-remote-gui-plugins/)

## FAQ

### Where is the screen reader option in OpenCode?

Open Settings, choose Appearance and look for Screen reader below Reduce motion. You can also search for the setting by name.

### Which setting should I try first?

Start with Auto. If your reader works elsewhere but OpenCode misses it, try On with the same session and reader running.

### Does the thinking announcement read the model's reasoning?

No. It signals a change in activity. The speech cue leaves out the reasoning text and elapsed time.

### Does Stopping mean the agent has stopped?

It means OpenCode has sent the request. Wait for the final state and inspect any files the agent may already have changed.

### Can I still get a JSON export?

Yes. Choose JSON in the Export menu. The implementation also keeps the existing /export action for JSON and adds a separate Markdown command.

### Will a Markdown export include tool output?

The full format can contain tool details. Inspect the file for private paths, source code and sensitive output before sending it to anyone.
