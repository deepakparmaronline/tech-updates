---
title: "llama.cpp Adds Quark Support in Prerelease Build b13559"
description: "The new llama.cpp build supports Quark models. See what changed in the converter, how the reference tests worked and why long prompts still need caution."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-21"
readingTime: "9 min read"
featuredImage: "/images/llama-cpp-quark-model-support.webp"
featuredImageAlt: "Quark in llama.cpp. Local model support. A small green memory module on a dark electronics mat."
tags: ["llama.cpp","Quark","Local AI"]
keyTakeaways: ["Build b13559 adds support for the Quark architecture and changes the conversion tools.","The contributor reported close agreement with a reference implementation under specific test conditions.","Quark's developers describe their checkpoints as research material and warn about errors."]
faqs: [{"question":"Which llama.cpp build added Quark support?","answer":"The project published b13559 on December 20 at 22:18 UTC with the Quark implementation. GitHub marked the build as a prerelease."},{"question":"Did llama.cpp create a new AI model?","answer":"The project added software support for an existing model family from Empero AI. The model weights and the software used to run them are separate downloads."},{"question":"Can I use a 32K Quark checkpoint for a million tokens?","answer":"The implementation distinguishes the 32K checkpoints from variants designed for a much longer context. Choose the correct checkpoint and check the resources required before testing long inputs."},{"question":"Were the reported tests run on a CPU?","answer":"Yes. The contributor reported comparisons on CPU and CUDA using full precision model files. The figures describe particular tests and do not establish performance on every machine."},{"question":"Does close agreement with PyTorch prove Quark answers correctly?","answer":"It shows how closely one implementation reproduced the reference calculation. Both implementations can still produce the same incorrect answer to a factual question."},{"question":"Should I replace my current production model with Quark?","answer":"The model publisher describes Quark as a research artifact and says it has not been evaluated for production. Treat the new support as an opportunity to experiment in isolation."}]
---

The llama.cpp project published prerelease build b13559 on December 20, 2026, at 22:18 UTC, adding support for Empero AI's Quark models. Developers studying small language models can now examine how Quark runs in a local inference engine that uses the GGUF model format.

## News Summary

