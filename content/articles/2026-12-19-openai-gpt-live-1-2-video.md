---
title: "OpenAI Adds Live Video to GPT-Live-1.2 for ChatGPT Voice"
description: "See which ChatGPT plans get live video and screen sharing on mobile, what GPT-Live-1.2 Quip supports and how OpenAI prices video calls for developers."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/openai-gpt-live-1-2-video.webp"
featuredImageAlt: "GPT-Live-1.2. Video and voice together. A phone on a tripod framing a potted plant."
tags: ["OpenAI","GPT-Live-1.2","ChatGPT Voice","Screen sharing"]
keyTakeaways: ["The model can process a changing camera view while it speaks.","OpenAI lists mobile video for Plus, Pro, Business and Enterprise accounts and audio only for Quip.","The API charges different rates for active audio and video minutes, with extra costs for backend work."]
faqs: [{"question":"When did OpenAI introduce GPT-Live-1.2?","answer":"OpenAI announced the model on December 18, 2026. The release covers ChatGPT voice conversations and developer access through the OpenAI API."},{"question":"Can ChatGPT Free or Go users use video with Quip?","answer":"OpenAI describes GPT-Live-1.2 Quip as an audio only model. It is the default voice model for Free and Go accounts in this announcement."},{"question":"How do I start live video on a phone?","answer":"On a supported plan, open the ChatGPT mobile app and start a voice conversation. Select the video icon in the upper right and check what the camera shows before discussing it."},{"question":"How do I share my phone screen instead?","answer":"During a supported voice conversation, open the plus menu and select Share screen. Close private apps and hide sensitive notifications before starting the session."},{"question":"Does GPT-Live-1.2 generate a video response?","answer":"The API reference lists video as an input. The model can respond through audio or text while it processes the view you share. It does not return a newly generated video clip."},{"question":"How much does a ten minute video session cost in the API?","answer":"Ten active minutes with video at seven cents per minute amount to 70 cents for session time. Backend model calls and tool use can add charges. ChatGPT subscriptions follow separate terms."}]
---

OpenAI introduced GPT-Live-1.2 on December 18, 2026, giving eligible ChatGPT users a voice assistant that can keep watching a shared camera view or phone screen while it speaks. Developers can also add live video to voice calls through the API.

## News Summary

OpenAI says the new model can adjust what it is saying as the scene changes. That could help someone following directions in an unfamiliar app. If the next screen looks different from the one the assistant expected, it can take that new view into account during the conversation.

