---
title: Why Can't I Upload Images to ChatGPT? Find the Failing Step
description: Use the point where your photo upload stops to choose a fix. Check the real file format, tell a rate limit from a storage cap and avoid wasted retries.
category: ChatGPT
author: Deepak Parmar
date: 2026-11-03
readingTime: 4 min read
featuredImage: /images/chatgpt-image-upload-troubleshooting.svg
tags:
- ChatGPT
- Image uploads
- File formats
keyTakeaways:
- A missing attachment button calls for a different check than a rejected image.
- Renaming a picture can leave its format unchanged. Export a fresh copy if needed.
- A retry time is a reason to stop. Failed attempts can count toward the upload limit.
faqs: []
updated: '2026-12-28'
editorialContribution: A file signature experiment and a one-image control isolate format errors from account limits and missing attachment controls.
editorialFormat: flexible
---

If ChatGPT gives you a time to try again, stop uploading until then. If it rejects just one picture, check the actual format and size of that file. And if you can't even open the photo picker, compressing the picture won't help.

The useful clue is the last thing that worked. Did you get as far as choosing a photo? Did a thumbnail appear? Did ChatGPT receive it but struggle to read the text?

## Start at the last step that worked

| Where it stops | Try this once | What you can learn |
| --- | --- | --- |
| No attachment control | Open a new regular chat in the intended account and look for the plus button. | If it returns, compare the original chat's tools and workspace before changing your device. |
| The picker opens but the photo is missing | Open the picture in your photo app. Save an allowed copy locally and check the app's access to that photo. | A file you cannot select has yet to reach ChatGPT. |
| One picture is rejected | Compare it with a small local PNG in the same chat, unless you see a limit warning. | If the PNG works, focus on the original file. |
| Every attachment fails | Read the exact error, check [OpenAI Status](https://status.openai.com/) and check your account. | A reported incident or a retry time changes when you should test again. |
| The answer misreads small text | Crop a copy to the relevant lines and ask for a transcription of one line. | An answer about the picture points to a reading problem after attachment. |

OpenAI's [image input guide](https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq) lists PNG, JPEG and non-animated GIF, with a **20 MB limit per image**. For a control, use a screenshot of a blank note containing one harmless word. Leave personal photos out of this step.

## A JPG by name, a PNG inside

A common shortcut is to change the ending of a filename. We checked exactly what that does on Linux on December 28, 2026. We copied a PNG under a name ending in `.jpg` and checked both files locally.

```sh
file -b --mime-type original.png
file -b --mime-type wrong.jpg
wc -c < original.png
wc -c < wrong.jpg
```

Both checks returned `image/png`. Both files contained 2,249,533 bytes. A separate WebP file returned `image/webp`. The command looks inside the file, so the new name didn't fool it.

PNG itself is supported. We used it to show why the filename alone is weak evidence. We didn't submit any of these files to ChatGPT or test whether the service accepts a mismatched name.

On a phone, look at the picture's details. If the original is HEIC, use an editor's export or save-a-copy option and choose JPEG. Open that new copy, confirm the text is legible and check its size. Keep the original. If you're trying to preserve fine print, exporting only the section you need can work better than shrinking an entire page.

## The storage meter cannot tell you when to retry

[OpenAI's upload guidance](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt) separates saved storage from the number of uploads allowed in a period. On the web, **Settings > Storage** shows saved usage. You can have plenty of space left and still hit an upload limit. Failed attempts can count, too.

If the message names storage, review which saved files you still need before removing anything. If it gives a retry time, deleting a conversation won't buy you an earlier slot.

When neither explanation fits, try the same small control in a second supported browser with the same account. A success there gives you a reason to inspect the first browser's settings. If both fail, send support the time and time zone, device, browser, exact error and where the upload stopped. You can report that evidence without sharing the original photo.

Once a picture attaches normally, [describe the edit you want](/articles/how-to-ask-chatgpt-to-edit-a-photo/) in a separate step. That way a failed edit doesn't send you back through the upload checks.