The [official build record](https://github.com/ggml-org/llama.cpp/releases/tag/b13559) lists a new implementation for `QuarkForCausalLM`, the architecture name associated with the models. The project also changed its converter, which prepares model weights and settings for use by the engine.

The release appeared at 3:48 a.m. in India on December 21. GitHub marked it as a prerelease. That label matters if you use a desktop application that packages its own version of llama.cpp. The new code may be available upstream before the application you use includes it.

The immediate benefit is a new way to investigate a small model with an unusual mix of short and long range processing. The evidence so far concerns how the implementation behaves on selected inputs. Anyone deciding whether to use it for a real job still has to evaluate the answers.

## What Happened

### A model needs more than a compatible file extension

The [implementation review](https://github.com/ggml-org/llama.cpp/pull/34041) records the addition of a model family that handles recent text differently from material further back in a document. A developer contributed code to reproduce that behavior in llama.cpp and reported comparisons with a PyTorch reference.

A model file contains many learned numbers. The software reading it needs to know how to combine those numbers and what information to retain as it processes a sequence. Two models can use the same file format while requiring different calculations.

That is why the change extends beyond recognizing a name. It covers the layers that process text, the way the engine remembers earlier input and the conversion of information about positions in a sequence.

The contributor also added checks for incompatible settings. One example concerns a model that shares weights between the part that reads tokens and the part that predicts them. The Quark converter expects that sharing. The release describes an error when the incoming configuration says otherwise.

That error can be useful. It gives the person converting a file a concrete reason to check the source instead of spending hours investigating strange answers from an incorrectly prepared model.

## Why It Matters

A small research model can help developers examine a question that is expensive to study with a much larger system. How much does the answer change when you move a fact from the end of a document to the beginning? How much memory does the engine need as the prompt grows?

Quark is interesting here because the publisher provides different checkpoints. The [32K Base model card](https://huggingface.co/empero-ai/Quark-150M-32K-Base) identifies one starting point. The [1M RL model card](https://huggingface.co/empero-ai/Quark-150M-1M-RL) describes a variant with a much larger context and additional training.

The context label refers to the amount of text the model is designed to handle in tokens. A token can represent part of a word, a whole word or punctuation. The label alone says little about whether a model can reliably find one changed number halfway through a document.

For a practical example, imagine a long equipment manual with a parts list near the front. A later revision replaces a single component. A useful answer must identify the replacement and explain why the earlier entry is obsolete. Simply accepting the entire manual is the first part of that problem.

A common runtime gives researchers another setting in which to investigate these distinctions. It also introduces a useful question when two programs disagree. Are the model weights different, did the tools prepare the input differently, or did one implementation change the calculation?

## Key Details

### Twelve local layers and four global layers

The contributor describes sixteen processing layers. Twelve combine attention over a recent window of 256 tokens with a short convolution, a calculation that mixes nearby information. Four use a form of attention that can look across the sequence.

The implementation retains different kinds of information for those layers. The local layers keep a limited attention history and extra state for the convolution. The global layers retain a broader record. This helps explain why a small model file can still require considerable working memory as an input grows.

The long context variants also use a technique called YaRN to handle token positions in the global layers. The conversion tool records the frequencies needed for that calculation. The contributor says the 32K versions do not require that same data.

### What the comparison measured

The contributor published results for full precision GGUF files on CPU and CUDA. One measure asks how often the implementation and the reference picked the same highest scoring token at the positions checked.

| Test reported in the contribution | Result described by the contributor |
| --- | --- |
| 40 tokens | The top choice matched across all four listed combinations |
| 600 tokens | The top choice still matched beyond the local window |
| 5,000 tokens | Three combinations recorded 100% agreement and the 1M RL CPU run recorded 99.98% |
| Tokenizer comparison | The two tokenizers matched on eleven sample texts |

The 600 token result is worth a closer look. A very short prompt could end before the local window fills. A longer input gives the implementation a chance to reveal mistakes that only occur as earlier material moves out of that window.

The figures come from the contributor's report. They are not independent measurements by Tech Updates. They also describe agreement with another implementation, so the percentages should never be read as scores for factual accuracy.

### One limit for people with several graphics cards

The build notes keep tensor splitting disabled for Quark. The contributor explains that values from the first layer feed into later layers across multiple attention heads. Anyone planning to distribute one model across devices should check the supported execution options for this architecture before preparing a large run.

## Who Is Affected

The most direct audience is developers who convert models, maintain local inference tools or compare model implementations. They can check the new architecture support against a known source instead of assuming a failed conversion means the file is damaged.

People who use a graphical application should check which engine build it includes. A newly downloaded model can be perfectly valid while an older bundled runtime has no instructions for its architecture. The [llama.cpp project repository](https://github.com/ggml-org/llama.cpp) is a useful reference for the tools and formats involved.

For students, the public test table offers a compact lesson in evaluating a software port. A test for text splitting, a test for numerical agreement and a test for the usefulness of an answer each examine a different part of the system.

## What Happens Next

### A practical first comparison

Start with a short fictional document and a question with one known answer. Record the exact checkpoint, engine build, weight format, hardware and context setting. Save the original prompt, including the instructions around it.

1. Confirm that the model opens and that the application identifies the expected architecture.
2. Compare a short continuation with a trusted reference using the same input and generation settings.
3. Move a unique reference number earlier in the document and repeat the question.
4. Increase the prompt length in stages while recording memory use and the time before the first output.
5. Repeat the comparison after changing precision, leaving the other settings alone.

For the equipment example, use an invented part number and a dated correction. Ask which number applies today and which sentence supports that answer. Include a second document with no correction. A model that always chooses the last number may pass the first test and fail the second.

Keep a copy of any failing example small enough for someone else to reproduce. A clear mismatch on a few hundred public tokens is easier to investigate than a report that an entire private archive produced a disappointing answer.

## What We Know and Do Not Know

The release record establishes that the Quark implementation reached b13559. The contribution documents its design and selected reference tests. Empero AI's own model cards provide context about the purpose of the checkpoints.

The published comparisons do not tell us how a particular laptop will handle a million token request, whether a compressed version will preserve a specific answer or when a third party application will include this build.

Empero AI explicitly describes the long context checkpoint as research material and warns that it can make factual and reasoning errors. For now, the most concrete result of the release is that researchers have another way to run the model and investigate those questions.

## Key Takeaways

- Build b13559 adds support for the Quark architecture and changes the conversion tools.
- The contributor reported close agreement with a reference implementation under specific test conditions.
- Quark's developers describe their checkpoints as research material and warn about errors.

## Related Reading

- [Ollama 0.40.25 Adds Mistral 5 Import Support for MLX](/articles/ollama-mlx-mistral-5-release/)
- [What Is an Agent in AI? How It Chooses the Next Step](/articles/what-is-an-ai-agent/)

## FAQ

### Which llama.cpp build added Quark support?

The project published b13559 on December 20 at 22:18 UTC with the Quark implementation. GitHub marked the build as a prerelease.

### Did llama.cpp create a new AI model?

The project added software support for an existing model family from Empero AI. The model weights and the software used to run them are separate downloads.

### Can I use a 32K Quark checkpoint for a million tokens?

The implementation distinguishes the 32K checkpoints from variants designed for a much longer context. Choose the correct checkpoint and check the resources required before testing long inputs.

### Were the reported tests run on a CPU?

Yes. The contributor reported comparisons on CPU and CUDA using full precision model files. The figures describe particular tests and do not establish performance on every machine.

### Does close agreement with PyTorch prove Quark answers correctly?

It shows how closely one implementation reproduced the reference calculation. Both implementations can still produce the same incorrect answer to a factual question.

### Should I replace my current production model with Quark?

The model publisher describes Quark as a research artifact and says it has not been evaluated for production. Treat the new support as an opportunity to experiment in isolation.
