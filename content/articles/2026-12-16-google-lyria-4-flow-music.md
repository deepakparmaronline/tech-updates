---
title: "Google Launches Lyria 4 With Song Editing in Flow Music"
description: "Google brings Lyria 4 to Flow Music with audio references, stem editing and lyric changes. See where you can upload vocals and what the API accepts."
category: "AI News"
contentType: "news"
author: "Tech Updates"
date: "2026-12-16"
readingTime: "9 min read"
featuredImage: "/images/google-lyria-4-flow-music.webp"
featuredImageAlt: "Lyria 4. Inside Flow Music. A wooden guitar neck and headphones on warm linen."
tags: ["Google Flow Music","Lyria 4","Music production"]
keyTakeaways: ["Flow Music can take a personal recording as the starting point for an arrangement.","Lyria 4 can target a stretch of time or a particular musical part for revision.","At launch, the Gemini API accepts instrumental uploads only, even where Flow Music supports voice recordings."]
faqs: [{"question":"What is the difference between Lyria 4 and Flow Music?","answer":"Lyria 4 is the model that generates and changes music. Flow Music is the studio where musicians can direct the model, review a draft and request edits."},{"question":"Can I turn a hummed melody into a piano part?","answer":"Google describes turning humming into an instrument in Flow Music. If your account supports this input, record a clear version of the tune and specify piano as the instrument."},{"question":"Does the Gemini API accept singing?","answer":"No. At launch Google limits uploads through the API to instrumental audio. A recording accepted in the studio may fail in a developer application."},{"question":"Can I make a ten second intro?","answer":"The model card lists a minimum track length of 45 seconds. You could arrange a clean ending at ten seconds and cut that excerpt in an audio editor."},{"question":"Can Lyria 4 watch a video to score it?","answer":"The model accepts text and audio. Give it a description of the scene and the timing of important cuts, then check the result against the footage yourself."},{"question":"How can listeners check a track for SynthID?","answer":"Google points listeners to audio verification in the Gemini app and its SynthID detection portal. A watermark check cannot tell you who owns the original recording."}]
---

Google released Lyria 4 in Flow Music on December 15. Musicians can bring in a recording, build a song around it and ask for changes to a single part, such as the bass under the last chorus.

## News Summary

A singer with a voice memo can now use it to guide a full arrangement in Google Flow Music, where vocal uploads are available. A producer who already likes most of a draft can replace an instrument or revise a line of lyrics while asking the model to keep the tune.

The launch has a practical catch for anyone building music tools. Google offers different inputs and controls in the studio, its Gemini app and its developer products. The Gemini API accepts instrumental uploads only at launch. A demonstration that starts with someone singing into a phone therefore needs a different input if a developer wants to reproduce it through the API.

## What Happened

In its [Flow Music announcement](https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/), Google showed how a recording can guide both the first draft and later changes. You can start with your own drum loop, add a bass part and build out the arrangement. You can also supply the shape of a tune by humming it and ask for an instrument to play that line.

The choice of what to change matters. A section is a span of time, such as the four bars leading into a chorus. A stem is a separate audio part, such as the drums or the vocals. An edit to the bridge could involve every instrument playing during those bars. A change to the drums could run throughout the song.

Google says the model can also change the genre of an arrangement and translate lyrics while retaining elements of the performance. Those are more ambitious requests than replacing a short phrase. With a translation, for instance, the challenge is fitting meaning and natural stress into notes that already have a fixed length.

Google presented examples from musicians who had early access, including electronic duo Mathame. Their account of reshaping a melodic idea illustrates how Google expects artists to use the tool. It offers little evidence about how consistently a first attempt will match a particular recording.

## Why It Matters

Imagine a video editor has cut a minute of footage to a guitar track. A narrator starts speaking 18 seconds in. The lead guitar sounds good until that point, then plays in the same register as the voice. Generating another minute of music could move every beat the editor used to time a cut.

That editor now has a narrower request to try. Keep the tempo and the chords. Let the lead guitar rest from the first spoken word until the pause at 30 seconds. Bring it back on the next strong beat. The advantage would be keeping the cuts already approved by the director.

There is also a good reason to try the simplest option first. If the notes are right and the guitar is slightly loud, lowering its volume in the mix may solve the problem with much less uncertainty. If the melody competes with the words even at a lower volume, a change to the actual notes is worth exploring.

That distinction gives a producer a useful way to judge the release. Count how many decisions survive a revision. If fixing one guitar phrase means lining up the drums again, the cost of that edit includes the time spent repairing the rest of the arrangement.

## Key Details

