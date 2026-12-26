---
title: "How to test an API for broken access control"
date: 2026-12-26 12:00:00 +0530
topic: API Security
tags: [access control, IDOR, testing, Burp Suite]
description: "Send one request as four different people. The replies show who can reach data that isn’t theirs."
cover: /assets/cyber/post-7.webp
image: /assets/cyber/post-7.webp
minutes: 4
---

Alice opens her invoice at `/api/invoices/1001`. Bob signs in with his own account and asks for the same address. If the API sends him Alice’s invoice, it has a broken access control problem.

This particular kind is often called IDOR, short for insecure direct object reference. Finding it doesn’t take a clever payload. It takes two accounts and a clear idea of who should see what.

Only test systems you own or have written permission to test. The examples here use a practice API that runs on your own computer.

## Write down who should have access

Start with the rules, before sending anything. For a small billing app, they might look like this:

- Alice and an admin can read Alice’s invoice.
- Only an admin can list all users.
- Alice and an admin can edit Alice’s profile.

Without this list, a reply is hard to judge. An admin reading Alice’s invoice may be exactly what the business wants. Bob reading it is not.

You need at least two ordinary accounts, one account with more access, and a request with no login at all.

## Send the owner’s request first

For a request that reads data, begin with Alice. If her own request fails, stop there. The invoice may have been deleted or her token may have expired, and a refusal for Bob would prove nothing.

Once Alice’s request works, repeat it as everyone else. Change only the login details. Keep the address and the body the same.

For a request that changes data, reverse the order. Try the people who should be refused first, so that Alice’s own change can’t hide what happened. Use test records that you can afford to lose.

## Don’t trust the status code alone

Some APIs refuse access but still answer with `200 OK`:

~~~json
{"error": "you cannot view this order"}
~~~

A test that looks only at the status would report this as a problem. Look for a piece of private data instead, such as Alice’s email address. If Bob’s reply contains it, he really did get in.

The opposite mistake is possible too. A `500` error doesn’t show that access was refused, so mark it for a closer look.

## Try it on a practice API

[roleprobe](https://github.com/suhagaryan/roleprobe) is a small Python tool on my GitHub that follows these steps. It includes an API with four planted bugs. You need Python 3.10 or later.

~~~bash
git clone https://github.com/suhagaryan/roleprobe
cd roleprobe
python3 demo/vulnerable_api.py
~~~

Leave that running and open a second terminal in the same folder:

~~~bash
python3 -m roleprobe demo/plan.json --allow-writes --html report.html
~~~

The report puts each request in a row and each account in a column.

![Report table. Bob can reach the invoice, the user list, the customer export and Alice’s profile. Alice can reach the admin user list, and the customer export is open without a login.](/cybersecurity-blog/assets/cyber/roleprobe-report.webp)

The four bugs appear as six red cells. The customer export stands out because it works with no login at all. Now look at Alice’s order. Bob got a `200` there, but the private address was missing from his reply, so it counts as a correct refusal.

For your own project, you can save requests from Burp Suite and turn them into a draft plan. The [README](https://github.com/suhagaryan/roleprobe#readme) explains how. Check the access rules in the draft before you run it, because the tool can’t know what your business intended.

## Fix the rule, then test again

The fix belongs on the server. Take the user’s identity from the verified session, then check it against this exact record and action. Hiding a button or using IDs that are hard to guess doesn’t replace that check.

Then send the same requests again. Bob should be refused, and Alice should still get her invoice. That second half matters, because a fix that locks everyone out isn’t finished.

## What this won’t find

This approach covers only the requests you list. An endpoint that you never captured stays untested, and so does a rule that nobody wrote down. Confirm each result by hand before you report it.

For more on the server side, read [Who can read this invoice?](/cybersecurity-blog/api-object-permissions/) or [OWASP’s page on broken object level authorization](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/).
