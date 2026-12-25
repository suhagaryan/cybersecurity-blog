---
title: "What should happen when you log out?"
date: 2026-12-25 14:00:00 +0530
topic: Web Security
tags: [sessions, cookies, authentication]
description: "A login screen can hide a session that’s still valid. Here’s how to make logout stick on the server."
cover: /assets/cyber/post-1.webp
image: /assets/cyber/post-1.webp
minutes: 2
---

A student signs out of a portal on a library computer. The login screen appears. A moment later, the next person presses Back and sees the student’s results. Did logout fail?

There are two different questions here. Can the browser still display a copy of the results? And will the server still return private data for the old session? The fixes live in different places.

## End the session at the server

Consider an application that stores session records in a database. A browser cookie holds a random ID, and the server looks up the record on each request. Signing out should revoke that record. Deleting the cookie alone only changes the browser that received the deletion.

A small session service can express the rule in a few lines. This example assumes the framework has already authenticated the request and checked its CSRF token.

~~~python
def sign_out(session, response):
    sessions.revoke(session.id)
    response.delete_cookie("sid", path="/")
    response.headers["Cache-Control"] = "no-store"
    return response
~~~

Match the original cookie’s path and domain when expiring it. If revocation fails, the application needs a failure path. A cheerful success message would be misleading.

## Think about the second tab

A tab that was already open may still show data it received earlier. On sensitive pages, set an appropriate cache policy on the **private response itself**. Setting it only on the sign-out response leaves the earlier page untouched. Consider clearing local state across tabs and rechecking the session when a page becomes active again.

## Decide how far logout reaches

Signing out of this browser and signing out of every device are separate promises. Label the button accordingly. For an all-device option, include other sessions and any credentials that could renew them.

My acceptance criterion for a server-side session is simple. After logout succeeds, the old session can neither read another private page nor renew itself. The browser’s history is a separate privacy check.

[OWASP’s session management guide](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) covers expiration, logout and browser storage in more detail.
