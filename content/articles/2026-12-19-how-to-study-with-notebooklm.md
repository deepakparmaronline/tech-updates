---
title: "How to Use NotebookLM to Study With Quizzes and Flashcards"
description: "Turn class notes into a focused NotebookLM study session. Make flashcards, practice with a quiz and check missed answers against your course material."
category: "NotebookLM"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/how-to-study-with-notebooklm.webp"
featuredImageAlt: "Study With NotebookLM. Flashcards and quizzes. A stack of index cards next to a yellow pencil."
tags: ["NotebookLM","Gemini Notebook","Study skills","Flashcards"]
keyTakeaways: ["Build the session around one thing you need to do on the exam.","Use cards to recall a rule and a fresh quiz question to apply it.","Track why you missed an answer and check the correction in the assigned reading."]
faqs: [{"question":"Is NotebookLM now called Gemini Notebook?","answer":"Yes. Google renamed the standalone product Gemini Notebook. You may see the new name when you open a notebook or look up instructions for a feature you first used in NotebookLM."},{"question":"How many sources should I add for one study session?","answer":"Try a course objective, one assigned reading and your own notes. Add another source when you can name a specific gap, such as a missing worked example."},{"question":"Where do I make flashcards?","answer":"Open Studio and choose Flashcards. Use the pencil to customize the difficulty and focus. You need edit access to generate a deck in a shared notebook."},{"question":"Can I practice just the cards I got wrong?","answer":"Mark difficult cards as missed during the session. At the end choose Only cards you missed. Try them in a different order and explain your answer before turning each card over."},{"question":"Can I download the cards?","answer":"Google lists a CSV download in the flashcard controls. Publisher restrictions can limit downloads when a notebook uses a Play Books ebook. Check the controls for your particular deck."},{"question":"How do I know when to move on?","answer":"Try an unfamiliar question without the notebook open. Move on when you can explain the rule, apply it and identify a case where a different rule would be appropriate."}]
---

## Short Answer

To use NotebookLM to study, start with one exam topic and add the readings and notes that cover it. Open **Studio**, customize a short flashcard deck and answer the cards from memory. Then take a quiz that puts the same ideas into new situations. For each mistake, look up the relevant passage and write your own correction.

Google has [renamed NotebookLM to Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/). If the name on your screen has changed, you can follow the same study routine in the standalone product.

## What the Question Really Means

A long reading can feel familiar after two passes. The hard part comes when the question changes. You might recognize the definitions of mean and median on a slide and still hesitate when an exam asks which number best represents a typical rent.

A useful notebook gives you a place to practice that decision. Start by writing the sentence you want to be able to say by the end of the session. For a statistics class, try “I can explain how one unusually high value changes the mean and median of a small group.”

That sentence gives you a way to judge every generated item. A flashcard asking who wrote the textbook does little for this goal. A question that changes one number and asks you to predict the effect is worth keeping.

The same approach works outside mathematics. In a history course, the goal might be to compare two accounts of an event and point to evidence for each interpretation. For a language class, it could be choosing the right tense in a new sentence.

## How It Works

### Pick a format that matches the task

