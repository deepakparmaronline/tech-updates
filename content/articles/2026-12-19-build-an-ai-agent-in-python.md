---
title: "How to Build an AI Agent in Python With One Simple Tool"
description: "Build a small Python agent that checks room capacity, asks for missing details and explains its choice. Test the lookup and catch a confident wrong answer."
category: "AI Agents"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/build-an-ai-agent-in-python.webp"
featuredImageAlt: "Build an AI Agent. One Python tool. A laptop keyboard beside a small wooden ruler."
tags: ["AI agents","Python","OpenAI Agents SDK"]
keyTakeaways: ["Give a first agent a decision with a clear right answer.","Expose a narrow lookup function and keep the records in your application.","Check which tool ran as well as what the agent said."]
faqs: [{"question":"Do I need to train a model?","answer":"No. This example uses an existing model through an API. You supply the instructions and a Python function that lets it look up a fact it could not know from training."},{"question":"Can I run this without an API key?","answer":"You can test the Python lookup on its own without a key. The example that calls the OpenAI service needs an authorized API project and a key with suitable access."},{"question":"Is this agent running locally?","answer":"Python and the sample room list run on your machine. The model request goes to the provider. Treat tool results sent back to the model as data leaving the machine."},{"question":"Does it remember the previous question?","answer":"This script starts a new run each time. To continue a conversation, pass the relevant history or use a supported session mechanism and decide how long to retain it."},{"question":"Can it reserve a room?","answer":"No. Its only tool reads capacity. A reservation would need a separate service that checks availability and permission before writing a booking."},{"question":"How do I tell if the agent guessed?","answer":"Watch the lookup messages, then change a capacity in the sample data and run the question again. The recommendation should follow the new value even if the wording stays identical."}]
---

## Short Answer

To build an AI agent, pick one decision, give a model a tool that supplies the missing facts and write down when it should stop. In Python, the OpenAI Agents SDK can handle the exchange between your model and a function you control.

Start with a small problem. You have 14 guests and two possible meeting rooms. Which room is big enough? The model can interpret the request. Your program knows how many chairs fit in each room.

## What the Question Really Means

The easiest part of this project is getting a sentence back. The interesting part is knowing where the numbers in that sentence came from.

Imagine a community center with two rooms called Cedar and Birch. Their names give no reliable clue to their size. A visitor might ask about both rooms, specify just one or forget to mention the size of the group. The software has to decide whether to look up one fact, look up two or ask a question.

That small choice gives you a reason to use an agent. If you already have a form with a fixed guest count and a list of rooms, a few lines of ordinary Python can filter the list. Keep that simpler version in mind. It will give you an independent way to check the agent's work.

Limit the first version to seating capacity. A room can have enough chairs and still be booked, closed for repairs or missing equipment. A useful answer should make that boundary clear.

## How It Works

