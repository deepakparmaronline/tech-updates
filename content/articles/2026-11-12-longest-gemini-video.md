---
title: How Long Can Gemini Videos Be? Plan a 30 or 60 Second Edit
description: Gemini Apps lists clips up to 10 seconds, or 15 with Ultra. See how extensions work and why three full clips can still leave a 30 second edit short.
date: '2026-11-12'
category: Gemini
contentType: guide
author: Deepak Parmar
readingTime: 4 min read
featuredImage: /images/longest-gemini-video.svg
tags:
- Gemini
- Gemini Omni
- Video editing
keyTakeaways:
- Gemini Apps lists 3 to 10 seconds per clip and up to 15 seconds with AI Ultra.
- An extension is a separate edit that can add up to 10 seconds.
- Three 10 second clips with two half second overlaps produced 29 seconds in our local edit.
faqs: []
updated: '2026-12-28'
editorialContribution: A measured 900 versus 870 frame edit shows the impact of overlapping clips and gives shot budgets for 30 and 60 second exports.
editorialFormat: flexible
---

Gemini Apps can generate **3 to 10 seconds** of video in one clip, or **up to 15 seconds with Google AI Ultra**, according to [Google's video instructions](https://support.google.com/gemini/answer/16126339?hl=en). You can also ask for an edit that extends a generated video by up to another 10 seconds.

For a 30 second product demo, three full 10 second clips sound like enough. They are, provided you cut straight from one shot to the next. Add two overlapping fades and you may lose the last second of your demo.

## Where the 15 second number comes from

Google's [Gemini Omni 1.2 Flash announcement](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/) describes a model capable of 15 second clips. The Gemini app help page adds the subscription condition. Use that second figure for planning in the app, even if a developer demo shows a longer shot.

A video editor or another service running an Omni model may offer its own controls. Check the duration selector in the product you're using. A tutorial that shows several successive extensions in a different editor doesn't establish how many continuations your Gemini chat will allow.

If all you need is another moment at the end, try an extension before making a new scene. For example, after a shot of someone filling a cup, try this request.

> Continue from the last frame for three seconds. Keep the camera still as the kettle leaves the frame and the ripples settle.

Watch the water level and the hand position at the join. If either jumps, a cut to a close view of the cup may work better. Measure the downloaded result before writing narration to fill it. The documented extension is an upper limit.

## We measured the missing second

On December 28, 2026, we assembled three solid color test clips in FFmpeg 7.1.6. Each was 320 by 180 pixels, 10 seconds long and 30 frames per second. We used synthetic clips to isolate the timing of the edit. We didn't generate footage in Gemini or test a paid plan.

| Edit | Start times for the three clips | Frames reported by ffprobe | Duration |
| --- | --- | --- | --- |
| Straight cuts | 0, 10, 20 seconds | 900 | 30 seconds |
| Half second crossfades | 0, 9.5, 19 seconds | 870 | 29 seconds |

To repeat the second edit, place the next clip 15 frames before the previous one ends. Use a dissolve across those 15 frames. Repeat for the third clip. Export at 30 fps and check the file with this command if you have ffprobe installed.

```sh
ffprobe -v error -show_entries stream=duration,nb_frames,r_frame_rate fade.mp4
```

During each overlap, two shots share the same half second of screen time. Subtract the total overlap from the sum of your clip lengths. Some editors use extra source frames beyond the trim points for transitions and preserve the timeline length. Look at the start times in your timeline to see which calculation fits.

## Build a minute around the shots you have

Six 10 second clips with five half second overlaps give you **57.5 seconds**. Four 15 second clips with three such overlaps give you **58.5 seconds**. Instead of generating a whole new scene for the gap, reserve 2.5 or 1.5 seconds respectively for a closing card joined with a straight cut.

For a cooking demonstration, I'd cut directly between measuring, pouring and stirring. The change of action already explains the cut. Save a dissolve for a jump in time, such as dough rising. One half second overlap then costs just half a second across the entire minute.

If you run out of attempts while assembling the shots, check [Gemini's video generation allowance](/articles/why-can-i-only-create-3-videos-on-gemini/). The length of [a recording you upload for analysis](/articles/can-you-upload-videos-to-gemini/) is a separate limit and won't tell you how long a new clip can be.
