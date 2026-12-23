---
title: "How to Install GitHub Copilot CLI on Windows, Mac and Linux"
description: "Install GitHub Copilot CLI with WinGet, Homebrew or npm, check which executable your terminal finds and sign in safely from a small practice folder."
category: "GitHub Copilot"
author: "Tech Updates"
date: "2026-12-23"
readingTime: "8 min read"
featuredImage: "/images/install-github-copilot-cli.webp"
featuredImageAlt: "GitHub Copilot CLI. Install and sign in. A small mechanical keyboard with a braided cable on a slate desk."
tags: ["GitHub Copilot","Command line","Homebrew","WinGet"]
keyTakeaways: ["Use one supported package manager and check that the terminal finds the copilot executable.","The npm installation requires Node.js 22 or later.","Start in a folder you control and check the account before opening private code."]
faqs: [{"question":"What is the command to start GitHub Copilot CLI?","answer":"Open a terminal in the folder you want to work with and type copilot. Once the interactive interface opens, enter /login if prompted to authenticate."},{"question":"Do I need Node.js on Windows?","answer":"The npm installation requires Node.js 22 or newer. GitHub also documents WinGet as a Windows installation route, so you can choose that path without following the npm setup."},{"question":"Is installing Copilot in VS Code enough?","answer":"The terminal needs to find the standalone executable. Check Get-Command copilot in PowerShell or command -v copilot in a compatible shell before installing a second copy."},{"question":"Can I use Homebrew on Linux?","answer":"Yes. GitHub documents the Homebrew cask for both Linux and macOS. Confirm that brew is available in the same shell where you intend to use Copilot."},{"question":"Why does the CLI ask whether I trust a folder?","answer":"A coding assistant can work with files in the current project. Review the directory contents and origin before trusting it. Use a separate practice folder for the first session."},{"question":"Do I need to provide a token in chat?","answer":"No. Use the supported sign in flow when prompted. Keep access tokens, temporary codes and private configuration out of prompts, screenshots and support messages."}]
---

## Short Answer

Install GitHub Copilot CLI with `winget install GitHub.Copilot` on Windows or `brew install --cask copilot-cli` on macOS and Linux. If you already use Node.js 22 or newer, `npm install -g @github/copilot` is another supported option.

Choose one method. Open a fresh terminal, move into a trusted folder and run `copilot`. If you need to sign in, type `/login` inside the Copilot session and follow the prompts.

## What the Question Really Means

Installing a terminal assistant involves three checks. Your operating system needs to find the program, the program needs an eligible account or provider and the assistant needs an appropriate place to work.

You can pass the first check and fail the second. A terminal that opens Copilot and immediately asks you to sign in has already found the executable. Reinstalling the package at that point rarely solves an account problem.

The opposite is common too. You may be using Copilot in an editor every day while a new terminal says it cannot find the command. Check the shell directly before changing your subscription or editor settings.

## How It Works

