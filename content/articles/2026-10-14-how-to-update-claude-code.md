---
title: How to Update Claude Code When the Old Version Still Runs
description: Match the Claude Code update command to your installation, verify the active path and use a Bash check to explain why one terminal still runs an older copy.
category: Claude
author: Deepak Parmar
date: 2026-10-14
readingTime: 4 min read
featuredImage: /images/how-to-update-claude-code.svg
tags:
- Claude Code
- Bash
- Homebrew
- npm
keyTakeaways:
- Check the executable in the terminal where you saw the problem before choosing an updater.
- A package manager can update one copy while Bash keeps running a different one.
- Compare the release channel and the version in a fresh terminal before removing an installation.
faqs: []
updated: '2027-01-01'
editorialContribution: A reproducible Bash experiment with two harmless executables shows how the cached location can differ from the first file in PATH after a new installation appears.
editorialFormat: flexible
---

For a native Claude Code installation, run `claude update`, restart Claude Code and check `claude --version`. If you installed it with a package manager, use the matching command below. When the updater reports success but the old version keeps appearing, check which copy the terminal is starting before you install anything else.

That last check matters if you work in two places, such as a laptop terminal and the terminal inside an editor connected to a remote machine. Updating your laptop won't change the program on the remote machine.

## Identify the copy you intend to update

In the terminal that showed the old version, run these two commands and keep the output for comparison.

```sh
claude --version
claude doctor
```

[Anthropic's setup guide](https://code.claude.com/docs/en/setup) describes the installation diagnostics and the last recorded update attempt. Look for the install method and any update warning. If the command itself is missing, start with [opening Claude Code in a terminal](/articles/how-to-open-claude-code-in-terminal/).

In Bash, run `type -a claude` to list the available choices. An alias or a shell function can take precedence over a file. In PowerShell, use `Get-Command claude -All` and compare the command types and locations. Keep private directory names out of public support tickets.

## Run one update command

Save your work first. Use the row that matches your installation. Running all of these can leave you with another copy.

| Installation | Command |
| --- | --- |
| Native installer | `claude update` |
| Homebrew stable cask | `brew upgrade claude-code` |
| Homebrew latest cask | `brew upgrade claude-code@latest` |
| WinGet | `winget upgrade Anthropic.ClaudeCode` |
| Global npm install | `npm install -g @anthropic-ai/claude-code@latest` |

For a Linux distribution package, use the package manager that owns the installation. If your organization manages updates, check its approved release before trying to switch channels. Close running Claude Code sessions if WinGet reports a locked executable.

Native updates normally download in the background and take effect at the next launch. Homebrew's stable cask can trail the latest release. If your version matches the installed cask but differs from a teammate's, compare channels before treating that difference as a failure.

## The terminal that remembered yesterday's location

On January 1, 2027, we reproduced a confusing result with GNU Bash 5.2.37 on Linux. We used two tiny programs named `demo-tool` that only printed a word. No Claude installation or account was involved.

To repeat the experiment, start a disposable Bash session with `bash --noprofile --norc` and work in a new empty directory. The following commands create two folders and a file in each.

```bash
mkdir early late
printf '#!/bin/sh\necho old\n' > late/demo-tool
chmod +x late/demo-tool
export PATH="$PWD/early:$PWD/late:$PATH"
demo-tool
printf '#!/bin/sh\necho new\n' > early/demo-tool
chmod +x early/demo-tool
type -a demo-tool
hash -t demo-tool
demo-tool
hash -d demo-tool
demo-tool
```

The first run printed **old**. Only the late folder contained the program. After we added the earlier copy, `type -a` listed early first, but `hash -t` still showed late. The second run printed **old** again. After Bash forgot that one location, the third run printed **new**. Type `exit` to leave the disposable shell.

The important detail is that the folder order stayed exactly the same while a new executable appeared. The shell had remembered the location of the previously available file. You can read the explanation of the two options in Bash with `help hash`.

## Verify the result where you work

In your original Bash terminal, `hash -t claude` shows a remembered path if one exists. If it points to the old copy and you have verified the intended location, use `hash -d claude` to forget that one entry. It leaves both files on disk. If Bash reports no entry, skip that step.

Run `claude --version` again, then compare it with a newly opened terminal in the same environment. If the paths still differ, compare shell startup settings and any active Node version manager. If they agree but the update failed, follow [Anthropic's installation troubleshooting guide](https://code.claude.com/docs/en/troubleshooting) with the exact diagnostic message. Keep both installations intact until you know which one your editor and scripts use.