[Google DeepMind describes a timed song plan](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) that the model builds before rendering the music. The plan maps the parts of a song and records details such as the tempo in beats per minute, instruments, transitions and words. When the model analyzes an existing recording, it also identifies sections and the musical information inside them.

That structure gives a musician several ways to describe an idea. A request for a quieter second verse identifies a place and a change in intensity. A request for brushed drums in that verse also names the instrument and how it should sound. If a song has several similar verses, a time reference can help clarify the target.

The announcement describes a style reference of five to 20 seconds. That figure refers to an example clip. The [Lyria 4 model card](https://deepmind.google/models/model-cards/lyria-4/) gives a separate range for the tracks it generates or edits, from 45 seconds to roughly five minutes, with a default duration of up to three minutes.

| Where you work | What Google announced for launch |
| --- | --- |
| Google Flow Music | Recordings, arrangement changes, section and stem edits, and export for further production |
| Gemini API and Google AI Studio | Music generation and editing with instrumental uploads |
| Gemini app | Early preview of the new model and audio uploads for eligible Google AI Ultra subscribers |
| Gemini for business | Private preview through the API |

Google says editing in the Gemini app will follow later. It also says rules for recordings of voices vary with product and region. The model card flags additional limits involving the voices of minors. Check what the intended account accepts before planning a recording session around a particular feature.

## Who Is Affected

Songwriters who keep rough ideas on a phone have an immediate use for the release. For a first pass, choose a recording where the main idea is easy to hear. A quiet guitar phrase gives a clearer reference for a melody than a rehearsal take with three people talking over it.

For a team working across languages, the review changes. Ask a fluent listener to read the translated words first, then listen without looking at the lyrics. A sentence that reads naturally can become difficult to understand when the long note lands on an unimportant syllable. Write down the offending line and its time before asking for another version.

Developers face a product decision before they build an upload form. A service using the API could ask a musician for a keyboard version of a melody. Advertising a voice memo feature based on a Flow Music example could leave users unable to submit the very input they were asked to record.

## What Happens Next

For a useful first comparison, keep the original recording and a copy of the first complete draft. Request one change and play the two versions from a few beats before the edit to a few beats after it. Listen for a cymbal that cuts off, a chord that arrives early or a sudden change in the apparent size of the room.

Then check a point much later in the song. At 120 beats per minute, eight bars in four beats per bar take 16 seconds. If those bars are supposed to stay in place, compare the start of the next section in both versions. A pleasing transition can still leave the next scene out of time.

Keep the version that fits the project and bring it into the usual recording software for final adjustments. Google describes export as part of Flow Music. The launch gives no reason to drop an existing review of levels, timing or how the mix sounds on a small speaker.

## What We Know and Do Not Know

Google says every generated or edited track carries its SynthID audio watermark. That gives listeners a way to check for a signal associated with Google's tools. It leaves a different question open for the person publishing the song. Did everyone whose recording went into the project agree to that use?

Start with material you control and record which take supplied the reference. Keep permission for any guest performance alongside the project files. A generated arrangement by itself cannot document that consent.

The announcement also leaves the reliability of very precise edits open. Google describes preserving a melody across changes, but the launch material gives no guarantee that audio outside a chosen section will match the original sample for sample. Where a client has approved a particular take, keep that take available for the final mix.

## Key Takeaways

- Flow Music can take a personal recording as the starting point for an arrangement.
- Lyria 4 can target a stretch of time or a particular musical part for revision.
- At launch, the Gemini API accepts instrumental uploads only, even where Flow Music supports voice recordings.

## Related Reading

- [How to Make Nostalgic AI Videos From Old Family Photos](/articles/how-to-make-nostalgic-ai-videos/)
- [Which AI Can Make Funny Videos From a Simple Text Prompt?](/articles/ai-funny-videos-from-text-prompts/)

## FAQ

### What is the difference between Lyria 4 and Flow Music?

Lyria 4 is the model that generates and changes music. Flow Music is the studio where musicians can direct the model, review a draft and request edits.

### Can I turn a hummed melody into a piano part?

Google describes turning humming into an instrument in Flow Music. If your account supports this input, record a clear version of the tune and specify piano as the instrument.

### Does the Gemini API accept singing?

No. At launch Google limits uploads through the API to instrumental audio. A recording accepted in the studio may fail in a developer application.

### Can I make a ten second intro?

The model card lists a minimum track length of 45 seconds. You could arrange a clean ending at ten seconds and cut that excerpt in an audio editor.

### Can Lyria 4 watch a video to score it?

The model accepts text and audio. Give it a description of the scene and the timing of important cuts, then check the result against the footage yourself.

### How can listeners check a track for SynthID?

Google points listeners to audio verification in the Gemini app and its SynthID detection portal. A watermark check cannot tell you who owns the original recording.