The [Google guide to flashcards and quizzes](https://support.google.com/gemininotebook/answer/16958963) explains how to customize a study aid before generating it. You can set a difficulty and describe the focus. The notebook uses your selected material to make questions. The quality of that material matters, especially when a topic has different definitions across courses.

| If you are trying to do this | Start here | Check your progress by doing this |
| --- | --- | --- |
| Recall a term | Flashcards | Say the definition before revealing it |
| Choose between two rules | A quiz with short scenarios | Explain why the other rule fits less well |
| Connect several lectures | A learning overview | Draw the connections from memory |
| Find a gap in your understanding | Chat about a missed answer | Locate the relevant line in the reading |

Google also describes [new study options](https://blog.google/innovation-and-ai/products/gemini-notebook/three-tips-study-gemini-notebook/), including short answer, multiple selection and fill in the blank questions. An Interactive Learning Overview in Reports can combine summaries and study aids across a larger collection. If your notebook offers these formats, choose one that resembles the actual exam.

A short video overview may help you get oriented when a diagram or concept is unfamiliar. Follow it with a question on paper. That second step tells you which part of the explanation you can reproduce.

## Practical Steps

### Minutes 1 to 5. Build a small source set

Create a notebook for one unit or open an existing course notebook. Add the relevant lecture notes and assigned reading you have permission to use. Give each source a name you will recognize later, such as “Week 4 lecture” or “Practice sheet with solutions.”

Ask the notebook to identify where each source discusses the mean, median and unusually high observations. Open the passages. Check whether tables have their labels and whether a scanned formula has lost a symbol. Fix a poor source before generating a deck from it.

### Minutes 6 to 12. Make a deck you can finish

In Studio, use the pencil beside Flashcards. Start with medium difficulty and a small set. Try this instruction.

> Focus on mean and median for lists with an odd number of observations. Ask one thing per card. Include how to find the middle value, when sorting matters and what happens when the largest value increases. Use only rules covered in the assigned reading.

Before revealing a card, say the answer out loud or write it down. If you knew the idea but missed an important condition, mark it missed. A card that asks for the middle observation requires you to remember to sort the list.

Use **Explain** for a card that surprised you. Compare the explanation with the reading. If the card is ambiguous, remove it or record a clearer version in your own notes.

### Minutes 13 to 20. Try a problem without hints

Take five monthly rents of 600, 650, 700, 750 and 800 in the same currency. Work out the mean and median before you read further. Now imagine the last rent changes to 1,800. Predict what will happen to each measure before calculating again.

The original sum is 3,500. Dividing by five gives 700, which is also the middle value. The new sum is 4,500, so the mean rises to 900. The third number in the sorted list stays at 700. One change raised the mean by 200 and left the median alone.

Now choose Quizzes in Studio. Ask for a similar decision in a different setting.

> Give me questions about delivery times and one unusually long delay. Ask me to choose a useful summary for a typical customer and explain what information that choice leaves out. Include a case where the total time matters.

For the typical delivery, you might choose a median that resists the extreme delay. For staffing, the total hours spent can matter a great deal. In that case, knowing the mean and the number of deliveries lets you recover the total. The decision depends on what someone needs to know.

### Minutes 21 to 26. Keep an error log

Write one row per mistake. Include what you did, why it seemed right and how you will check it next time.

| My answer | What went wrong | Next check |
| --- | --- | --- |
| The new median is 900 | I divided the sum by five | Sort and find the middle position |
| Always report the median | I ignored the request for total time | Underline what the question asks for |
| Both values increase | I assumed every number moved | Circle the observation that changed |

Use the notebook's feedback to suggest another question for each mistake. Keep any useful explanation short enough to fit beside your own correction.

### Minutes 27 to 30. Close the notebook

Write five new values in a different order. Increase the largest one by 50. Explain why the mean rises by 10 and why the median in this example remains where it was. Then change a value in the middle and see if your explanation still holds.

The next time you open the deck, review only the cards you missed. Follow that with an unfamiliar example so you can tell whether you remember the reasoning or simply recognize a card.

## Common Problems

### The questions are too easy

Look at the verbs in your prompt. “List” and “define” encourage recall. Try “choose,” “compare” or “explain the mistake.” Give a concrete audience and ask for a reasoned choice. Raising the difficulty alone may produce obscure details outside your goal.

### The notebook disagrees with the teacher

Check whether you mixed two sets of conventions or uploaded an older syllabus. Ask for the passages supporting each answer and read the surrounding paragraph. If a conflict remains, bring both passages and your calculation to the teacher.

### The shared notebook has no creation controls

Check your access level. Google requires editing rights to generate or delete these study aids. If a teacher shared a notebook for viewing, ask what materials you can use in a separate practice notebook.

## What Does Not Work

Collecting twenty summaries can fill an evening without giving you a chance to answer anything. Stop after one useful overview and attempt a question. Similarly, repeating a quiz until you remember which option appears second can produce a score that overstates your understanding.

A useful final check is to explain the answer to a classmate who changes one detail. If the explanation falls apart, you have found a precise target for your next session.

## Safety and Limitations

Follow the course rules for AI use. Keep restricted exam papers, private student records and recordings you lack permission to share out of the notebook. Check who can open a shared notebook before adding personal notes.

Generated questions can contain errors or leave out an exception. Verify calculations independently and use the official syllabus to check coverage. A deck built from two lectures cannot tell you what the instructor covered in a third lecture you missed.

## Key Takeaways

- Build the session around one thing you need to do on the exam.
- Use cards to recall a rule and a fresh quiz question to apply it.
- Track why you missed an answer and check the correction in the assigned reading.

## Related Reading

- [What Does NotebookLM Do? A Guide to Using Your Own Sources](/articles/what-does-notebooklm-do/)
- [How to Connect NotebookLM to Gemini and Check Your Sources](/articles/connect-notebooklm-to-gemini/)

## FAQ

### Is NotebookLM now called Gemini Notebook?

Yes. Google renamed the standalone product Gemini Notebook. You may see the new name when you open a notebook or look up instructions for a feature you first used in NotebookLM.

### How many sources should I add for one study session?

Try a course objective, one assigned reading and your own notes. Add another source when you can name a specific gap, such as a missing worked example.

### Where do I make flashcards?

Open Studio and choose Flashcards. Use the pencil to customize the difficulty and focus. You need edit access to generate a deck in a shared notebook.

### Can I practice just the cards I got wrong?

Mark difficult cards as missed during the session. At the end choose Only cards you missed. Try them in a different order and explain your answer before turning each card over.

### Can I download the cards?

Google lists a CSV download in the flashcard controls. Publisher restrictions can limit downloads when a notebook uses a Play Books ebook. Check the controls for your particular deck.

### How do I know when to move on?

Try an unfamiliar question without the notebook open. Move on when you can explain the rule, apply it and identify a case where a different rule would be appropriate.
