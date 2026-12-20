---
title: "How to Use GitHub Copilot in VS Code on Your First Task"
description: "Sign in to GitHub Copilot in VS Code, try an inline suggestion, request a focused change and check the result with a small Python exercise and nine tests."
category: "GitHub Copilot"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/use-github-copilot-in-vs-code.webp"
featuredImageAlt: "GitHub Copilot. Your first VS Code edit. A close view of the Tab key on a laptop keyboard."
tags: ["GitHub Copilot","VS Code","Python","Code review"]
keyTakeaways: ["Sign in with the GitHub account that has the access you intend to use.","Use inline suggestions for completions and inline chat for a specific change.","Write expected results before accepting code so that a plausible answer is easy to check."]
faqs: [{"question":"Can I start using GitHub Copilot without paying?","answer":"The VS Code setup guide describes a Copilot Free plan with monthly allowances. Check the account and usage dashboard for the limits that apply to you, especially on a work device."},{"question":"Where do I sign in inside VS Code?","answer":"Open Accounts in the Activity Bar and choose the option to sign in for GitHub Copilot. You can also start from the Copilot icon on the status bar and follow the authorization prompts."},{"question":"How do I reject a suggestion?","answer":"When dimmed text appears at the cursor, press Escape to dismiss it. You can keep typing your own version or add a clearer comment to guide a different completion."},{"question":"What shortcut opens inline chat?","answer":"In the editor use Ctrl+I on Windows or Linux and Command+I on macOS with the default bindings. You can also choose Open Inline Chat from the title bar Chat menu."},{"question":"Does this exercise need an API key?","answer":"No. The example uses a local Python function with no network requests. You sign in to Copilot through VS Code separately. There is no reason to place a secret in the Python file."},{"question":"Can I use Copilot with an existing project?","answer":"Yes, subject to the permissions and policies that apply to your project. Start with a small selection, inspect the changes and run the existing tests before including a suggestion in your work."}]
---

## Short Answer

To use GitHub Copilot in VS Code, sign in with your GitHub account, open a code file and start typing a function or a clear comment. Review the dimmed suggestion. Press Tab to accept it or Escape to dismiss it. For a specific change, select the code and open inline chat.

A good first task takes only a few lines and has an answer you can check by hand. Here you will calculate how many boxes a shop needs to ship an order, including the awkward case of a partly filled box.

## What the Question Really Means

Learning Copilot involves two decisions. The first is how to ask for help without leaving the editor. The second is how to decide whether the result belongs in your program.

Suppose each box holds six notebooks. A customer orders seven. You need two boxes, even though dividing seven by six gives a number only slightly above one. A suggestion that discards the remainder will leave one notebook on the packing table.

A second mistake is less obvious. A function that always adds a spare box looks correct for seven notebooks but gives the wrong answer for twelve. Both errors can fit into a single clean line of Python.

This example gives you a reason to practice each part of the editor. Let a completion suggest an implementation. Ask chat to explain the arithmetic. Then request a narrow change to handle invalid input. You will have a way to tell whether each step helped.

## How It Works

### Inline suggestions complete the code at the cursor

