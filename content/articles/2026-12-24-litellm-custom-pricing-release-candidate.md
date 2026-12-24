---
title: "LiteLLM Release Candidate Changes How Custom Costs Work"
description: "LiteLLM 1.116.0 RC1 changes which cost wins when a provider sends a total and how missing token rates are priced. See which deployments need a closer look."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-24"
readingTime: "9 min read"
featuredImage: "/images/litellm-custom-pricing-release-candidate.webp"
featuredImageAlt: "LiteLLM Pricing. Changes to cost tracking. A desktop adding machine with a white paper roll."
tags: ["LiteLLM","AI infrastructure","Token pricing","AI gateways"]
keyTakeaways: ["A provider's reported total can take priority over a custom deployment price.","A missing token rate can now inherit a value from the model cost map.","Check the provider total and partial price rules separately before comparing a team's spending."]
faqs: [{"question":"Which LiteLLM build introduces the changes?","answer":"The project lists both pricing changes in v1.116.0-rc.1, published on December 23. It is a release candidate. Check the exact version running in your environment."},{"question":"Will every deployment show higher costs?","answer":"No. A provider's returned amount can be above or below an internal calculation. The effect depends on the response and the prices you configured."},{"question":"Does an explicit zero still mean free?","answer":"For a token rate used in the custom calculation, the new fallback preserves an explicit zero. A provider total selected instead of that calculation is a separate case."},{"question":"What if the model has no cost map entry?","answer":"The implementation says an omitted token rate still contributes zero when the model has no cost map row. Check whether the model identifier resolves before treating that result as intentional."},{"question":"Does this change the price on my provider contract?","answer":"The release concerns how LiteLLM records cost. It does not announce a change to your provider agreement. Compare the gateway record and supplier invoice separately."},{"question":"Where should I check the compatibility option?","answer":"Consult the official release notes and the source tagged for your installed version. An earlier pull request description uses a shorter name than the one in this release."}]
---

LiteLLM published a release candidate on December 23 that changes how its AI gateway records spending for deployments with custom prices. Teams may see different totals for the same volume of tokens, especially when a provider supplies its own cost or a configuration lists only some rates.

## News Summary

