---
date: '2026-12-26'
category: n8n
featuredImage: /images/monitor-n8n-remotely.webp
featuredImageAlt: Monitoring n8n. Catch a missed run. A white desk clock in the morning light.
title: How to Monitor n8n Remotely and Catch a Missed Run
description: Set up a check outside n8n that spots a missing report even when the server is healthy. Try a tested Python example that catches late and duplicate pings.
tags:
- n8n
- Workflow monitoring
- Python
- Scheduled reports
keyTakeaways:
- Check the destination before sending a success signal.
- Keep the intended run time separate from the time a signal arrives.
- Run the alert check outside the n8n instance it watches.
editorialFormat: flexible
editorialContribution: A tested Python receipt checker catches a missing scheduled delivery hidden by a duplicate and a later success, with six boundary cases.
faqs: []
readingTime: 6 min read
author: Deepak Parmar
---

At 09:34 your uptime monitor is green. Three success messages arrived this morning, exactly as expected. Yet one of the three reports is missing.

Here is how that can happen.

| Report due | Confirmation arrived | What happened |
| --- | --- | --- |
| 09:00 | 09:02 | First report delivered |
| 09:00 | 09:17 | A retry sent the same confirmation again |
| 09:30 | 09:31 | Third report delivered |

The 09:15 report never checked in. Counting messages gives you three. Checking only the newest message tells you the last success was three minutes ago.

To monitor n8n remotely, put a check on another machine or service and give each expected delivery a name that survives retries. For a scheduled report, the simplest name is often the time the report was due. Here is a way to try that idea before connecting anything to your workflow.

## Decide what counts as a delivery

Suppose a workflow writes a sales summary every fifteen minutes. A successful trigger tells you the clock fired. A successful write tells you the destination accepted a request. A read of the saved summary can tell you whether the correct period is actually present.

Pick a condition you can verify. For a report stored as one row per interval, look up the saved row by its reporting period. Confirm the period and any required fields. A zero sales total can be a perfectly good result. An absent row is a different event.

If you can read the destination independently, use those rows as your evidence. That avoids an extra network call from n8n. Otherwise send a small confirmation, often called a heartbeat, to a separate collector after that check passes.

### Where to put the signal in n8n

1. Open the [Schedule Trigger settings](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/). Check the workflow time zone and the instance default. Save and publish the workflow after editing it. A successful manual run says little about the next scheduled one.
2. Carry a stable reporting period through the workflow. For example, a job preparing the report due at 09:00 should keep that label when retried at 09:17. Use the period from the job or source record. Rounding the retry time down to the nearest quarter hour would give you the wrong label.
3. After the destination check, use an [HTTP Request node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/) on the success branch. For a collector you control, select POST and send a small JSON body such as `{"job":"sales","slot":"2026-12-26T09:00:00+00:00"}`. Map the real period into the slot field. The collector records its own arrival time.
4. Keep the receiver outside the failure you want to detect. If the only code checking for silence runs on the same stopped server, it will be silent too.

Use an approved authenticated endpoint. Keep any secret URL or credential out of screenshots and public workflow exports. The receiver needs no customer details or sales figures.

For a job where only the most recent result matters, a service such as [Healthchecks.io](https://healthchecks.io/docs/) can alert on a missing ping. That is a simpler choice for a cache refresh. If every interval must be accounted for, keep a receipt per interval as well.

## Try the missing report example in Python

Save this as `slots.py` and run `python3 slots.py`. It uses the standard library. The example allows four minutes for each report to arrive and starts with the first expected report of the day. All times are UTC.

```python
from datetime import datetime, timedelta

def missing(first, now, receipts):
    # All timestamps are UTC. Each receipt is (scheduled slot, arrival).
    step = timedelta(minutes=15)
    grace = timedelta(minutes=4)
    seen = {slot for slot, arrived in receipts if slot <= arrived <= now}
    gaps = []
    slot = first
    while slot + grace <= now:
        if slot not in seen:
            gaps.append(slot.isoformat())
        slot += step
    return gaps

def t(hm):
    return datetime.fromisoformat("2026-12-26T" + hm + "+00:00")

receipts = [(t("09:00"), t("09:02")),
            (t("09:00"), t("09:17")),
            (t("09:30"), t("09:31"))]
print(missing(t("09:00"), t("09:34"), receipts))
```

The result is `['2026-12-26T09:15:00+00:00']`. Both early receipts refer to 09:00, so the set contains that time just once. The 09:30 receipt can only settle its own report.

**What we checked on December 26, 2026.** We ran this calculation with Python 3.12.16 on Linux x86_64 using synthetic receipts. We tested six cases locally. No n8n installation, hosted monitor or customer account was connected.

| Test input | Observed missing periods |
| --- | --- |
| Original example at 09:18 | None yet |
| Same receipts at 09:19 | 09:15 |
| Same receipts at 09:34 | 09:15 |
| No receipts by 09:34 | 09:00, 09:15 and 09:30 |
| Add a 09:15 receipt arriving at 09:35, check at 09:34 | 09:15 |
| Check again at 09:35 with that late receipt | None outstanding |

That last result answers “What is still missing?” To measure on time delivery, also retain the first arrival for each slot and compare it with the deadline. A late recovery should close the alert without erasing the delay.

## Connect the calculation to your alert channel

Have an independent timer read one job's receipts from a bounded period, convert the two timestamps to aware UTC datetimes and call `missing` once a minute. Align the first expected time to the actual schedule. Keep a record of open alerts by job and slot. Send a notification when a slot first appears and a recovery when it clears. Keep unresolved gaps across midnight when rotating the input window.

Four minutes is an example. Choose a grace period from normal delivery times and the latest moment someone can still act. With a one minute polling interval, an alert may arrive up to roughly another minute after the deadline, plus notification time. Skip planned closures in the expected calendar. A fixed fifteen minute loop is unsuitable for a weekday schedule with holidays.

## When the alert arrives, check these signals in order

| Signal | First place to look |
| --- | --- |
| The remote check cannot reach the instance | Check the monitor's own network path and the n8n service |
| The process responds but readiness fails | Inspect database connectivity and migration status |
| Readiness passes but no execution started | Check publication, time zone and trigger history |
| An execution finished but the receipt is missing | Look for the saved report before repeating the write |
| The report exists and the collector has no receipt | Check the final request and collector logs |

[n8n's monitoring documentation](https://docs.n8n.io/hosting/logging-monitoring/monitoring/) distinguishes the process check at `/healthz` from database readiness at `/healthz/readiness`. Keep these checks on an authorized route. In [queue mode](https://docs.n8n.io/hosting/scaling/queue-mode/), the main process handles timers while workers perform executions. A healthy main process alone cannot confirm that a worker delivered your report.

Keep an [error workflow](https://docs.n8n.io/flow-logic/error-handling/) for failures that n8n can report. A missed schedule may produce no failed execution at all. If several workflows suddenly stop checking in, use the [n8n outage guide](/articles/is-n8n-down/) to narrow the cause before replaying any jobs.
