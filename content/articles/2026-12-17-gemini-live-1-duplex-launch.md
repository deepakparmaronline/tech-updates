---
title: "Google Launches Gemini Live 1 and Duplex 1 for Voice Apps"
description: "Google updates Gemini Live on mobile and introduces Duplex 1 for overlapping speech. See which model supports which languages and where to try each one."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-17"
readingTime: "9 min read"
featuredImage: "/images/gemini-live-1-duplex-launch.webp"
featuredImageAlt: "Gemini Live 1. Two ways to talk. A white wireless earbud case beside a phone."
tags: ["Gemini Live","Voice AI","Google AI Studio"]
keyTakeaways: ["Google began rolling out Gemini Live 1 in its mobile app and announced both models for developers.","Duplex 1 can keep listening and watching shared video as it speaks, with an initial focus on English.","The announced caching discount applies to cached input tokens, only part of the potential cost of a call."]
faqs: [{"question":"Can I try both models in Google AI Studio?","answer":"Google announced access to both Live 1 and Duplex 1 in AI Studio. The mobile rollout specifically names Live 1."},{"question":"What does full duplex mean here?","answer":"The assistant can listen to you while it speaks. A short response from you can overlap its answer without necessarily ending the exchange."},{"question":"Does Duplex 1 support languages other than English?","answer":"Google primarily optimized it for English. Developers should check consistency and voice quality with speakers of each language they plan to support."},{"question":"Can the assistant see my screen automatically?","answer":"Google describes camera and screen understanding when you grant access. Review what is visible before you start sharing and end the share when you finish."},{"question":"Which model should a multilingual support team evaluate first?","answer":"Google positions Live 1 for production voice agents using more than 70 languages and multiple tools. Test the actual call flow in each important language."},{"question":"Does the new discount cut every voice bill by 95 percent?","answer":"No. The discount concerns cached input tokens. New input, output and other parts of the service can still contribute to the total."}]
---

Google announced Gemini Live 1 and Gemini Live Duplex 1 on December 16. Mobile users are getting an update to Gemini Live, while developers can try a second model that keeps listening and watching shared video while it speaks.

## News Summary

Google has split its new voice models according to how people talk. Gemini Live 1 handles conversations where a person and an assistant take turns. Gemini Live Duplex 1 allows both sides to speak at once. It can respond to a correction in the middle of an explanation or keep talking through a brief acknowledgment.

Google is offering both models in AI Studio and through its Live Interactions API. The company specifically named Gemini Live 1 for the rollout in the mobile Gemini app. Developers deciding between the two also face a language choice. Live 1 supports more than 70 languages, while Google says it optimized Duplex 1 primarily for English.

## What Happened

The [announcement from Google DeepMind](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) describes a shared foundation that builds on Gemini 4 Live. Google says it improved voice quality and the ability to follow information arriving from a camera or a shared screen. The two new models handle the timing of that information differently.

In an ordinary conversation, a listener might say yes halfway through an explanation to encourage the speaker to continue. A voice assistant can mistake that sound for a request to stop. The user then has to ask it to finish the sentence.

Google designed Duplex 1 to handle that kind of overlap. The model can make short sounds to signal it is following a speaker, join a discussion when it detects an opening and change direction as a person interrupts. Google also describes the model offering a correction before someone finishes making a point.

Live 1 concentrates on completing a task across several exchanges. For example, an assistant might need to check a record, ask which item a caller meant and use another service to retrieve the details. Google says the updated model can explain what is happening more naturally during those steps.

## Why It Matters

The distinction becomes clearer when a person changes a request halfway through a conversation. Imagine a caller asking about a delivery on Tuesday. While the assistant reads the available times, the caller realizes they meant Thursday.

A useful system has to hear the new day, stop relying on the old one and check the right set of times. It also has to recognize that a brief acknowledgment such as yes, I hear you may simply mean the caller is following along.

For a company taking bookings, the decisive evidence is the date in the final record. For a person rehearsing a presentation, a well timed interruption could be the reason to use the product. The new models give developers a way to choose between those priorities and test them separately.

The visual feature adds another possibility. A person explaining a spreadsheet can switch tabs while Gemini is still describing the first chart. Google says Duplex 1 keeps looking at the shared feed while speaking. The practical test is whether the assistant recognizes the new chart and stops making claims about the previous one.

## Key Details

