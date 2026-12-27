---
title: Can You Upload Videos to Gemini? Check Two Limits First
description: Check the size of each video and the combined length of your clips before uploading to Gemini. Use a tested local script to see which files fit together.
category: Gemini
author: Deepak Parmar
date: 2026-11-06
readingTime: 5 min read
featuredImage: /images/gemini-video-upload-guide.svg
tags:
- Gemini
- Video analysis
- FFprobe
- File uploads
keyTakeaways:
- The 2 GB size test applies to each video separately.
- Add the durations of all videos you attach to the same prompt.
- Reducing the bitrate can shrink a file without shortening it.
faqs: []
updated: '2026-12-27'
editorialContribution: Two local tests with synthetic MP4s isolate the combined duration check. A reusable ffprobe script measures seconds and bytes before upload.
editorialFormat: flexible
---

Yes. To ask Gemini about a video on your computer, open a regular chat at [Gemini](https://gemini.google.com/), choose **Add files > Upload Files**, select the recording and send your question. You can ask about an existing clip without opening Create video.

Before you upload two clips together, check two numbers. Google allows up to **2 GB per video**. It also sets a limit on the **combined running time** of the videos in one prompt. Two tiny files can pass the first check and fail the second.

## Which clips can travel together?

[Google's file attachment guide](https://support.google.com/gemini/answer/14903178) lists five minutes of video in total, extended to one hour on Google AI Pro and Ultra. The same guide lists up to ten supported files per prompt, subject to availability. A document you attach beside the clips takes a file slot too.

Use the limits for your signed in account. The examples below use Google's published figures for Gemini Apps as checked on December 27, 2026. Developer tools have their own rules.

| Files in one prompt | Which check matters? | A useful next step |
| --- | --- | --- |
| One 2.3 GB clip lasting 90 seconds | That file exceeds 2 GB even on a one hour allowance | Export a smaller copy and check the detail you need is still readable |
| Two 100 MB clips lasting three minutes each | Six minutes exceeds the five minute allowance | Trim a minute or ask about each clip separately |
| Two 1.2 GB clips lasting two minutes each | Each is below 2 GB and four minutes fits | Keep both together if you need a comparison |
| Four 16 minute clips on Pro | The total is 64 minutes | Select just the sections that answer your question |

The third example often causes confusion. Adding the file sizes gives 2.4 GB. The published size rule applies to each file. Adding the times, on the other hand, is exactly what you need to do. Passing those checks still leaves rolling usage limits and file compatibility.

## A five minute problem in less than 12 KB

We made three silent, single color MP4 files at one frame per second to isolate running time from file size. On December 27, 2026, we measured the files locally on Linux x86_64 with Python 3.12.16 and ffprobe 7.1.6.

The first file lasted 165 seconds and occupied 6,169 bytes. The second lasted 150 seconds and occupied 5,759 bytes. Combined, they used just 11,928 bytes. Their **315 seconds** put the pair 15 seconds over a five minute allowance.

Replacing the second file with a 120 second clip brought the pair down to **285 seconds**, leaving 15 seconds to spare. We measured the files locally. We did not send them to Gemini or test how Gemini responds to a file at the exact boundary.

### Measure a folder of clips without uploading them

If your player shows duration and file size, use those values. For a batch, the following script reads the container metadata with [ffprobe](https://ffmpeg.org/ffprobe.html), which comes with FFmpeg. It leaves your recordings unchanged.

Save it as `measure.py`. With Python 3 and ffprobe on your path, run `python3 measure.py "demo one.mp4" "demo two.mp4"` from the folder with your files. Replace the names with yours.

```python
import json
import subprocess
import sys
from decimal import Decimal

total = Decimal(0)
for path in sys.argv[1:]:
    raw = subprocess.check_output([
        "ffprobe", "-v", "error", "-show_entries",
        "format=duration,size", "-of", "json", path
    ])
    info = json.loads(raw)["format"]
    seconds = Decimal(info["duration"])
    total += seconds
    print(path, info["size"], "bytes", seconds, "seconds")
print("Total seconds", total)
```

Compare the final figure with 300 seconds or 3,600 seconds, as applicable. This example assumes ordinary local files with a duration and size in the container information. If either field is unavailable, check the file in a player. A missing duration is no reason to count the clip as zero.

## Preserve the moment you need Gemini to find

Suppose a screen recording shows an error after a form submission. Trimming away the entire lead up may leave Gemini looking at a message without the action that caused it. Include a little time before the click and after the result. Remove private notifications or account details first.

Try a question with an observable answer.

> At what time does the Save button change? Quote the first message visible after that change. If the wording is too small to read, say which part is unclear.

Check the reported time against the clip yourself. If the excerpt begins at 12:40 in the original and Gemini points to 00:18 in the excerpt, look around **12:58** in the original, assuming you made no other cuts or speed changes.

If a file fails analysis, Google recommends attaching it again. If you see a rolling usage notice, wait for the allowance to refresh. If you selected a video editing tool, go back to a normal chat. [Video editing and generation](https://support.google.com/gemini/answer/16126339?hl=en) have separate access rules, including regional restrictions for some edits. The [limit on creating new videos](/articles/why-can-i-only-create-3-videos-on-gemini/) answers a different question.
