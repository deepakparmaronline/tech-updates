---
title: "Amazon Ergo: What Its Open-Weight AI Model Offers for Agents"
description: "Amazon introduced Ergo, an open-weight model for coding and agent workflows. Review its release details, benchmarks, Bedrock access and limits for teams."
category: "AI News"
author: "Tech Updates"
date: 2026-12-02
readingTime: "10 min read"
featuredImage: "/images/amazon-ergo-open-weight-ai-model-offers-for-agents.svg"
contentType: "news"
tags:
  - "Amazon Ergo"
  - "AWS"
  - "Open-weight models"
  - "AI agents"
  - "Amazon Bedrock"
keyTakeaways:
  - "Amazon announced Ergo on December 1, 2026 as an open-weight model for software engineering and agentic workflows."
  - "Amazon describes a 1.1 trillion parameter mixture-of-experts model with 55 billion active parameters per token and a one-million-token context window."
  - "AWS says Ergo runs at more than 400 output tokens per second on Bedrock with Trainium3; the figures and benchmark comparisons are company claims."
  - "Turbo mode is a limited preview on Trainium3SR, and its pricing was not announced in the source reviewed."
faqs:
  - question: "What is Amazon Ergo?"
    answer: "Ergo is Amazon's open-weight foundation model for software engineering and agentic AI workflows. Amazon says it is available through Amazon Bedrock."
  - question: "When did Amazon announce Ergo?"
    answer: "Amazon's official AWS What's New page is dated December 1, 2026. Reuters published its report at 5:48 PM UTC, and TechCrunch published at 9:45 AM Pacific time that day."
  - question: "How large is Amazon Ergo?"
    answer: "Amazon describes Ergo as a mixture-of-experts model with 1.1 trillion total parameters and 55 billion active parameters per token. The company lists a one-million-token context window."
  - question: "How fast is Amazon Ergo?"
    answer: "Amazon says it produces more than 400 output tokens per second on Bedrock with Trainium3. Its Turbo mode is reported at 2,200 output tokens per second on Trainium3SR in limited preview."
  - question: "Can companies run Ergo outside Amazon Bedrock?"
    answer: "Amazon describes the weights as open and says customers can choose where and how to deploy them. TechCrunch notes that the model is optimised for Amazon hardware, so teams should verify the supported runtime and deployment requirements."
  - question: "Is Amazon Ergo proven to be the best coding model?"
    answer: "No. Amazon publishes its own benchmark and cost claims, but those are not independent proof that Ergo is best for every coding or agent workload. Teams should test their own tasks and infrastructure."
---
Amazon introduced Ergo on December 1, 2026 as an open-weight foundation model for software engineering and agentic workflows. The official AWS announcement says it is available on Amazon Bedrock, where it runs on Trainium3, and that customers can fine-tune it with their own data through SageMaker AI. Reuters reported the announcement at 5:48 PM UTC, while TechCrunch published its coverage at 9:45 AM Pacific time. Both times fall inside this report's 24-hour window.

The headline numbers are large: Amazon describes a 1.1 trillion parameter mixture-of-experts model, 55 billion active parameters per token and a one-million-token context window. The company says it can generate more than 400 output tokens per second on Bedrock with Trainium3. These are company-reported specifications and performance claims, not independent results across every hardware setup.

## News Summary

Amazon has launched Ergo, its first internally developed open-weight model aimed at coding and professional agent workflows. The model is available on Amazon Bedrock, and Amazon says customers can customise it with their own data and choose how to deploy the weights. The announcement adds a new open-weight option to AWS's model portfolio and connects it closely to the company's Trainium hardware.

The public reporting inside the window includes TechCrunch at 9:45 AM Pacific on December 1 and Reuters at 5:48 PM UTC on December 1. Amazon's own AWS What's New page is dated December 1 and confirms Bedrock availability. The timing matters because the first reports appeared after the start of this run's recorded 24-hour window.

## What Happened

