---
title: "Who can read this invoice? A guide to API permissions"
date: 2026-12-25 13:00:00 +0530
topic: API Security
tags: [authorization, access control, BOLA]
description: "A valid login tells an API who made the request. One more check decides which invoice they can see."
cover: /assets/cyber/post-2.webp
image: /assets/cyber/post-2.webp
minutes: 2
---

Imagine a billing app with two customers. Both can log in. Both have the role “customer”. Only one is entitled to see invoice 42.

A role check alone gives the same answer for both people. The missing information is the relationship between the person and the invoice. This is where object-level authorisation comes in.

## Write the rule in plain English

Start with a narrow policy for a fictional store. A customer can read invoices attached to their own billing account. Within that account, only a billing manager can issue a refund.

That gives us three pieces of information to carry through the code.

- **Who** is making the request? Take their identity from the verified session.
- **Which resource** is involved? Look up the invoice in the accounts this person can access.
- **What action** are they asking to perform? Reading a record and issuing a refund need different decisions.

## Keep the query inside the account

For a simplified single-account store, the database query can express the first part of that policy directly.

~~~sql
SELECT invoice_number, total, due_date
FROM invoices
WHERE id = :invoice_id
  AND account_id = :verified_account_id;
~~~

The server supplies the account ID from trusted membership data. The database driver binds both parameters. If there is no matching record, return an appropriate error without revealing another account’s details.

## Write down the cases that must stay true

A tiny set of fixtures makes the policy easier to review. Give two test accounts their own invoices. Each account should read its own, neither should read the other’s, and a reader should never be able to issue a refund. Run those assertions against the permission layer during the build.

One easy detail to miss is the PDF export. If the app can render an invoice in multiple formats, each path needs the same access decision.

[OWASP’s authorisation guide](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) explains how to keep those checks consistent.