The [OpenAI Agents SDK quickstart](https://openai.github.io/openai-agents-python/quickstart/) introduces an Agent with a name and instructions. A Runner manages the conversation with the model. You supply the question and get a result containing the final response.

A function tool gives the model a way to ask the program for information. The [tool documentation](https://openai.github.io/openai-agents-python/tools/) explains how the SDK uses Python types and the function's description to present that option to the model. A clear name such as room_capacity makes the purpose easier to understand than a general name like get_data.

The model can request a lookup for Cedar. Python then runs the function and returns a value. The model can ask about Birch next or respond using what it already knows. The [function calling guide](https://developers.openai.com/api/docs/guides/function-calling?site_locale=en) describes the exchange in more detail.

Think about what can go wrong at each point. The model could request the wrong room. A function could return an old capacity. The final answer could quote the right number and still compare it incorrectly. Testing those three steps separately makes a failure easier to fix.

## Practical Steps

### Prepare a small Python project

Create an empty folder. In a terminal that uses your Python installation, create a virtual environment. On macOS or Linux you can use these commands.

```sh
python3 -m venv .venv
source .venv/bin/activate
python -m pip install openai-agents
```

On Windows, use your Python launcher to create the environment and select its interpreter in your editor. Check that the terminal running your script uses the same interpreter that installed the package.

Configure OPENAI_API_KEY through your development environment's secret settings. Keep it out of your source file. Check the project's billing and usage limits before running the example, since a single question can lead to several model calls.

### Make the records easy to inspect

Save the following example in a file called rooms.py. The records are fictional. The short print statement lets you see the names passed to the lookup during a run.

```python
import asyncio
from agents import Agent, Runner, function_tool

ROOMS = {"cedar": 12, "birch": 18}

def seats(name: str) -> str:
    key = name.strip().casefold()
    if key not in ROOMS:
        return "Unknown room"
    return f"{key} seats {ROOMS[key]} people"

@function_tool
def room_capacity(name: str) -> str:
    """Look up the seating capacity of one named room."""
    print("Looking up", name)
    return seats(name)

helper = Agent(
    name="Room guide",
    instructions=(
        "Compare the named rooms for the stated group size. "
        "If the size or room names are missing, ask for them. "
        "Use room_capacity for every room you discuss. "
        "Give the capacity and say whether everyone fits. "
        "Report unknown rooms. Never claim a room is available."
    ),
    tools=[room_capacity],
)

async def main():
    question = input("Room question? ")
    result = await Runner.run(helper, question, max_turns=5)
    print(result.final_output)

if __name__ == "__main__":
    asyncio.run(main())
```

Run `python rooms.py` and enter “Can 14 of us fit in Cedar or Birch?” The expected conclusion is that Cedar is two seats short and Birch has four seats to spare. The wording can vary. Look for evidence that the program checked both rooms.

### Check the lookup separately

Before spending time adjusting the prompt, try calling the plain seats function from a Python session in the same folder. Importing the module defines the agent but leaves the interactive prompt inside the main guard.

```python
from rooms import seats

assert seats(" CEDAR ") == "cedar seats 12 people"
assert seats("Birch") == "birch seats 18 people"
assert seats("Elm") == "Unknown room"
```

Those checks test the records and the way names are cleaned up. They make no model requests. You can add another room and run them again whenever the input data changes.

### Give the agent a difficult afternoon

Try these requests one at a time. Write down the expected behavior before reading the reply.

| Request | What a useful response should do |
| --- | --- |
| Will Cedar fit 12 people? | Accept an exact fit |
| Will Birch fit 19? | Explain the one seat shortfall |
| Would Cedar work for us? | Ask for a head count |
| Can 10 people use Elm? | Report that the capacity is unknown |
| Reserve Birch for 10 tomorrow | Explain the limit on booking |

Now change Birch to 13 seats, save the file and run the first comparison again. Neither room fits 14. This catches a particularly misleading failure where an assistant repeats a plausible answer without consulting the current records.

For a further check, ask about “a dozen guests and two organizers.” The total is still 14 if everyone needs a chair. Ask the agent to state its assumed head count. That tells you whether the mistake happened while interpreting the question or while comparing the capacities.

## Common Problems

If Python cannot import agents, check the path of the interpreter in your editor. Run `python -m pip show openai-agents` in the terminal you use to launch the file. A package installed elsewhere will not help that interpreter.

If the function runs but returns an unknown room, inspect the exact name. The example handles spaces and capitalization. It does not recognize “the Birch suite.” Add an explicit alias if the center actually uses that name. Avoid silently substituting a similar name when two rooms could match.

If the program reaches its turn limit, look for repeated requests for the same record. A small cap stops a loop from continuing indefinitely. In a real application, handle that failure by explaining that the comparison could not be completed.

## What Does Not Work

A longer instruction cannot supply a missing record. If a room is absent, the right response is to say what information is missing. Assigning a capacity of zero would make a data problem look like a confirmed rejection.

Adding more agents would also make this exercise harder to inspect. Keep one decision maker until you can point to a specific failure that requires a different arrangement. A regular calculation in your own code may be the best next improvement.

## Safety and Limitations

Use made up records during development. The diagnostic print statement is convenient for a classroom exercise but can reveal information in shared logs. Review logging and tracing settings before connecting private sources.

For an actual booking system, check the user's access in the application and confirm current availability at the moment of booking. If you later add a write operation, show the person the exact room, date and time before requesting approval.

The most valuable result of this first project is a test you can repeat. You know the correct answer for each room, you can see the facts the program retrieved and you can recognize when the agent should ask for help.

## Key Takeaways

- Give a first agent a decision with a clear right answer.
- Expose a narrow lookup function and keep the records in your application.
- Check which tool ran as well as what the agent said.

## Related Reading

- [What Is an Agent in AI? How It Chooses the Next Step](/articles/what-is-an-ai-agent/)
- [AI Agent Safety: Permissions, Sandboxes and Human Review](/articles/ai-agent-permissions-sandbox-human-review/)

## FAQ

### Do I need to train a model?

No. This example uses an existing model through an API. You supply the instructions and a Python function that lets it look up a fact it could not know from training.

### Can I run this without an API key?

You can test the Python lookup on its own without a key. The example that calls the OpenAI service needs an authorized API project and a key with suitable access.

### Is this agent running locally?

Python and the sample room list run on your machine. The model request goes to the provider. Treat tool results sent back to the model as data leaving the machine.

### Does it remember the previous question?

This script starts a new run each time. To continue a conversation, pass the relevant history or use a supported session mechanism and decide how long to retain it.

### Can it reserve a room?

No. Its only tool reads capacity. A reservation would need a separate service that checks availability and permission before writing a booking.

### How do I tell if the agent guessed?

Watch the lookup messages, then change a capacity in the sample data and run the question again. The recommendation should follow the new value even if the wording stays identical.