Amazon describes Ergo as a mixture-of-experts transformer. The model has 1.1 trillion total parameters, but Amazon says only 55 billion are active for each token. The company also lists a one-million-token context window and a maximum output length of 128,000 tokens. Those specifications suggest a model built for long documents and extended coding tasks, but actual performance still depends on the prompt, runtime, tools and workload.

The company says Ergo is designed to carry out multi-step tasks autonomously. Its examples include building a chess game, creating an interactive physics demonstration and sorting a support inbox. Those are Amazon demonstrations rather than independent evaluations. They show the type of work the company wants the model to handle, but they do not prove that every production task can run without human review.

The AWS announcement says customers can use Ergo through Amazon Bedrock and fine-tune it on their data through SageMaker AI. It also describes ready-to-use recipes and the option to use custom training approaches. The ability to access model weights gives teams more flexibility than a closed hosted model, although the practical deployment requirements still need to be checked.

## Why It Matters

The release gives enterprises another model option for software engineering and long-running agent tasks. Teams may want an open-weight model when they need more control over fine-tuning, deployment or the environment where prompts and internal code are processed. The model can also be evaluated alongside other systems instead of forcing a company to rely on a single provider.

The hardware connection is important. Amazon says Ergo runs at more than 400 output tokens per second on Bedrock with Trainium3. That performance claim depends on Amazon's infrastructure. TechCrunch notes that the model is optimised for Amazon's chips and AI systems, and that running it on other infrastructure may not be straightforward at first. Open weights provide flexibility, but they do not guarantee identical speed or ease of deployment everywhere.

The release also shows how cloud providers can use model and hardware design together. A model that is tuned for a cloud provider's accelerator can help that provider sell both inference and compute. For customers, the question is whether the speed, cost, security controls and deployment flexibility match their own requirements. A fast model on one cloud is not automatically the best choice for a team with different infrastructure.

## Key Details

Amazon lists standard Bedrock performance of more than 400 output tokens per second on Trainium3 and pricing of one dollar per million input tokens and three dollars per million output tokens. The company also describes a Turbo mode that can reach 2,200 output tokens per second on Trainium3SR. Turbo mode is a limited preview, and Amazon says its pricing will be announced later. These figures should be treated as the company's current claims, not as a guarantee for every customer or request.

Amazon also publishes internal benchmark comparisons. Its page says the base model has 19.6 times the compute efficiency of Kimi K2 Base on code and 5.9 times on documents. The company explains that it measured loss on two held-out datasets that are not publicly available. Because those datasets and scoring conditions are controlled by Amazon, the results should not be compared directly with a different lab's benchmark unless the methods and data are aligned.

The Reuters report describes the launch as part of Amazon's wider push into proprietary AI technology and custom silicon. It also reports the announcement of Trainium3SR, a chip designed for inference. The chip and model launches are related, but they are separate products. A company considering Ergo should evaluate the model, the serving infrastructure and the total cost as one deployment decision.

## Who Is Affected

Enterprise software teams are the most direct audience. They may use Ergo for code generation, debugging, test creation, documentation, modernisation and other multi-step tasks. The model could also interest analysts or operations teams that want agents to process documents and follow internal procedures. Each use case still needs access controls and review rules.

AI infrastructure teams should look at the model's runtime requirements, accelerator support and deployment options. If the organisation already uses AWS, Bedrock may provide a straightforward way to test the model. If the organisation operates its own hardware, it should confirm which runtimes and accelerator configurations are supported before planning a migration.

Security and compliance teams should examine how prompts, files and outputs are handled. Open weights can give an organisation more control over where a model runs, but the deployment environment still needs secure networking, logging, access controls, update management and monitoring. A model being open-weight does not automatically make the full system private or secure.

## What Happens Next

The first practical step for a team is to run a small evaluation with its own tasks. Use a fixed set of coding and agent tests, compare the results with the current model, and measure completion time, token use, review effort and error rate. Include tasks that require the model to stop and ask for help when it reaches an unsafe or uncertain step.