The [LiteLLM 1.116.0 RC1 notes](https://docs.litellm.ai/release_notes/v1.116.0rc1/v1-116-0-rc-1) flag two changes for administrators. When a provider returns a total, the gateway now prefers that figure over a price set on the deployment by default. When LiteLLM calculates a partial custom price, it can fill missing token rates from the model's cost map.

The [GitHub release](https://github.com/BerriAI/litellm/releases/tag/v1.116.0-rc.1) appeared at 05:52 UTC on December 23, or 11:22 a.m. in India. The changes are part of a candidate build. They matter immediately to teams evaluating that build and to anyone planning a move from an earlier version.

A team comparing its spending before and after an upgrade should first check which calculation produced each number. The amount can move even when the prompts, model and token counts stay the same.

## What Happened

### A provider total can take priority

LiteLLM sits between applications and model providers. In a company with several teams, a gateway can record which application made a request and how much that request cost. Administrators sometimes enter a custom price for an individual deployment.

There can be two answers to the cost question. The gateway can calculate a figure using the deployment's rates. A provider can also return a total for the request. The two amounts can differ when a team uses an internal price to allocate costs.

The [engineering discussion of provider totals](https://github.com/BerriAI/litellm/pull/59332) names OpenRouter, xAI and another LiteLLM proxy as examples of sources that can return a cost. The change gives a returned total priority over the deployment's custom calculation in the ordinary case described by the release.

### Missing prices acquire a different meaning

The second change addresses a deployment where someone supplied a rate for one part of the request but left another blank. A model might have a negotiated output price while the administrator expects the ordinary input price to apply.

The [partial pricing change](https://github.com/BerriAI/litellm/pull/59503) describes cases where an omitted rate previously contributed zero or a custom rate could be ignored. The candidate looks for a corresponding token rate in the cost map. A deliberate zero stays distinct from an omitted value.

That difference is easy to miss in a configuration review. A short file containing only one rate can look perfectly reasonable to someone who remembers why it was written. A new administrator may have no way to tell whether the other rate was meant to be free.

## Why It Matters

Imagine two internal teams using the same model. One team compares the cost of running its feature against what a supplier reports. Another uses agreed internal rates so that project leads can compare work across providers. The same request can legitimately have two useful numbers.

Suppose the gateway would calculate four cents using internal rates and the provider sends a total of three cents. With the candidate's new default, the ordinary deployment in this example records three cents. Across 10,000 identical requests, the difference would be $100.

Those figures are illustrative. They are not published prices for any model. The point is that a lower dashboard total can appear without a single reduction in usage. A team that changed its prompt around the same time might give that edit credit for savings it never produced.

The reverse is possible for a deployment with an omitted rate. If input tokens previously contributed nothing and now receive a price, reported spending can climb while the application sends exactly the same text.

For a manager who reviews a weekly chart, the upgrade date belongs next to any change in model or traffic. Otherwise an accounting change can look like a sudden improvement or regression in the product.

## Key Details

### The exact setting in the release

The published notes give the following option for teams that intentionally want their deployment prices to take precedence over totals returned by providers.

```yaml
litellm_settings:
  custom_pricing_overrides_provider_returned_cost: true
```

The [source tagged for the release candidate](https://github.com/BerriAI/litellm/blob/v1.116.0-rc.1/litellm/__init__.py#L379) defines the option with a default value of false. The word `returned` is part of the name. The original engineering discussion uses a shorter spelling, which makes copying an early example a potential source of confusion.

The setting belongs to the broader LiteLLM configuration. Before changing it, check whether different deployments depend on different cost policies. A choice made for one team can affect other users of the same gateway.

### A worked example for a missing rate

Consider a separate request where the gateway calculates token charges and there is no returned provider total to take priority. A fictional model has an input rate of $2 per million tokens in the cost map. An administrator sets a custom output rate of $8 per million and leaves the input rate blank.

For 1,000 input tokens and 250 output tokens, the calculation looks like this.

| Component | Calculation | Example cost |
| --- | --- | --- |
| Input | 1,000 divided by one million, times $2 | $0.002 |
| Output | 250 divided by one million, times $8 | $0.002 |
| Total | Input plus output | $0.004 |

If input were explicitly priced at zero, the same example would total $0.002. The difference is small on one request but doubles the figure in this particular example.

The implementation covers input, output, cache reads and cache writes. It also describes an important exception for a model with no matching cost map row. The gateway has no reference rate to use in that case. A zero result deserves a check of the model mapping before anyone assumes it reflects a discount.

The change concerns token pricing. A service billed by image, second or another unit needs its own review. Applying the example above to every type of media request would give a misleading estimate.

## Who Is Affected

Teams running a gateway on behalf of multiple departments have a reason to review both changes. A platform engineer can tell which configuration is active. The person responsible for internal reporting can explain what the figure is supposed to represent.

Developers testing an AI application may also notice a change when they compare model options. Two deployments that once looked equally expensive can diverge if one provides an upstream total and the other relies on a partial rate.

A reader who buys an ordinary subscription to a chatbot should distinguish that subscription from a gateway operated by a developer. These release notes describe software used to track requests. They announce no increase in a consumer subscription price.

## What Happens Next

A useful evaluation starts with a small set of synthetic requests in an isolated environment. Record the version, deployment identifier, token counts, provider total when present and the final amount recorded by LiteLLM. Keep private prompts and access credentials out of the comparison.

First, choose a case where a provider supplies a total and the deployment has a complete custom price. Compare the recorded figure with both candidates. Use distinct amounts so that you can tell which one won.

Next, isolate the partial rate rule. Choose a case without a provider total and compare an omitted input rate with an explicit zero. Verify that the model has a known cost map entry. Repeat with a cache read if cached requests account for much of the workload.

Finally, compare the results with an agreed example from the team that uses the report. If the internal charge and provider expense serve different purposes, label them separately. Keep the upgrade date with the comparison so a later reviewer can reproduce the decision.

## What We Know and Do Not Know

The release notes and implementation records establish the new defaults, the compatibility setting and the distinction between missing and explicit rates. They also identify configuration changes that administrators can evaluate before adopting the candidate.

The public material cannot predict the net effect on a particular bill. That depends on provider responses, model mappings, token mix and local pricing choices. The examples here illustrate the calculations without claiming a production benchmark.

A stable release could change details of the candidate. Check the notes for the exact build being deployed and repeat the comparison after any change to the cost map. A working model response confirms that a request ran. Only a separate check of the recorded amount confirms that it was counted as intended.

## Key Takeaways

- A provider's reported total can take priority over a custom deployment price.
- A missing token rate can now inherit a value from the model cost map.
- Check the provider total and partial price rules separately before comparing a team's spending.

## Related Reading

- [What Does AI Agent Deployment Cost per Completed Task?](/articles/ai-agent-deployment-cost/)
- [Is the Gemini API Free? How to Check Your Project Limits](/articles/is-gemini-api-free/)

## FAQ

### Which LiteLLM build introduces the changes?

The project lists both pricing changes in v1.116.0-rc.1, published on December 23. It is a release candidate. Check the exact version running in your environment.

### Will every deployment show higher costs?

No. A provider's returned amount can be above or below an internal calculation. The effect depends on the response and the prices you configured.

### Does an explicit zero still mean free?

For a token rate used in the custom calculation, the new fallback preserves an explicit zero. A provider total selected instead of that calculation is a separate case.

### What if the model has no cost map entry?

The implementation says an omitted token rate still contributes zero when the model has no cost map row. Check whether the model identifier resolves before treating that result as intentional.

### Does this change the price on my provider contract?

The release concerns how LiteLLM records cost. It does not announce a change to your provider agreement. Compare the gateway record and supplier invoice separately.

### Where should I check the compatibility option?

Consult the official release notes and the source tagged for your installed version. An earlier pull request description uses a shorter name than the one in this release.
