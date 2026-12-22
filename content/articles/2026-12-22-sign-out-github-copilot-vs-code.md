---
title: "How to Sign Out of GitHub Copilot in VS Code or Switch IDs"
description: "Sign out of GitHub Copilot in VS Code, select a different account for one workspace and check why the editor still shows a Free plan or an old login."
category: "GitHub Copilot"
author: "Tech Updates"
date: "2026-12-22"
readingTime: "9 min read"
featuredImage: "/images/sign-out-github-copilot-vs-code.webp"
featuredImageAlt: "Sign Out of Copilot. Switch accounts in VS Code. A dark keyboard and the lower corner of a monitor on a developer desk."
tags: ["GitHub Copilot","VS Code","GitHub accounts"]
keyTakeaways: ["Use the Accounts menu in the Activity Bar to sign out of the selected GitHub identity.","A workspace preference can switch Copilot between accounts from the same provider.","Check your browser identity during sign in and verify the account in the editor afterward."]
faqs: [{"question":"Can I sign out of Copilot without uninstalling it?","answer":"Yes. Open Accounts in VS Code, select your GitHub username and choose Sign Out. The software remains installed so you can authenticate again later."},{"question":"Can I keep my personal and work accounts in VS Code?","answer":"Yes, for supported accounts you can set the preferred Copilot account for a workspace and profile. Check the authentication provider before trying to switch between GitHub.com and GHE.com."},{"question":"Will signing out cancel Copilot Pro?","answer":"No. Signing out changes authentication in the editor. Subscription changes belong in the billing controls for the account that pays for the plan."},{"question":"Why does Copilot still show Free after I switch?","answer":"Confirm which username has paid access and which one Copilot selected in this workspace. Check any organization assignment before starting a new subscription or trial."},{"question":"Will my local code disappear when I sign out?","answer":"Signing out of a GitHub account in VS Code does not delete your project files. Save open work first. Other extensions using that account may need a new sign in."},{"question":"Do I need to change my Git email?","answer":"No. Your Git author email controls the identity written in commits. Copilot checks an authenticated GitHub account. Changing commit metadata will not move a Copilot subscription."}]
---

## Short Answer

To sign out of GitHub Copilot in VS Code, open **Accounts** in the Activity Bar, select your GitHub username and choose **Sign Out**. Confirm the prompt. If you want to work under another account, check which browser profile opens before signing back in.

If both accounts are already available and you want to change just one project, try **Manage Extension Account Preferences** first. That can spare you a sign out that affects other GitHub features.

## What the Question Really Means

Imagine you open a company project on Monday and see an offer to try Copilot Free. Your employer assigned you a seat last week. Yesterday you worked on a personal project using another GitHub account. Which account is the editor using now?

There are several places a username can appear. A browser has a signed in GitHub session. VS Code has accounts available to extensions. An extension can have a preferred account in a particular workspace. A terminal may have its own credentials for Git.

The username beside a successful push tells you very little about which account provides suggestions in the editor. Start with the account that owns the subscription or received the organization seat. Write down that username before changing anything.

## How It Works

