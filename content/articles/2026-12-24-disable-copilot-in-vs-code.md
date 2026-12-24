---
title: "How to Disable GitHub Copilot in VS Code and Keep Chat"
description: "Turn off GitHub Copilot suggestions in VS Code for one language or project, pause them briefly, or disable built-in AI entirely. Check which setting wins."
category: "GitHub Copilot"
author: "Tech Updates"
date: "2026-12-24"
readingTime: "9 min read"
featuredImage: "/images/disable-copilot-in-vs-code.webp"
featuredImageAlt: "Copilot in VS Code. Turn off suggestions or AI. A single dark keyboard with a red escape key."
tags: ["GitHub Copilot","VS Code","Inline suggestions","Editor settings"]
keyTakeaways: ["Use Snooze for a short break from inline suggestions.","Change github.copilot.enable to keep Chat available while limiting completions.","Set chat.disableAIFeatures to true to switch off built-in AI for a workspace or user."]
faqs: [{"question":"Can I disable Copilot in one VS Code project?","answer":"Yes. Open the project and choose Workspace in Settings. Turn on Chat: Disable AI Features there. Check whether the workspace file is shared before committing the change."},{"question":"How do I keep Copilot Chat but stop completions?","answer":"Use the Copilot menu in the status bar to turn off inline suggestions. Leave the broader AI setting alone and review next edit suggestions separately."},{"question":"Can I pause suggestions for ten minutes?","answer":"The documented Snooze button adds five minutes each time. Use it twice from an unsnoozed state and check the displayed duration. Cancel Snooze restores suggestions sooner."},{"question":"Why do I still see a list of methods?","answer":"VS Code language services can provide ordinary IntelliSense completions independently of Copilot. Check whether you see a suggestion list or faint text inside the line."},{"question":"Does disabling Copilot cancel my subscription?","answer":"No. An editor preference changes what VS Code offers. Manage your subscription or organizational seat separately if you want billing to change."},{"question":"How do I restore the original behavior?","answer":"Return to the scope you changed and reset that setting or restore your saved value. Check for a language exception and an active snooze before reinstalling anything."}]
---

## Short Answer

To disable GitHub Copilot in VS Code while keeping Chat, open the Copilot menu in the status bar and turn off inline suggestions. To hide Chat and disable the built-in AI features too, open Settings, search for `chat.disableAIFeatures` and check the box.

Choose Workspace for one project or User for a wider preference. If you only want a few quiet minutes, use Snooze in the Copilot menu.

## What the Question Really Means

Someone learning Python may want to finish a loop without seeing an answer. A developer reviewing a sensitive project may need to disable the entire built-in AI experience. A presenter might want suggestions back as soon as the demonstration ends.

The requests sound similar because all three people see Copilot in the editor. The right control depends on what you want to keep. Turning off the broad setting also removes the chat interface you may still use for explanations.

Look at the interruption before opening Settings. Is faint text completing the current line? Is the editor proposing a change somewhere else after you rename a variable? Are you trying to remove an entire panel? Each clue points to a different option.

## How It Works

### Inline suggestions complete the current line