Teams should also confirm the licensing and distribution terms for the weights, supported runtimes, hardware requirements and any restrictions on fine-tuning or redistribution. TechCrunch reports that the model can be downloaded and run on enterprise infrastructure or served with tools such as SGLang and vLLM, but it also notes that the model is optimised for Amazon hardware. Verify the exact instructions and dependencies before assuming that a non-AWS deployment will match Bedrock performance.

AWS's Turbo mode remains a limited preview in the announcement. Its pricing is not yet listed in the source reviewed. Organisations should not build a production cost model around the preview figure until availability, pricing and service limits are confirmed.

## What We Know and Do Not Know

We know that Amazon announced Ergo on December 1, 2026, describes it as an open-weight model for coding and agentic workflows, and lists it as available through Amazon Bedrock. We also know the company's published model specifications and performance claims. Reuters and TechCrunch independently reported the launch and described the model's connection to Amazon's custom hardware.

We do not have independent confirmation of the benchmark results, real-world cost per task across different workloads or performance on every non-AWS runtime. The announcement does not prove that Ergo will outperform every closed or open model in all coding tasks. It also does not establish that a team can deploy the weights on any accelerator without changes.

The distinction is important for enterprise planning. An announcement is a reason to test a model, not a reason to replace an existing system immediately. Teams should wait for their own evaluation, check the licence and deployment requirements, and confirm that security and data-handling policies are satisfied.

## Key Takeaways

- Amazon announced Ergo on December 1, 2026 for coding and agent workflows.
- The model is open-weight and available through Amazon Bedrock.
- Amazon reports 1.1 trillion total parameters and 55 billion active parameters per token.
- Speed, cost and benchmark figures are company claims and depend on the runtime.
- Turbo mode is a limited preview with pricing still to be announced.

## Related Reading

Follow the [AI News archive](/ai-news/) for more model and infrastructure releases. For a practical view of AI coding workflows, read our guide to [using Claude Code in VS Code](/articles/how-to-use-claude-code-in-vs-code/). Primary sources include [Amazon's Ergo announcement](https://www.aboutamazon.com/amazon-ergo) and [AWS's Bedrock availability notice](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/). Independent reporting is available from [Reuters](https://www.reuters.com/business/retail-consumer/amazon-unveils-new-open-weight-ai-model-faster-chip-annual-conference-2026-12-01/) and [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/).

## FAQ

### What is Amazon Ergo?

Ergo is Amazon's open-weight foundation model for software engineering and agentic AI workflows. Amazon says it is available through Amazon Bedrock.

### When did Amazon announce Ergo?

Amazon's official AWS What's New page is dated December 1, 2026. Reuters published its report at 5:48 PM UTC, and TechCrunch published at 9:45 AM Pacific time that day.

### How large is Amazon Ergo?

Amazon describes Ergo as a mixture-of-experts model with 1.1 trillion total parameters and 55 billion active parameters per token. The company lists a one-million-token context window.

### How fast is Amazon Ergo?

Amazon says it produces more than 400 output tokens per second on Bedrock with Trainium3. Its Turbo mode is reported at 2,200 output tokens per second on Trainium3SR in limited preview.

### Can companies run Ergo outside Amazon Bedrock?

Amazon describes the weights as open and says customers can choose where and how to deploy them. TechCrunch notes that the model is optimised for Amazon hardware, so teams should verify the supported runtime and deployment requirements.

### Is Amazon Ergo proven to be the best coding model?

No. Amazon publishes its own benchmark and cost claims, but those are not independent proof that Ergo is best for every coding or agent workload. Teams should test their own tasks and infrastructure.

**Sources:** [Amazon: Introducing Ergo](https://www.aboutamazon.com/amazon-ergo), [AWS: Ergo on Amazon Bedrock](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/), [Reuters: Amazon unveils open-weight AI model](https://www.reuters.com/business/retail-consumer/amazon-unveils-new-open-weight-ai-model-faster-chip-annual-conference-2026-12-01/) and [TechCrunch: Amazon releases Ergo](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/).