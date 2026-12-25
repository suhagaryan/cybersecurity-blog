---
title: "What a CORS error actually means"
date: 2026-12-25 10:00:00 +0530
topic: Web Security
tags: [cors, browser, http, javascript]
description: "Why the browser can block a response even when the server has already received the request."
cover: /assets/cyber/post-5.webp
image: /assets/cyber/post-5.webp
minutes: 2
---

Your frontend shows a red CORS error. The API log shows a successful response. Both can be right.

The browser is answering a particular question. Can JavaScript running on this origin read the response from that other origin? The server is answering a different one. Did it receive and process the request?

## Start with an origin

An origin is the combination of scheme, host and port. A dashboard on `https://app.example` and an API on `https://api.example` have different hosts. A script in the dashboard needs the API to permit cross-origin reading.

For a dashboard with a single approved origin, an example response header is enough to illustrate the relationship.

~~~http
Access-Control-Allow-Origin: https://app.example
~~~

This names the site whose JavaScript can read the response, subject to the rest of the browser’s checks. It says nothing about which employee owns a particular record.

## Did the request reach the application?

Some cross-origin requests can be sent immediately. The browser can then withhold access to the response if the required headers are missing. That explains a success in the server log alongside an error in the console.

For other requests the browser first asks the server for permission using an `OPTIONS` request, called a preflight. If that check fails, the browser can stop before sending the intended request.

## Keep three decisions separate

- **CORS** controls when browser scripts may read cross-origin responses.
- **Authorisation** decides whether the caller may perform the action on the resource.
- **CSRF protection** helps ensure that a state-changing request using automatically attached credentials was intended by the user.

When debugging a frontend you own, check whether the failing step was the preflight or the response check. Then compare the configured origins with the dashboard’s actual address. The browser’s console and the API log make much more sense together.

The [MDN CORS guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) explains credentialed requests and preflight behaviour.
