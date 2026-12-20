---
title: "Ollama 0.40.25 Adds Mistral 5 Import Support for MLX"
description: "Ollama adds an MLX import path for Mistral 5 Nano and Flash, updates how it reads message text and changes the sign in experience on headless Linux."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-20"
readingTime: "9 min read"
featuredImage: "/images/ollama-mlx-mistral-5-release.webp"
featuredImageAlt: "Ollama 0.40.25. Mistral 5 on MLX. A compact silver desktop computer with a power cable."
tags: ["Ollama","Mistral 5","MLX","Local AI"]
keyTakeaways: ["Ollama's December 19 release adds an MLX import path for two Mistral 5 variants.","The maintainers describe support for importing native checkpoint files and quantizing additional weights.","Linux sessions without a graphical display now get a sign in link in the terminal."]
faqs: [{"question":"What version of Ollama adds the new MLX support?","answer":"Ollama lists the Mistral 5 import change in version 0.40.25, published on December 19, 2026. The release notes call the model family NemoChonk in the MLX runner entry."},{"question":"Which Mistral models are named in the change?","answer":"The implementation notes identify Nano 95B-A7B and Flash 422B-A24B. Check the exact checkpoint and weight format before planning an import because the two names represent different model sizes."},{"question":"Does the update mean Mistral 5 fits on my laptop?","answer":"No general memory guarantee follows from the release. Check the stored weights, working memory, intended conversation length and peak usage during the first processing pass on the target machine."},{"question":"What does quantized import change?","answer":"It gives the importer a way to represent additional model weights at lower precision. That can affect memory needs, and teams should compare output quality and resource use with a known reference."},{"question":"Why does Ollama print a login URL on my Linux server?","answer":"The updated command checks for a graphical display. On Linux with both supported display variables empty, it prints instructions and the URL instead of trying to launch a browser."},{"question":"Is this a new model launch from Mistral?","answer":"This event is an Ollama software release. It changes how Ollama can load and run an existing model family. Model distribution, licensing and hardware requirements are separate questions."}]
---

Ollama published version 0.40.25 on December 19, 2026, adding an import path for Mistral 5 Nano and Flash in its MLX runner. Developers working with local model files gain another option for loading the weights, while Linux users get a change to sign in on machines without a graphical desktop.

## News Summary

