---
title: "How to Uninstall Claude Code Without Losing Project Files"
description: "Identify your Claude Code install, remove the right copy on Windows, Mac or Linux, then check the result while keeping project files and settings safe."
category: "Claude"
author: "Tech Updates"
date: "2026-12-14"
readingTime: "7 min read"
featuredImage: "/images/how-to-uninstall-claude-code.svg"
tags: ["Claude Code","Terminal","Installation"]
keyTakeaways: ["Find the active command and its installation method before removing anything.","Use one matching removal procedure and verify the result in a new terminal.","Treat settings, subscriptions and project files as separate decisions."]
faqs: [{"question":"Why does Claude still run after I uninstall it?","answer":"A second installation or shell alias may remain. Compare all command matches with the list you saved before removal and identify the owner of each remaining path."},{"question":"Do I need to remove Node.js too?","answer":"No. Other applications and projects may need Node. Removing the global Claude Code package is enough for that particular npm installation."},{"question":"Can I keep my project instructions?","answer":"Yes. Leave the project's CLAUDE.md file and related configuration in place. Those files can remain useful to your team and to a future installation."},{"question":"What if I installed the program in WSL?","answer":"Inspect the command from inside the relevant Linux distribution. Removing a Windows package may leave a separately installed Linux executable available."},{"question":"Why did the settings folder return?","answer":"An editor extension or desktop application may still use it. Check which components remain installed before deleting any preferences again."},{"question":"Will uninstalling end my paid plan?","answer":"Removing a local program does not change billing. Check the account that manages your subscription separately if you also want to stop future charges."}]
---

## Short Answer

To uninstall Claude Code, identify which copy of the claude command your terminal runs. Use the package manager that installed it, or remove the native launcher and its version files if you used the native installer. Open a fresh terminal and check the command again.

Leave project folders, shared settings and session history alone while you remove the program. You can make a separate decision about those files after you know the command is gone.

## What the Question Really Means

There are several ways to get Claude Code onto a computer. A developer might start with npm, try the native installer later and also use an editor extension. The same name can appear in a terminal, an application menu and a sidebar. Removing one entry may leave the others working.

Think about why you want to uninstall it. If you are switching installation methods, you probably want to keep preferences and project instructions. If you are handing back a company computer, your administrator may have a separate process for removing local data and revoking access. If you only want to stop an editor panel appearing, start with the editor's extension settings.

The steps below focus on removing the command line program from the environment where you use it. They do not cancel a subscription or erase a remote account.

## How It Works

A shell searches a list of locations when you type a command. The first matching program normally runs, though aliases and functions can take priority. Removing the first copy can reveal an older one underneath. That is why a version number sometimes changes after a successful uninstall.

On macOS or Linux, open your usual Bash or Zsh terminal and run this inspection.

```sh
type -a claude
```

In Windows PowerShell, list the matches and their sources.

```powershell
Get-Command claude -All | Select-Object CommandType, Source, Definition
```

These checks help distinguish an executable from a shortcut. If you also use Windows Subsystem for Linux, repeat the Linux check inside the distribution. Windows and the Linux environment can have different installations.

