---
title: "Useful security logs without the secrets"
date: 2026-12-25 11:00:00 +0530
topic: API Security
tags: [logs, monitoring, incident response]
description: "How to record a failed request so the next person can investigate it without seeing a password or token."
cover: /assets/cyber/post-4.webp
image: /assets/cyber/post-4.webp
minutes: 2
---

An API returns an unexpected permission error. Someone on the team suggests logging the whole request for a day. That would capture the information needed for debugging, along with every access token and customer detail that happened to arrive.

A better starting point is the question the log needs to answer. Which operation failed, when did it happen, and which rule denied it?

## Choose fields before the incident

For a fictional invoice service, I would start with a small event like this.

~~~json
{
  "event": "invoice.read",
  "request_id": "req_example_32",
  "actor_ref": "u_example_7",
  "result": "denied",
  "reason": "membership_required"
}
~~~

The logging service adds a timestamp and service name. A request ID lets an engineer follow the same operation across components. The actor reference is a controlled internal identifier. Treat even that value as sensitive if it can be linked back to a person.

## Keep secrets out at the source

Define a list of permitted fields for each event. Leave out raw cookies, authorisation headers, passwords, full request bodies and database connection strings. A redaction filter can help catch accidents, but it has to recognise every new way a secret might be represented.

Error messages deserve the same attention. An exception from another service can carry an entire response body. Map it to a short reason code before recording it.

## Make a small automated check

In a local test fixture, place a clearly fictional marker in a field that should never be logged. Trigger a routine validation error and assert that the captured log contains a request ID and reason code, with no trace of the marker.

Finally, decide who gets to read these events and how long the team needs them. A useful log has an audience and a deletion date.

See the [OWASP logging guide](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) for more examples of fields to exclude.