The [Gemini Live API guide](https://ai.google.dev/gemini-api/docs/live) lists Live 1 as stable and generally available. It lists Duplex 1 on the v1beta interface. These labels matter to teams deciding which version to put in front of customers and which to evaluate with a smaller group.

| Detail | Gemini Live 1 | Gemini Live Duplex 1 |
| --- | --- | --- |
| Model ID | gemini-live-1 | gemini-live-duplex-1 |
| Conversation style | Alternating turns | Speech can overlap |
| Language emphasis | More than 70 languages | Primarily English |
| Example application | Support calls that require several lookups | Live feedback on a presentation |
| Developer release | Stable | v1beta |

Google reports more than 2,000 voices for each model. The number of voices and the number of languages with consistent task performance measure different things. The API guide warns that Duplex speech quality and behavior can vary outside English.

For Duplex camera or screen input, the guide describes a feed of one frame per second. A chart left on screen for several seconds and a notification that flashes briefly present different challenges. For a demonstration, keep an important result visible long enough to discuss it. A fast visual transition could fall between frames.

Google also announced implicit context caching for both models and a 95 percent discount on cached input tokens. That figure applies to the eligible portion of the input. It cannot establish what an entire call will cost.

For example, suppose eligible cached input accounted for $2 of a hypothetical $10 bill before the discount. A 95 percent reduction on that $2 would save $1.90, leaving the other $8 unchanged. Actual savings depend on what the service caches, how much new material arrives and the other charges involved.

## Who Is Affected

People who use Gemini Live on a phone may notice the change through the existing app as the update arrives. The announcement gives developers direct access to try Duplex. It does not establish that everyone using the mobile app will see a separate Duplex switch.

Teams building multilingual phone support have a clear reason to examine Live 1 first. Google reports a task completion score of 88 percent on Tau Bench 3.0 Voice, up from 79.2 percent for its previous model. That is an improvement of 8.8 percentage points on the evaluation Google cites. It leaves open how a particular support desk will perform with its own callers and tools.

An English language tutoring service might have a different priority. A learner pausing to remember a word could benefit from a short acknowledgment, yet a premature correction could break concentration. The developer needs to decide how often the tutor should interject and give learners a way to ask for uninterrupted speaking time.

People sharing a screen should also review what the other party can see. Use a sample presentation or a clean window for the first conversation. Close personal messages and unrelated customer records before granting visual access.

## What Happens Next

Google points developers to AI Studio for a first comparison. A useful trial would give each model the same short task with a clear result and then vary the timing of the speaker's response.

1. Ask for the opening times of two imaginary stores using a supplied timetable.
2. Acknowledge the first answer midway through and check whether the second time still arrives.
3. Repeat the request, changing the second store while the first answer is being spoken.
4. Share a revised timetable and ask which store now closes earlier.
5. Record the final answer and how many times the speaker had to repeat a correction.

For an application that takes action, add a test where the user withdraws a request before confirmation. Keep the exercise in a simulated account. An interrupted voice response and a canceled operation in a booking system are separate events. Check the stored outcome as well as the audio.

Teams can then compare the frequency of unwanted interruptions, missed corrections and completed tasks. Include different microphones and ordinary background noise. A model that works well with a headset in a quiet office might behave differently on a speakerphone in a shared room.

## What We Know and Do Not Know

The launch establishes which models developers can request and how Google distinguishes their conversation styles. It also gives mobile users a reason to look for changes in Gemini Live. The company has published examples and evaluation results, but those examples cannot show how reliably the models handle every accent or connection.

A particularly important open question is how well the assistant interprets an ambiguous interruption. A person who says wait might be asking for more time to think, asking the assistant to pause or trying to stop a pending action. Applications still need a clear way to confirm consequential decisions.

For now, a useful buying or development decision starts with a recording of the kind of conversation the service needs to support, made with permission or scripted for a test. Compare the result with the task the speaker meant to accomplish. That reveals more about the value of overlapping speech than the warmth of a demo voice.

## Key Takeaways

- Google began rolling out Gemini Live 1 in its mobile app and announced both models for developers.
- Duplex 1 can keep listening and watching shared video as it speaks, with an initial focus on English.
- The announced caching discount applies to cached input tokens, only part of the potential cost of a call.

## Related Reading

- [How to Talk to Gemini: Use Voice Chat and Gemini Live](/articles/how-to-talk-to-gemini/)
- [How to Change Gemini's Voice on Mobile and Chrome Step by Step](/articles/how-to-change-gemini-voice/)

## FAQ

### Can I try both models in Google AI Studio?

Google announced access to both Live 1 and Duplex 1 in AI Studio. The mobile rollout specifically names Live 1.

### What does full duplex mean here?

The assistant can listen to you while it speaks. A short response from you can overlap its answer without necessarily ending the exchange.

### Does Duplex 1 support languages other than English?

Google primarily optimized it for English. Developers should check consistency and voice quality with speakers of each language they plan to support.

### Can the assistant see my screen automatically?

Google describes camera and screen understanding when you grant access. Review what is visible before you start sharing and end the share when you finish.

### Which model should a multilingual support team evaluate first?

Google positions Live 1 for production voice agents using more than 70 languages and multiple tools. Test the actual call flow in each important language.

### Does the new discount cut every voice bill by 95 percent?

No. The discount concerns cached input tokens. New input, output and other parts of the service can still contribute to the total.