[Microsoft's Copilot setup guide for VS Code](https://code.visualstudio.com/docs/setup/copilot/) documents two ways to change accounts. You can sign out of the current GitHub account and sign into another one. You can also choose the account used by the Copilot extension in a particular workspace and profile.

The second option is useful when you still need the first account for other features. The preference is saved for the workspace and profile. A selection in a personal folder may differ from the one in a company workspace, even when both windows look the same.

| What you need | First action | What to verify |
| --- | --- | --- |
| Remove a GitHub login from the editor | Accounts, username, Sign Out | That username is no longer available there |
| Use a different existing account in one project | Manage Extension Account Preferences | The selected Copilot account in that window |
| Repair a stale sign in | Sign out, reload and authenticate again | Access returns under the correct username |
| Stop paying for a personal subscription | Review GitHub billing separately | The subscription status and renewal details |
| Quiet suggestions while presenting | Change the relevant editor controls | Suggestions stop without removing other sessions |

A preference is a selection among available accounts. It does not remove the unused login. That distinction matters on a borrowed computer where you want your account gone completely.

## Practical Steps

### Sign out from the current window

Save open files and finish any operation that needs the account. In a typical layout, the Accounts icon sits near the bottom left of the Activity Bar. If you moved the bar, look for the account icon in its current location.

Open Accounts and inspect the usernames. Select or hover over the GitHub identity you want to remove. Choose Sign Out and read the confirmation, especially if the editor names other extensions using the same account.

Open Accounts again. Check that the intended identity disappeared. If you had two accounts, another can remain available. Seeing an active Copilot icon alone does not establish that the old account is still signed in.

### Switch only the current project

Open the project window you want to change. Confirm the active VS Code profile. Then follow the documented preference path.

1. Open Accounts in the Activity Bar.
2. Select Manage Extension Account Preferences.
3. Choose GitHub Copilot in the extension list.
4. Select the account that has access for this work.
5. Reopen the preference in the same window and verify the selection.

If the desired account is missing, add it through the supported sign in flow. For accounts under different authentication providers, follow the provider setup instructions first. Microsoft says this preference switches accounts within a single provider.

### Sign back in deliberately

Use Sign In in the title bar, the Copilot status control or the Accounts option to sign in for GitHub Copilot. When GitHub opens in a browser, check the account avatar and username. An existing browser session can make it easy to approve the same identity you just removed.

Read the authorization screen and return to VS Code through the official prompt. Check the current workspace preference again. For a harmless functional check, open a blank file with no client material and request a simple example such as sorting three numbers.

An answer confirms the feature responds. It cannot tell you which organization will account for usage. Verify identity separately before sending any work content.

### Check a work and personal setup side by side

Consider two windows. The first contains an approved work folder and uses a profile called Office. The second contains an empty practice folder and uses your personal profile. Before changing a preference, note the Copilot account shown in each window.

Make the change in the Office window only. Close that window, reopen the same workspace with the same profile and inspect the selection again. Switch to the practice window and repeat the check. The two results tell you whether the preference stayed where you intended.

If you sometimes open the work folder directly and sometimes through a saved workspace file, test both ways. Record which profile and account each opens. A shortcut that launches an unexpected profile can undo the apparent benefit of keeping separate workspaces.

On a machine you are about to return, skip this arrangement. Choosing a different preferred account can leave the original session accessible from Accounts. Review the actual list of signed in identities and remove your own login through the normal sign out control.

## Common Problems

### The editor still shows an authentication error

[GitHub's troubleshooting instructions](https://docs.github.com/en/copilot/how-tos/troubleshoot-copilot/troubleshoot-common-issues) recommend signing out, pressing F1 and choosing **Developer: Reload Window**, then signing in again. Save your work before reloading. Use this sequence when the displayed state appears stuck after a normal account change.

If the same error returns, record the exact message and the account type. Repeated authorization attempts under the wrong provider are unlikely to help.

### The correct username appears but the seat is missing

Check the account's access on GitHub. If an organization provides Copilot, confirm the assignment with the administrator responsible for that seat. A repository invitation and access to an AI subscription answer different questions.

The [VS Code Copilot FAQ](https://code.visualstudio.com/docs/agents/agent-troubleshooting/faq) also points to the account associated with the subscription when troubleshooting access. Check this before assuming you need a second paid plan.

### One window works and another does not

Compare the open folder, workspace and profile in each window. Check the Copilot preference in both. A preference saved for one workspace can explain a difference that survives restarting the entire application.

## What Does Not Work

Changing your local Git username or email affects the author details of future commits. It cannot select the identity used by an extension. Leave your repository configuration alone while diagnosing Copilot.

Deleting a project, clearing every credential on the computer or reinstalling the editor can disrupt unrelated tools. Work through the account menu and a window reload first. A browser sign out alone also leaves the editor's existing account state uncertain.

If the real goal is to cancel a subscription, signing out and leaving the extension untouched will not change a renewal. Check billing directly and keep the confirmation.

## Safety and Limitations

On a shared device, review the browser session separately after signing out in the editor. Close project windows and follow the device owner's procedure for local files. A sign out does not remove source files, downloaded documents or material already saved in a workspace.

For managed accounts, keep company code inside approved tools and providers. Avoid authorizing a personal account just to get around a missing seat. When asking for help, share the editor version, provider and a redacted error message. Keep access tokens, authorization codes and private repository details out of screenshots. Verify that the account disappears before closing the editor.

## Key Takeaways

- Use the Accounts menu in the Activity Bar to sign out of the selected GitHub identity.
- A workspace preference can switch Copilot between accounts from the same provider.
- Check your browser identity during sign in and verify the account in the editor afterward.

## Related Reading

- [How to Use GitHub Copilot in VS Code on Your First Task](/articles/use-github-copilot-in-vs-code/)
- [How to Cancel a GitHub Copilot Subscription and Verify It](/articles/cancel-github-copilot-subscription/)

## FAQ

### Can I sign out of Copilot without uninstalling it?

Yes. Open Accounts in VS Code, select your GitHub username and choose Sign Out. The software remains installed so you can authenticate again later.

### Can I keep my personal and work accounts in VS Code?

Yes, for supported accounts you can set the preferred Copilot account for a workspace and profile. Check the authentication provider before trying to switch between GitHub.com and GHE.com.

### Will signing out cancel Copilot Pro?

No. Signing out changes authentication in the editor. Subscription changes belong in the billing controls for the account that pays for the plan.

### Why does Copilot still show Free after I switch?

Confirm which username has paid access and which one Copilot selected in this workspace. Check any organization assignment before starting a new subscription or trial.

### Will my local code disappear when I sign out?

Signing out of a GitHub account in VS Code does not delete your project files. Save open work first. Other extensions using that account may need a new sign in.

### Do I need to change my Git email?

No. Your Git author email controls the identity written in commits. Copilot checks an authenticated GitHub account. Changing commit metadata will not move a Copilot subscription.