The [release announcement](https://openai.com/index/introducing-gpt-live-1-2/) names Plus, Pro, Business and Enterprise as the ChatGPT plans getting live video and screen sharing on iOS and Android. Free and Go users get a different default voice model called GPT-Live-1.2 Quip. It handles audio only.

For developers, the difference between a minute of active voice and a minute of active video is two cents at the published API rates. How long a caller leaves the camera on will affect the price of the session.

## What Happened

OpenAI published the announcement at 08:00 UTC on December 18, according to its official feed. The release extends the ability of earlier GPT-Live models to hear a speaker while responding. The new model can also process a stream of visual information during that exchange. OpenAI calls this full duplex video.

The [system card](https://deploymentsafety.openai.com/gpt-live-1-2) adds an important detail about what changed. An earlier voice experience already accepted video in a conversation organized around turns. GPT-Live-1.2 is the first member of the GPT-Live family to support this simultaneous visual and spoken exchange natively.

The model receives samples of video frames. While a user shares a view, the system can continue processing those frames as it talks. A more demanding question can go to another model for help, and that model can receive frames when the system delegates the task.

OpenAI also announced 15 additional ChatGPT voices, bringing its stated total to 41 across 11 languages. The additions include regional varieties of English, including Indian English. The API has a separate selection of 40 voices following ten additions.

## Why It Matters

The value of a changing view becomes clearer when a task has several possible next steps. Imagine trying to find a chart setting in a spreadsheet app on a phone. A written guide tells you to open the chart menu. Instead, your phone opens a panel for editing the text in the chart title.

With voice alone, you have to describe the new panel, often while trying to work out what its icons mean. With a shared screen, you can ask the assistant to read the heading and explain which part of the chart is selected. You can tap elsewhere and ask what changed.

A useful first request would be “Tell me which panel is open. Give me one step at a time and pause when I need to make a choice.” That makes it easier to catch a wrong assumption before several instructions pile up.

There is a privacy tradeoff. A screenshot lets you crop out a customer name or a private message before you send it. A live screen can change while you are talking. A notification, an account switcher or a recent file list may appear unexpectedly. For a question about a single button, a cropped image may still be the better choice.

## Key Details

### Starting a session in ChatGPT

OpenAI directs users to begin a voice conversation and tap the video icon in the upper right to share the camera. The company says camera input starts when the user turns on live video. To show the phone screen, open the plus menu during the conversation and choose **Share screen**.

Choose the view that contains the answer. A camera can show the shape of a part or the words on a label. Screen sharing can show where an app put a setting. Avoid pointing a camera at a second screen full of private messages when a single harmless example will do.

### What developers pay

The [GPT-Live-1.2 model reference](https://developers.openai.com/api/docs/models/gpt-live-1.2) lists three rates for session time. Active audio costs $0.05 per minute. Active sharing with video costs $0.07 per minute. Standby costs $0.02 per minute. Backend model and tool usage is billed separately.

| Example session | Calculation | Session charge |
| --- | --- | --- |
| Ten active audio minutes | 10 times $0.05 | $0.50 |
| Seven audio minutes and three video minutes | $0.35 plus $0.21 | $0.56 |
| Ten active video minutes | 10 times $0.07 | $0.70 |
| Eight active video minutes and two standby minutes | $0.56 plus $0.04 | $0.60 |

At 1,000 calls, the difference between the second and third examples is $140 for session time. This calculation assumes the same ten minute duration in both cases. If showing a problem shortens a call, overall costs could move in the other direction.

For example, six active minutes with video cost $0.42, less than the $0.50 for ten active minutes of audio. Whether the camera actually saves four minutes is a question for a team to measure. The rate table alone cannot answer it.

### How a developer adds video

The [OpenAI Live guide](https://developers.openai.com/api/docs/guides/live?site_locale=en) describes sharing microphone audio and video through a single WebRTC connection. Callers can turn off camera sharing and continue talking. Developers can also tune the speech_eagerness setting to control how quickly the model begins replying during a pause.

That control matters when callers have their hands full. A person looking for a label may pause for several seconds before finishing a question. An assistant that starts explaining the first thing it sees could interrupt the search. A slower response setting is worth comparing on that particular task.

## Who Is Affected

**People who use ChatGPT on a phone** have the most direct change. On the listed plans, they can ask for feedback while moving through a task. Anyone using a shared or work device should check the active account and the rules for sharing on that device before opening a private document.

**People who rely on visual descriptions** may find the ability to ask follow up questions useful when an object moves or the angle changes. OpenAI says Be My Eyes has been testing the model for visual assistance. Its announcement includes individual experiences. Those examples cannot establish accuracy across different lighting, devices or tasks.

**Support teams** can decide whether a customer needs to show anything at all. A useful design would start with audio and offer the camera only when the caller needs help identifying a visible detail. Give callers an obvious way to stop sharing and finish by voice.

## What Happens Next

For a product team, a small trial could compare two versions of the same help request. Ask one group to describe a problem with a sample dashboard. Let another group share the same dashboard after removing private data. Count completed tasks, incorrect steps, requests to repeat a detail and the time spent sharing.

Include a case where the correct option is missing. An assistant that recognizes the mismatch and asks a question may be more useful than one that quickly describes a menu from an older release.

For an individual user, a simple first trial is to show a printed page with two headings and ask the assistant to read the one you indicate. Move the page slowly and ask it to identify the change. Use something you can verify without help before deciding how much to rely on the feature.

## What We Know and Do Not Know

OpenAI documents the supported mobile plans, the audio limitation of Quip and the API session rates. It also says Quip is unavailable through the API. The company reports strong results in its own voice and video comparisons. Those results leave open how often the assistant will miss a brief change on a particular phone.

The system card says some automated checks on sampled frames run offline. It also describes limited human review of flagged conversations in certain safety cases. Users should consider what else is visible or audible, including people nearby, before starting a session.

A stream of sampled frames can leave gaps. Hold a label steady, ask which details are readable and check important text yourself. For a task where a missed warning could cause harm, use the original instructions or qualified assistance. The launch establishes a new way to share a changing view. It leaves the user responsible for deciding when the answer is reliable enough to act on.

## Key Takeaways

- The model can process a changing camera view while it speaks.
- OpenAI lists mobile video for Plus, Pro, Business and Enterprise accounts and audio only for Quip.
- The API charges different rates for active audio and video minutes, with extra costs for backend work.

## Related Reading

- [Can ChatGPT Hear Audio? Voice, Uploads and Limits Explained](/articles/can-chatgpt-hear-audio/)
- [How to Change ChatGPT Voice on Web, iPhone, and Android](/articles/how-to-change-chatgpt-voice/)

## FAQ

### When did OpenAI introduce GPT-Live-1.2?

OpenAI announced the model on December 18, 2026. The release covers ChatGPT voice conversations and developer access through the OpenAI API.

### Can ChatGPT Free or Go users use video with Quip?

OpenAI describes GPT-Live-1.2 Quip as an audio only model. It is the default voice model for Free and Go accounts in this announcement.

### How do I start live video on a phone?

On a supported plan, open the ChatGPT mobile app and start a voice conversation. Select the video icon in the upper right and check what the camera shows before discussing it.

### How do I share my phone screen instead?

During a supported voice conversation, open the plus menu and select Share screen. Close private apps and hide sensitive notifications before starting the session.

### Does GPT-Live-1.2 generate a video response?

The API reference lists video as an input. The model can respond through audio or text while it processes the view you share. It does not return a newly generated video clip.

### How much does a ten minute video session cost in the API?

Ten active minutes with video at seven cents per minute amount to 70 cents for session time. Backend model calls and tool use can add charges. ChatGPT subscriptions follow separate terms.