[Anthropic's troubleshooting guide](https://code.claude.com/docs/en/troubleshooting) describes the built in doctor check. If the program still starts, run claude doctor and look at the installation information. Save the installation method and location for comparison. You do not need to share the entire diagnostic output.

## Practical Steps

### Save your work and identify the owner

Finish any running task. Review uncommitted edits in the project and save your own work. Close active Claude Code sessions before removing their executable. Keep a second terminal available if you want to compare paths.

Check the package list for the manager you remember using. Homebrew users can run `brew list --cask`. For a global npm installation, run `npm list -g --depth=0` in the same Node environment. Windows users can check `winget list Anthropic.ClaudeCode`.

### Choose the single matching method

[Anthropic's setup reference](https://code.claude.com/docs/en/setup) lists removal instructions for each distribution. Choose the row that matches what is actually installed.

| Installed through | Command for that installation |
| --- | --- |
| Homebrew stable cask | `brew uninstall --cask claude-code` |
| Homebrew latest cask | `brew uninstall --cask claude-code@latest` |
| Windows Package Manager | `winget uninstall Anthropic.ClaudeCode` |
| Global npm package | `npm uninstall -g @anthropic-ai/claude-code` |

If a Linux distribution package owns the program, use the matching apt, dnf or apk instructions in the setup reference. Check the proposed package list before confirming. Package sources and signing keys are separate system settings. On a managed machine, leave those decisions to the administrator.

### Handle a native installation separately

On macOS, Linux and WSL, inspect the launcher at `~/.local/bin/claude` and the version directory at `~/.local/share/claude`. On Windows, look under your user profile for `.local\bin\claude.exe` and `.local\share\claude`.

Check that the paths belong to the native installation. In a file manager, enable hidden items if necessary. Move the verified launcher and the specific Claude version folder to Trash or the Recycle Bin where available. Keep the containing bin and share folders. Other software may use both of them.

If you find a shortcut pointing somewhere unexpected, pause and inspect its destination. A third party package manager may own the real program. Removing its files by hand can leave that manager believing the program is still installed.

### Verify from a fresh session

Open a new terminal in the same environment. Repeat the original lookup. If there is no match, the shell can no longer find a command by that name. If you intended to keep one installation, confirm the remaining location and run `claude --version` to check it.

Return to your project and check the file list. An ordinary CLI removal should leave your working documents and source files alone.

## Common Problems

An npm uninstall may report success even though another Node installation contains a different global package. Compare the location from the shell lookup with the directory associated with your active Node manager. Switch to the original environment before trying again.

A shell alias can point at a file that has disappeared. If the lookup identifies an alias, inspect the corresponding line in your shell startup file. Save a copy before changing that one entry. Opening a new terminal will help you check the result.

An editor may continue to show Claude after the CLI disappears. Look at installed extensions and the desktop application separately. Closing a tab does not remove an extension.

## What Does Not Work

Deleting the nearest folder with Claude in its name can destroy useful settings while leaving the executable untouched. The user folder named .claude is different from the version folder under .local/share.

Avoid running every command in a removal guide. Each applies to a different installation. A missing package is a reason to check the path again, not a reason to remove a broader directory.

## Safety and Limitations

[Claude Code settings documentation](https://code.claude.com/docs/en/settings) distinguishes personal and project settings. A repository may include rules that teammates rely on. Check version control before touching local configuration or shared files.

Removing configuration can erase history and tool preferences. Other Claude applications can recreate some directories later. If your goal is a clean reinstall, test the new executable with the existing preferences before deciding whether a particular setting needs attention.

## Key Takeaways

- Find the active command and its installation method before removing anything.
- Use one matching removal procedure and verify the result in a new terminal.
- Treat settings, subscriptions and project files as separate decisions.

## Related Reading

- [How to Update Claude Code and Check Your Installed Version](/articles/how-to-update-claude-code/)
- [What Is CLAUDE.md? Claude Code Project Memory Explained](/articles/what-is-claude-md/)

## FAQ

### Why does Claude still run after I uninstall it?

A second installation or shell alias may remain. Compare all command matches with the list you saved before removal and identify the owner of each remaining path.

### Do I need to remove Node.js too?

No. Other applications and projects may need Node. Removing the global Claude Code package is enough for that particular npm installation.

### Can I keep my project instructions?

Yes. Leave the project's CLAUDE.md file and related configuration in place. Those files can remain useful to your team and to a future installation.

### What if I installed the program in WSL?

Inspect the command from inside the relevant Linux distribution. Removing a Windows package may leave a separately installed Linux executable available.

### Why did the settings folder return?

An editor extension or desktop application may still use it. Check which components remain installed before deleting any preferences again.

### Will uninstalling end my paid plan?

Removing a local program does not change billing. Check the account that manages your subscription separately if you also want to stop future charges.