[GitHub's installation guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) lists WinGet, Homebrew, npm and other distribution methods for the standalone CLI. Each package manager puts the program somewhere on your machine. The shell searches a list of directories called PATH when you enter the program name.

That is why an existing terminal window may behave differently from a new one after installation. A program launched before the environment changed may still have the previous list of directories.

| Setup | First choice | Check before installing |
| --- | --- | --- |
| Windows with WinGet | GitHub.Copilot | PowerShell and WinGet are available |
| Mac with Homebrew | copilot-cli cask | Supported macOS release and working brew command |
| Linux with Homebrew | copilot-cli cask | Homebrew is available to your normal user |
| Existing Node development environment | @github/copilot | Active Node version is at least 22 |

GitHub lists macOS 14 or later as its normal requirement. Support on Ventura from 13.5 is described as best effort. Earlier releases than 13.5 cannot start the CLI according to the guide. On Windows the guide calls for PowerShell and also mentions Windows PowerShell 5.1.

For the usual GitHub sign in, check that your account has an active Copilot subscription. GitHub documents exceptions for supported custom model providers and eligible Microsoft Entra accounts. Entra sign in is currently listed for Windows and macOS. A separate provider can have its own charges.

## Practical Steps

### Check for an existing installation

In Windows PowerShell, try the following command.

```powershell
Get-Command copilot -All
```

In Bash or Zsh, inspect the command the shell would launch.

```sh
command -v copilot
type -a copilot
```

If a path appears, check whether it belongs to an installation you recognize. If several paths appear, record them before making changes. An old installation earlier in PATH can hide a newer one.

### Install on Windows with WinGet

Open PowerShell under the account you use for development. Confirm WinGet is available, then install the stable package.

```powershell
winget --version
winget install GitHub.Copilot
```

Review the package information and any prompts. Once installation finishes, open a new PowerShell window. Repeat Get-Command to check whether Windows can find Copilot. A corporate computer may require distribution through a managed catalog.

### Install on macOS or Linux with Homebrew

If you already use Homebrew, open the terminal where you normally build projects.

```sh
brew --version
brew install --cask copilot-cli
command -v copilot
```

The package name used by Homebrew and the command you run afterward differ. The cask is called copilot-cli. The program you start is called copilot.

### Install with npm

Choose this route if you already maintain Node and prefer to manage global tools through npm. Check the version visible in the active shell.

```sh
node --version
npm --version
npm install -g @github/copilot
npm list -g --depth=0 @github/copilot
```

If Node reports an older major release, use the supported runtime for this installation or choose another documented package manager. A project pinned to an older Node release does not need its dependencies rewritten just to install a terminal tool.

Developers who switch Node versions frequently should note which one supplied the global package. After changing versions, a different npm prefix may become active.

### Start a small practice session

Create an empty folder in a location you control. Add a short README containing three invented project tasks, including one marked complete. Open a terminal in that folder and run the following.

```sh
copilot
```

[GitHub's quickstart](https://docs.github.com/en/copilot/get-started/cli-quickstart) describes the directory trust prompt and the interactive login command. Check the directory before accepting. If the session asks you to authenticate, enter `/login` there and check which identity opens in the browser.

For a first request, try “Read the README and list the two unfinished tasks. Leave all files unchanged.” Compare the reply with the three lines you wrote. Review any request to run a command before allowing it.

This exercise checks more than a greeting. It tells you whether the assistant can work with the intended file and whether you understand the permission prompts in your configuration.

### Keep a short installation record

After the exercise, close the terminal and start a fresh one in the same project. Run the version check again. If the command disappears, you have learned something useful before touching a real repository. The first window had access to a program the new shell cannot find.

Record the package manager, version, executable location and shell name in your setup notes. On a machine where you sometimes work inside a Linux environment and sometimes in Windows, include which side you used. That small detail helps a teammate reproduce your setup. Leave account codes, login links and tokens out of the record.

## Common Problems

### The command works in one terminal but fails in another

Compare the executable path in both windows. Check whether the integrated terminal in your editor uses a different shell, Node version or operating system. A Windows terminal and a Linux environment inside Windows can have separate installations.

### The package manager reports success but the wrong program opens

Inspect all matches for the command. A shell alias or an older binary may appear first. Identify which package manager owns each path before removing anything. Uninstalling every matching program can affect other projects.

### The browser signs in under the wrong account

Check the username in the browser before authorizing the request. If your employer provides access, confirm the assigned account and organization policy. A personal account with access to a repository may still lack the work subscription.

### npm reports a permission error

Inspect the global prefix with `npm config get prefix`. Follow your team's approved setup for global packages. Avoid changing ownership of broad system directories or relaxing managed installation controls to get one tool running.

## What Does Not Work

Installing three copies at once makes it harder to discover which version actually runs. Use one method and verify its path before considering a second.

Pasting `/login` into an ordinary shell also misses the intended interface. Start the interactive program first. The slash command belongs inside that session.

A conversational answer from the CLI does not establish that it used the correct project. Ask about a distinctive detail from the practice file before trusting a longer explanation.

## Safety and Limitations

A terminal assistant may have access to tools that read or change files. GitHub explains that approval behavior depends on permission settings. Keep the initial directory small and avoid starting from a home directory containing credentials or unrelated projects.

Read proposed operations before approving them. For your first real change, use a project with a clean working tree and inspect the resulting diff. Run the project's normal tests before accepting the edit.

If setup fails, a useful support report includes the operating system, installation method, executable location with private details removed and the exact stage that failed. Those facts help distinguish a missing program from an account or directory issue.

## Key Takeaways

- Use one supported package manager and check that the terminal finds the copilot executable.
- The npm installation requires Node.js 22 or later.
- Start in a folder you control and check the account before opening private code.

## Related Reading

- [What Is GitHub Copilot? A First Guide With a Code Example](/articles/what-is-github-copilot/)
- [How to Use GitHub Copilot in VS Code on Your First Task](/articles/use-github-copilot-in-vs-code/)

## FAQ

### What is the command to start GitHub Copilot CLI?

Open a terminal in the folder you want to work with and type copilot. Once the interactive interface opens, enter /login if prompted to authenticate.

### Do I need Node.js on Windows?

The npm installation requires Node.js 22 or newer. GitHub also documents WinGet as a Windows installation route, so you can choose that path without following the npm setup.

### Is installing Copilot in VS Code enough?

The terminal needs to find the standalone executable. Check Get-Command copilot in PowerShell or command -v copilot in a compatible shell before installing a second copy.

### Can I use Homebrew on Linux?

Yes. GitHub documents the Homebrew cask for both Linux and macOS. Confirm that brew is available in the same shell where you intend to use Copilot.

### Why does the CLI ask whether I trust a folder?

A coding assistant can work with files in the current project. Review the directory contents and origin before trusting it. Use a separate practice folder for the first session.

### Do I need to provide a token in chat?

No. Use the supported sign in flow when prompted. Keep access tokens, temporary codes and private configuration out of prompts, screenshots and support messages.
