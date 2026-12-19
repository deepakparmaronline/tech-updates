---
title: "WebSocket Alternatives for Live Updates in Browser Apps"
description: "Compare server sent events and HTTP polling for a browser dashboard. Estimate request volume, handle dropped connections and decide when to keep WebSockets."
category: "Alternatives"
author: "Tech Updates"
date: "2026-12-19"
readingTime: "9 min read"
featuredImage: "/images/websocket-alternatives.webp"
featuredImageAlt: "WebSocket Alternatives. Polling or server events. A small white network switch with two blue cables."
tags: ["WebSocket","EventSource","Fetch API"]
keyTakeaways: ["Use EventSource when a server sends a continuing stream of text updates.","Use polling when the latest status matters more than every intermediate change.","Measure recovery after a connection drops before replacing a working WebSocket."]
faqs: [{"question":"Can I use server sent events for a chat app?","answer":"Yes, if the browser sends messages through separate HTTP requests and receives updates through an event stream. Frequent activity in both directions can make a single WebSocket easier to manage."},{"question":"Does polling need a library?","answer":"No. A browser can request a status endpoint with fetch and schedule another check when that request finishes. Your application still needs to handle errors and decide when to stop."},{"question":"Does EventSource reconnect by itself?","answer":"Browsers normally try to reconnect after a dropped connection. Your server needs a way to supply missed changes or a current snapshot if the client needs to catch up."},{"question":"Which alternative costs less?","answer":"Estimate the number of requests, duration of open connections, bytes transferred and database work. Apply the prices from your own host. A quiet stream can cost more than occasional requests on some plans."},{"question":"Can EventSource send binary data directly?","answer":"Its event stream is text. For a file download, consider sending a short notice about availability and retrieving the actual file through a separate authorized request."},{"question":"When should I keep WebSockets?","answer":"Keep them when both sides frequently send information over one connection and your existing implementation handles reconnection, slow clients and access checks well. Measure a specific problem before migrating."}]
---

## Quick Answer

For live updates in a browser, the two most useful alternatives to WebSocket are server sent events through EventSource and HTTP polling through fetch. Use EventSource for a continuing feed from the server. Use polling for occasional status checks where a short delay is acceptable.

Consider an app that generates a report. A user clicks once, waits a minute and downloads a file. The browser can submit a normal request and then watch progress. Keeping a channel open for constant traffic in both directions may add little to that experience.

## How We Chose These Alternatives

This comparison covers browser applications with a server you can change. It focuses on two approaches available through standard browser APIs. Neither requires a subscription to a particular messaging vendor. Your hosting bill still depends on requests, connection time, data transfer and the work your backend performs.

Three questions help narrow the choice. Who sends most of the messages? How long can the screen show an old value? What should happen if a laptop goes to sleep during the task?

The last question can change the answer completely. A report page can usually skip straight from 30 percent to complete after a break. A running log may need to display each line written while the user was away. Both pages show progress, yet their recovery requirements differ.