The [VS Code inline suggestions guide](https://code.visualstudio.com/docs/editing/ai-powered-suggestions) describes the faint text you see while typing. The suggestion might finish a single expression or add several lines. Read to the end before accepting. A block can include an extra import or a different assumption about your input.

### Inline chat takes a direct request

Use [editor inline chat](https://code.visualstudio.com/docs/chat/inline-chat) when you can point to a specific function and describe a change. It focuses on the active editor, although VS Code says it can use information from other workspace files. This is one reason to practice in an empty folder.

### The Chat view can handle a larger task

A project with tests in a second file may call for a broader conversation. The [VS Code agent quickstart](https://code.visualstudio.com/docs/agents/quickstart?agent-surface=chat-view) describes a workflow for working through a task with an agent. Start with one file until you know how to review a change and recognize a request for permission.

| What you want | Start with | Check before moving on |
| --- | --- | --- |
| Finish a function | Inline suggestion | Does it handle an exact multiple? |
| Change one input check | Inline chat | Did the calculation stay intact? |
| Understand a result | A question in chat | Can you reproduce the arithmetic? |
| Update several related files | A scoped task in Chat | Which files and commands are involved? |

## Practical Steps

### 1. Connect the right account

Open an updated copy of VS Code. Select Accounts in the Activity Bar and choose **Sign in to use GitHub Copilot**. Follow the browser prompts and return to the editor. [Microsoft's setup guide](https://code.visualstudio.com/docs/setup/copilot) also lists entry points in the title bar and status bar.

If your employer assigned a seat, check the GitHub username shown during authorization. A personal account can appear automatically if it was already open in your browser. For this exercise, use a folder with no private work files.

### 2. Write the rule in a new file

Create a file named packing.py in that folder. You will need a Python 3 interpreter to run it locally. Type the following comment and function signature, then press Enter.

~~~python
# Both arguments are integers. Return the fewest whole boxes needed.
# Zero items need zero boxes. Reject negative items or capacity below one.
def boxes(items, capacity):
~~~

Pause after the indentation. If you see a completion, read it against the comments. Ask yourself which line checks the capacity and whether the result can contain a fraction. Accept a promising suggestion or dismiss it and request an implementation in chat.

### 3. Compare with a reference solution

Here is one possible implementation. Use it as a reference if your suggestion looks different. Keep just one definition of the function in the file.

~~~python
def boxes(items, capacity):
    if items < 0 or capacity <= 0:
        raise ValueError('Check items and capacity')
    return (items + capacity - 1) // capacity
~~~

Python's double slash performs floor division. For seven items and a capacity of six, the numerator becomes twelve. Dividing by six gives two. For twelve items, the numerator becomes seventeen. Floor division still gives two. Adding five before division accounts for a partial box without adding a box to a full order.

### 4. Ask for a targeted explanation

Select the return line. Press Ctrl+I on Windows or Linux, or Command+I on a Mac. Try this request.

> Explain the calculation for zero, six and seven items with capacity six. Keep the function unchanged. State which assumptions make the formula valid.

Compare the explanation with your own numbers. If the model proposes an edit when you only wanted an explanation, review the proposed change and discard it. For a separate exercise, ask it to make the error message more precise while keeping the function signature and arithmetic unchanged.

### 5. Run the checks

Add these lines below the function and save the file.

~~~python
for n, expected in [(0,0),(1,1),(6,1),(7,2),(12,2),(13,3)]:
    assert boxes(n,6) == expected

for pair in [(-1,6),(1,0),(1,-1)]:
    try:
        boxes(*pair)
    except ValueError:
        continue
    raise AssertionError(pair)
print("9 cases passed")
~~~

Run the file from its directory using your Python 3 command, for example `python3 packing.py`. The reference function passed these nine local checks. The results apply to the code shown here. Copilot can produce a different implementation in your session.

If an assertion fails, give chat the smallest failing example and the rule. “For twelve items in boxes of six I expected two and received three. Find the cause without changing the expected result.” Review the revision and run all nine checks again.

## Common Problems

### No suggestion appears

Check the Copilot status icon, account and usage dashboard. Confirm that suggestions are enabled for the current language and the file has a Python extension. A plain text buffer may give the editor less information about what you intend to write.

### Tab does something else

Look for the faint completion first. If there is no visible suggestion, Tab may indent normally. If a suggestion is visible and the key still behaves unexpectedly, inspect keyboard shortcuts and any conflicting editor extensions.

### The assistant changes the test instead of the function

Keep a copy of the original expected results. Ask for changes only inside the function. Compare the file before and after the request, especially when the assistant can edit the whole workspace.

## What Does Not Work

Accepting every suggestion and relying on a later explanation can reinforce an incorrect assumption. Write the expected result before asking for code. For an unfamiliar problem, get one example from the person who owns the requirement.

Passing these checks also leaves some questions open. The function assumes integers. A store that sells material by weight would need a different input contract and new examples.

## Safety and Limitations

Keep secrets, private records and unrestricted production access out of practice projects. Inspect any command before authorizing it. This exercise requires no package downloads or connection to a real order system once Python is available.

For an existing project, start from a known file state and review the diff. Check for unrelated changes such as a dependency added to solve a problem that standard Python already handles. Run the project's normal checks and ask a teammate to review changes that affect stored data or billing. Copilot can reduce typing time while leaving those decisions in your hands.

## Key Takeaways

- Sign in with the GitHub account that has the access you intend to use.
- Use inline suggestions for completions and inline chat for a specific change.
- Write expected results before accepting code so that a plausible answer is easy to check.

## Related Reading

- [What Is GitHub Copilot? A First Guide With a Code Example](/articles/what-is-github-copilot/)
- [Is GitHub Copilot the Same as Microsoft Copilot? A Guide](/articles/github-copilot-vs-microsoft-copilot/)

## FAQ

### Can I start using GitHub Copilot without paying?

The VS Code setup guide describes a Copilot Free plan with monthly allowances. Check the account and usage dashboard for the limits that apply to you, especially on a work device.

### Where do I sign in inside VS Code?

Open Accounts in the Activity Bar and choose the option to sign in for GitHub Copilot. You can also start from the Copilot icon on the status bar and follow the authorization prompts.

### How do I reject a suggestion?

When dimmed text appears at the cursor, press Escape to dismiss it. You can keep typing your own version or add a clearer comment to guide a different completion.

### What shortcut opens inline chat?

In the editor use Ctrl+I on Windows or Linux and Command+I on macOS with the default bindings. You can also choose Open Inline Chat from the title bar Chat menu.

### Does this exercise need an API key?

No. The example uses a local Python function with no network requests. You sign in to Copilot through VS Code separately. There is no reason to place a secret in the Python file.

### Can I use Copilot with an existing project?

Yes, subject to the permissions and policies that apply to your project. Start with a small selection, inspect the changes and run the existing tests before including a suggestion in your work.
