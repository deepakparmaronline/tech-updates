---
title: Can Claude Analyze Video? What Still Frames Can Miss
description: See what Claude can review from a transcript or still images. A four-second FFmpeg test shows how sampling can hide a brief but important change on screen.
date: '2026-11-12'
category: Claude
contentType: guide
author: Deepak Parmar
readingTime: 4 min read
featuredImage: /images/can-claude-analyze-video.svg
tags:
- Claude
- Video analysis
- FFmpeg
- Transcripts
keyTakeaways:
- Claude's standard upload list covers images and documents but does not list MP4 or MOV.
- One frame per second missed a 0.2 second change in our local test.
- Use a transcript for spoken claims and inspect the original clip to verify timing.
faqs: []
updated: '2026-12-29'
editorialContribution: A reproducible six-frame signal in a four-second clip measures exactly what sparse sampling loses and shows how to audit a disputed timestamp.
editorialFormat: flexible
---

Claude can help you analyze a video through a transcript and still images. Anthropic's [standard Claude upload list](https://support.claude.com/en/articles/8241126-upload-files-to-claude) includes text documents, PNG and JPEG images, but it doesn't list MP4 or MOV. If a tool connected to Claude accepts a video, check what that tool actually passes along.

That distinction matters when someone asks, “Did an error message flash before the page closed?” We made a four-second clip where the answer was yes. An ordinary set of four screenshots gave no hint it happened.

## Six frames disappeared from the evidence

On December 29, 2026, we created a silent black video with a brief white flash using FFmpeg 7.1.6 on Linux. It ran at 30 frames per second. Frames 36 through 41, counting from zero, were white. That puts the flash at 1.2 seconds and gives it a duration of 0.2 seconds.

We exported PNGs at three rates and checked the center pixel of every file.

| Images sampled per second | Files produced | White images found |
| --- | --- | --- |
| 1 | 4 | None |
| 10 | 40 | 012.png and 013.png |
| 30 | 120 | 036.png through 041.png |

The first set contained four perfectly accurate pictures of a black screen. Even a flawless description of those pictures would miss the flash. This was a local test of what survives extraction. We didn't send the images to Claude or measure its accuracy.

To reproduce the first two rows, run these commands in a fresh folder in a Linux shell with FFmpeg installed.

```sh
ffmpeg -v error -f lavfi -i 'color=black:s=320x180:r=30:d=4' \
  -vf "drawbox=color=white:t=fill:enable='between(n,36,41)'" \
  -c:v libx264 -pix_fmt yuv420p sample.mp4

mkdir fps1 fps10
ffmpeg -v error -i sample.mp4 -vf fps=1 -start_number 0 fps1/%03d.png
ffmpeg -v error -i sample.mp4 -vf fps=10 -start_number 0 fps10/%03d.png
```

Compare the four pictures in fps1 with images 012 and 013 in fps10. The [FFmpeg fps filter](https://ffmpeg.org/ffmpeg-filters.html) can drop or duplicate frames to produce a chosen rate. Ten samples per second worked for this flash. A shorter event could still fall between samples. For exact timing, step through the source recording.

## Give Claude the smallest piece that answers your question

**For a meeting decision**, attach a timestamped transcript as text. Ask Claude to quote the sentence where someone accepted the proposal and name the speaker only if the transcript identifies them. A slide saying “Proposed launch date” doesn't establish that anyone agreed.

**For a software demo**, play the clip around the disputed moment. Take one still before the action, one during it and one after. Remove any account details from copies you share. Attach those stills in order and put the time for each in the message. This is usually more useful than sending dozens of near-identical frames. Check [Claude's image upload limits](/articles/does-claude-have-unlimited-image-uploads/) if you're working with a long sequence.

**For motion or sound**, start with the original recording. A transcript can tell you the presenter said “click Save.” It can't prove the click registered or that a notification sounded. Anthropic's [vision documentation](https://platform.claude.com/docs/en/build-with-claude/vision) also says the API uses only the first frame of an animated image. Converting the whole recording into a GIF can leave you with less evidence than three separate pictures.

## Ask for a finding you can verify

> The attached stills A, B and C come from 01:14, 01:15 and 01:16. Quote the visible status text in each. List any change you can see and identify what might have happened between frames that these images cannot establish.

If A shows “Saving” and C shows “Saved,” the status changed somewhere in that interval. If you also need to know whether a warning appeared, reopen those two seconds of footage. The most useful part of Claude's answer may be the precise stretch of video you still need to watch.