We use [MDN's description of the WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API) as the starting point. It supports sending and receiving data over a connection. The standard interface also leaves developers responsible for handling messages that arrive faster than the application can process them. A change in transport should address a concrete need such as simpler recovery or less unnecessary traffic.

## Best Alternatives

### EventSource for a stream of changes

A dashboard that receives updates whenever a job changes state is a good candidate for [EventSource](https://developer.mozilla.org/en-US/docs/Web/API/EventSource). The browser opens an HTTP connection. The server responds with a stream of text events using the content type `text/event-stream`.

A progress message could look like this on the wire. An empty line after the data ends the event.

```text
id: 42
event: progress
data: {"job":"r17","percent":65}

```

The browser listens for the named event. In this small example the page has a progress element with an ID of report. The server sends a separate complete event after the file is ready.

```js
const bar = document.querySelector("#report")
const stream = new EventSource("/reports/r17/events")

stream.addEventListener("progress", event => {
  const update = JSON.parse(event.data)
  bar.value = update.percent
})

stream.addEventListener("complete", () => {
  bar.value = 100
  stream.close()
})
```

The [MDN guide to event streams](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) describes event names, IDs and reconnection. An identifier gives the server a point from which to resume if you keep earlier events. The browser cannot recreate records that the server discarded.

The main advantage is that the server can send an update as soon as something happens. The main constraint is the direction of communication. A cancel button needs another route, commonly a separate HTTP request. That arrangement can be quite natural for an app where users spend most of their time watching.

Check your hosting service before moving. A gateway may buffer output or close quiet requests. A stream that works on a laptop can arrive as one large block in production. Test with events spaced several seconds apart and record when the browser receives each one.

### HTTP polling for the latest state

Polling suits a report that changes only a few times. The browser asks for the current state, waits and checks again. Each request can use the same authorization and response format as an ordinary detail page.

The [Fetch API guide](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) explains an important detail. An HTTP error response can still produce a Response object. Check its status before treating the body as a successful update.

```js
async function checkReport() {
  const response = await fetch("/reports/r17", { cache: "no-store" })
  if (!response.ok) throw new Error(String(response.status))
  const report = await response.json()
  document.querySelector("#status").textContent = report.state
  if (["queued", "running"].includes(report.state)) {
    setTimeout(() => checkReport().catch(showError), 5000)
  }
}

function showError() {
  document.querySelector("#status").textContent = "Check again later"
}

checkReport().catch(showError)
```

This example stops after an error. A production version could offer a retry button or a limited number of automatic retries that respect the server's guidance. Store the timer handle if the user can navigate away inside the same app.

Scheduling the next check after the previous response avoids a pile of overlapping requests when the server slows down. It also means the actual interval includes the response time. Allow for that delay when deciding how current the screen needs to be.

A variant called long polling lets the server hold a request until an update arrives or a timeout expires. The browser starts another request after the response. Consider it when your existing backend can wait efficiently but the path to the browser cannot reliably stream individual events.

## Comparison Table

| Decision | EventSource | Periodic polling | WebSocket |
| --- | --- | --- | --- |
| Common use | Progress feed or live log | Occasional job status | Collaborative editing |
| Client sends a command | Separate request | Separate request | Same connection possible |
| Quiet periods | Connection stays open | Checks continue until stopped | Connection usually stays open |
| Recovery | Reconnect and resume or refresh | Request current state | Application defines the recovery exchange |
| Main cost to model | Open streams and delivery | Requests and repeated reads | Connections and messages |
| First migration test | Buffering through the actual host | Delay and request volume | Existing behavior under load |

## How to Choose

### Estimate the traffic before writing a new service

Imagine 300 people have the same dashboard open. Each browser polls once every five seconds. Ignoring response time, that works out to about 60 requests a second or 216,000 in an hour. If the data changes twice an hour, almost all of those checks return familiar information.

With a stream, the server might keep 300 connections open and deliver two updates to each, for 600 update deliveries. That estimate excludes opening requests, connection maintenance, retries and any initial snapshot. It describes traffic patterns rather than a guaranteed cost saving.

Now change the example. Only three people check a report each morning. They usually close the page after a minute. The simpler status endpoint may be worth keeping even if a stream would remove a handful of requests.

Include the database in the estimate. If each status request runs an expensive calculation, storing the latest result when the job changes can reduce load considerably. Measure that change before replacing the entire delivery mechanism.

### Move one screen at a time

Start by giving every job a stable identifier and a current state that a client can request independently. Include a version number if old updates must never replace newer ones. Keep that status endpoint available during migration.

Run the new approach on a test dashboard. Start a job, disconnect the browser briefly, finish the job and reconnect. Verify that the page reaches the correct final state without requiring another job to start. Check that the download link points to the expected report.

Repeat the exercise with two tabs. Close one and watch whether the other continues to receive updates. Then close both and check that unnecessary work ends. A browser that quietly keeps polling after the user leaves can undo the savings of an otherwise sensible design.

## What to Avoid

Avoid converting every message into a growing list of events when the user only needs a single current number. A snapshot is often easier to understand and recover. For a log where missing lines matter, define retention and replay before relying on automatic reconnection.

Keep access checks on every report endpoint. A job identifier tells the server which report to retrieve. It does not establish who can read it. Review access again when a connection resumes.

Finally, watch the language on the screen. When a connection drops at 65 percent, the last value might be correct but old. Show when it was confirmed and whether the page is trying to reconnect. Users should be able to tell a stalled report from a stalled display.

## Key Takeaways

- Use EventSource when a server sends a continuing stream of text updates.
- Use polling when the latest status matters more than every intermediate change.
- Measure recovery after a connection drops before replacing a working WebSocket.

## Related Reading

- [gRPC Alternatives: 4 Options for Modern API Design](/grpc-alternatives/)
- [Best REST API Alternatives: GraphQL, gRPC and Other Options](/rest-api-alternatives/)

## FAQ

### Can I use server sent events for a chat app?

Yes, if the browser sends messages through separate HTTP requests and receives updates through an event stream. Frequent activity in both directions can make a single WebSocket easier to manage.

### Does polling need a library?

No. A browser can request a status endpoint with fetch and schedule another check when that request finishes. Your application still needs to handle errors and decide when to stop.

### Does EventSource reconnect by itself?

Browsers normally try to reconnect after a dropped connection. Your server needs a way to supply missed changes or a current snapshot if the client needs to catch up.

### Which alternative costs less?

Estimate the number of requests, duration of open connections, bytes transferred and database work. Apply the prices from your own host. A quiet stream can cost more than occasional requests on some plans.

### Can EventSource send binary data directly?

Its event stream is text. For a file download, consider sending a short notice about availability and retrieving the actual file through a separate authorized request.

### When should I keep WebSockets?

Keep them when both sides frequently send information over one connection and your existing implementation handles reconnection, slow clients and access checks well. Measure a specific problem before migrating.