The [VS Code guide to inline suggestions](https://code.visualstudio.com/docs/editing/ai-powered-suggestions) describes the Copilot menu and the language controls. The active file matters. With a Python file open, the language option applies to Python. Switch to a JavaScript file and the same menu offers a different language choice.

The setting behind those choices is `github.copilot.enable`. It stores a collection of language names and values. An asterisk supplies a general rule. A named language can have its own value.

### Next edit suggestions propose another change

If you edit one part of a program, Copilot can suggest a related change elsewhere. The [AI settings reference](https://code.visualstudio.com/docs/agents/reference/ai-settings) lists `github.copilot.nextEditSuggestions.enabled` separately. Search for it if the change you keep seeing appears away from your typing position.

A useful example is replacing a variable name in a declaration. The editor might propose changing a later use as well. If that is the behavior you want to stop, first adjust the setting for next edits and leave ordinary line completion available.

### The broad switch affects the editor

[Microsoft's Copilot setup instructions](https://code.visualstudio.com/docs/setup/copilot) explain that the built-in AI switch hides features including chat and inline suggestions and disables the Copilot extension. You can set it in the Settings editor or in the JSON settings file.

| Goal | Control | What to check afterwards |
| --- | --- | --- |
| Finish one exercise | Snooze | Time left in the pause |
| Write Python without suggestions | Language entry for python | Another language still follows its own rule |
| Stop predicted edits elsewhere | Next edit suggestions | Ordinary completions still behave as expected |
| Remove built-in AI in one project | Workspace AI setting | A different project keeps its settings |

## Practical Steps

### Take a short break

Open the Copilot menu in the status bar and select Snooze. Each press adds five minutes according to the VS Code documentation. Look at the remaining time before pressing again. Choose Cancel Snooze when you are ready to resume.

This works well when typing an example in front of a class. For an exam or another activity governed by rules, check the requirements first. A pause that expires automatically may be inappropriate for the session.

### Disable suggestions for a single language

Open a saved file in the language you want to change. Look at the language indicator near the bottom of the window. If it says Plain Text for a Python exercise, correct the language mode first.

Select Copilot in the status bar. Clear the option for inline suggestions in the current language. Leave the general option enabled if you want suggestions elsewhere.

If you prefer JSON, open the Command Palette, find Preferences: Open User Settings (JSON) and inspect the existing object. A small example for someone who wants Python off and JavaScript on looks like this.

```json
{
  "github.copilot.enable": {
    "*": true,
    "python": false,
    "javascript": true
  }
}
```

Merge the entries into your existing object. The example shows the relevant keys in isolation. Keep other language preferences you already have. Avoid creating a second copy of the same setting farther down the file.

### Stop completions across languages

Search Settings for `github.copilot.enable`. Set the general entry to false and inspect the individual entries for any explicit true values. A language exception can explain why suggestions disappear in one tab but continue in another.

Check the next edit setting separately. If you want to ask questions in Chat, verify that the broader AI disable option remains unchecked. Open Chat without submitting any project code and confirm the interface is still available.

### Disable the built-in features for one workspace

Open the project folder in VS Code. Press Ctrl and comma on Windows or Linux, or Command and comma on macOS. Select Workspace and look for `chat.disableAIFeatures`. Enable it.

For a workspace that uses a JSON settings file, the relevant entry looks like this.

```json
{
  "chat.disableAIFeatures": true
}
```

A positive value turns the features off because the setting itself means disable. If you intended to change your own editor everywhere, select User instead. Check the Source Control panel after a workspace edit. A change under .vscode can become part of the project if someone commits it.

### Verify both sides of the change

Use a scratch file without private material. For a language rule, open a second file in another language and inspect the Copilot menu in each. For a project rule, open a separate window on another folder and compare the effective settings.

A blank line with no suggestion is weak evidence by itself. The service may simply have nothing useful to offer there. Look for the disabled state in the relevant setting and check that the feature you intended to keep remains available.

### Record the previous scope

If you move between client projects, write down which profile and folder you used for the change. For example, a User setting with Python off and a Workspace setting with Python on can produce different results in two windows on the same machine. Check the effective value inside the project you care about before changing the wider rule. This often saves a second round of troubleshooting.

## Common Problems

### Suggestions return when you reopen the editor

Check whether you used Snooze. If you made a lasting change, look at the current profile and workspace. A different window may use a different profile, and a project setting may override a broader preference.

### The setting looks locked

A managed installation can have organization policies. Check the message beside the setting and ask the administrator responsible for the editor which controls apply. Changing accounts or editing policy files is unnecessary for diagnosing a managed preference.

### Faint text still appears

Look at other installed completion extensions. A second provider can offer a similar experience. Try a small sample file and identify the provider before turning off all editor suggestions. Keeping ordinary language assistance can make navigation and spelling corrections easier.

## What Does Not Work

Closing the Chat panel changes the layout. It gives you no assurance about inline completions. Signing out may disrupt other GitHub features you use and leaves the underlying preference unresolved.

Removing the entire settings file can reset unrelated shortcuts, themes and editor choices. Save the original value of the specific entry and change one control at a time. That makes it possible to reverse the change without rebuilding your setup.

## Safety and Limitations

The built-in AI switch covers the features Microsoft describes for VS Code. A separate terminal assistant, browser tool or independently installed extension can have its own controls. Review those tools individually if the project has a restriction on automated assistance.

Keep personal preferences out of shared project files unless the team agrees on the setting. When you finish a temporary review, return to the same scope and restore the previous value. Resetting a workspace entry lets the wider preference apply again, which may differ from explicitly setting the opposite value.

## Key Takeaways

- Use Snooze for a short break from inline suggestions.
- Change github.copilot.enable to keep Chat available while limiting completions.
- Set chat.disableAIFeatures to true to switch off built-in AI for a workspace or user.

## Related Reading

- [How to Use GitHub Copilot in VS Code on Your First Task](/articles/use-github-copilot-in-vs-code/)
- [How to Sign Out of GitHub Copilot in VS Code or Switch IDs](/articles/sign-out-github-copilot-vs-code/)

## FAQ

### Can I disable Copilot in one VS Code project?

Yes. Open the project and choose Workspace in Settings. Turn on Chat: Disable AI Features there. Check whether the workspace file is shared before committing the change.

### How do I keep Copilot Chat but stop completions?

Use the Copilot menu in the status bar to turn off inline suggestions. Leave the broader AI setting alone and review next edit suggestions separately.

### Can I pause suggestions for ten minutes?

The documented Snooze button adds five minutes each time. Use it twice from an unsnoozed state and check the displayed duration. Cancel Snooze restores suggestions sooner.

### Why do I still see a list of methods?

VS Code language services can provide ordinary IntelliSense completions independently of Copilot. Check whether you see a suggestion list or faint text inside the line.

### Does disabling Copilot cancel my subscription?

No. An editor preference changes what VS Code offers. Manage your subscription or organizational seat separately if you want billing to change.

### How do I restore the original behavior?

Return to the scope you changed and reset that setting or restore your saved value. Check for a language exception and an active snooze before reinstalling anything.