The [Ollama release record](https://github.com/ollama/ollama/releases/tag/v0.40.25) lists support for a model family called NemoChonk, identified there as Mistral 5. The change includes a way to import more of the model in a lower precision format. It also brings support for the way these models turn text into tokens and organize a conversation.

A practical question follows for anyone with a local AI workstation. Can the software now read the files you have, and will the resulting model fit in the available memory? The release addresses the first question for specific formats. The second still requires a check on the target computer.

Another part of the update addresses a familiar inconvenience on remote machines. The sign in command now avoids opening a text browser in a Linux session when it finds no graphical display.

## What Happened

GitHub records the stable release at 09:09:59 UTC on December 19. The [model implementation notes](https://github.com/ollama/ollama/pull/20649) identify two variants, Nano 95B-A7B and Flash 422B-A24B. The developer describes support for reading the native Mistral checkpoint layout, including its parameters file, tokenizer information and consolidated weight files.

A checkpoint is the collection of saved values a runtime needs to load a trained model. Those values can be spread across several files. A runtime also needs to know how the model is arranged and what the individual pieces mean. Reading the file container alone gets it only part of the way there.

The update adds handling for the tokenizer and the software that formats a conversation for the model. It also includes a parser for the resulting output. For developers building an assistant, those details determine whether a familiar looking chat request reaches the model in the form it expects.

Ollama's release also names Muse Glimmer 1.5 and an update to its underlying llama.cpp version. The Mistral change carries a separate set of implementation notes with enough detail to identify what teams can evaluate immediately.

## Why It Matters

Local model deployment often starts with a calculation based on download size. A team sees how much space remains on a workstation and decides that a set of files should fit. Then the first long request uses more memory than expected.

Several things contribute to the gap. The program needs space to load and process the weights. It also maintains working information while reading the prompt and generating the answer. A larger document can change peak memory even when the weight files stay exactly the same.

The new import option gives developers more control over one part of that calculation. For example, a team might already have a checkpoint where some large sections use compact values while other layers still use a wider representation. The new code provides a route for converting additional sections.

That makes a comparison possible. A team can keep a short reference document, a longer representative document and a set of expected answers. It can then compare the imported versions on the same machine. The useful result is whether the version with a smaller memory footprint completes the actual job accurately and consistently.

For a document assistant, an especially revealing case is a long report with a corrected figure near the end. Ask for the updated figure and the section that superseded the earlier one. A model that opens successfully but repeatedly gives the older answer still leaves the team with a quality problem.

## Key Details

### What the importer recognizes

The implementation describes a layout containing `params.json`, `tekken.json` and weight files matching `consolidated-*.safetensors`. Each part has a different role. The parameters describe the model, the tokenizer handles text and the weight files contain the numerical values used during inference.

The change also describes an MXFP8 option for certain remaining projections and the output head. In plain terms, the importer can use a more compact numerical representation for parts of the model that remained at a higher precision. The exact effect depends on the checkpoint.

| Part of the update | What a developer can check |
| --- | --- |
| Native file import | Whether the complete checkpoint loads without a separate conversion step |
| Lower precision weights | Peak memory and answer quality on the same input |
| Message formatting | Whether examples of special notation remain ordinary text |
| Tool calls | Whether the application receives the expected structured arguments |
| Linux sign in | Whether the terminal shows instructions on a server without a display |

### A change for text that resembles formatting

A [separate change to the Mistral renderer](https://github.com/ollama/ollama/pull/20661) distinguishes ordinary message content from markup that the software uses to organize a conversation. The author explains that literal text matching special notation now goes through the text path in the affected renderer.

This matters for people working with technical documentation. A programming assistant might need to explain a page containing examples of model formatting. The notation in the example belongs to the document the user supplied. Preserving it as text helps keep the example intact.

The change is scoped to the renderer described in the implementation. Readers using a different model should check that model's own behavior before expecting a difference.

### A smaller change for remote Linux users

The [Linux sign in change](https://github.com/ollama/ollama/pull/20662) addresses a command that could previously open a terminal browser and leave the user navigating cookie prompts. When both DISPLAY and WAYLAND_DISPLAY are empty on Linux, the command prints the address and instructions.

The developer says graphical Linux sessions and other platforms retain the existing browser behavior. A remote connection by itself is therefore an incomplete explanation for which behavior a user sees. The presence of a graphical display matters.

## Who Is Affected

The clearest audience is developers who have access to the supported Mistral checkpoints and use Ollama's MLX runner. Teams managing local development environments can also use the release to revisit whether their existing conversion steps are necessary.

People responsible for Linux machines may notice the sign in improvement even if they never run Mistral. Keep the login link private and follow the instructions on the device you control.

Anyone using a hosted assistant through a website should check which service actually runs the model. Updating a copy of Ollama on a laptop affects that installation. It offers no evidence that an unrelated online service has changed its backend.

## What Happens Next

Start by identifying the machine that serves requests. The [Ollama command reference](https://docs.ollama.com/cli) documents `ollama ls` for the local model inventory and `ollama ps` for loaded models. An item in the inventory and a model currently occupying memory answer different questions.

Record the exact model variant and settings. Compare a short cold start with a second request after loading. Then increase the document length to something typical of the intended application. Record time to the first useful response, peak memory and whether the answer passes the same checks.

For applications that use tools, include an example with a harmless lookup and known arguments. A valid paragraph of text tells you little about whether a downstream program can read the structured result.

## What We Know and Do Not Know

The contributor reports a short Nano comparison matching a PyTorch reference on 17 of 17 greedy tokens. Another comparison at roughly 3,700 tokens of context matched 29 of 30. The notes also report tool call checks. These are narrow results reported by the project.

They leave open the performance of Flash on a particular machine, the longest practical input for a given memory budget and the effect of different weight formats on a specialist task. A handful of matching tokens cannot establish accuracy across an entire workload.

The December 19 release gives teams a concrete version to evaluate. A purchasing decision still needs measurements on representative documents, the intended hardware and the exact version of the model a team plans to run.

## Key Takeaways

- Ollama's December 19 release adds an MLX import path for two Mistral 5 variants.
- The maintainers describe support for importing native checkpoint files and quantizing additional weights.
- Linux sessions without a graphical display now get a sign in link in the terminal.

## Related Reading

- [What Is an Agent in AI? How It Chooses the Next Step](/articles/what-is-an-ai-agent/)
- [Best Google Colab Alternatives for Python and AI Work](/google-colab-alternatives/)

## FAQ

### What version of Ollama adds the new MLX support?

Ollama lists the Mistral 5 import change in version 0.40.25, published on December 19, 2026. The release notes call the model family NemoChonk in the MLX runner entry.

### Which Mistral models are named in the change?

The implementation notes identify Nano 95B-A7B and Flash 422B-A24B. Check the exact checkpoint and weight format before planning an import because the two names represent different model sizes.

### Does the update mean Mistral 5 fits on my laptop?

No general memory guarantee follows from the release. Check the stored weights, working memory, intended conversation length and peak usage during the first processing pass on the target machine.

### What does quantized import change?

It gives the importer a way to represent additional model weights at lower precision. That can affect memory needs, and teams should compare output quality and resource use with a known reference.

### Why does Ollama print a login URL on my Linux server?

The updated command checks for a graphical display. On Linux with both supported display variables empty, it prints instructions and the URL instead of trying to launch a browser.

### Is this a new model launch from Mistral?

This event is an Ollama software release. It changes how Ollama can load and run an existing model family. Model distribution, licensing and hardware requirements are separate questions.
