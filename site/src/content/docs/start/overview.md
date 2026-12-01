---
title: How this course works
description: The goal, the lesson format, and the ground rules.
sidebar:
  order: 1
---

## The goal

Put **Dristi**, a library-management app, live on AWS using a $100 credit, and understand every piece well enough to explain it and redo it alone. Dristi is a Kotlin/Spring Boot backend with the React admin app bundled into the same jar, so the whole app is one process.

Success means you can explain, and redo by yourself, each step of the real deploy: the server, its address and DNS, ports and the firewall, HTTPS, containers, the build pipeline, state and backups, secrets, IAM, and the money.

Out of scope: Kubernetes, Terraform, multi-region, and anything an admin-only launch does not need.

## A lesson

Each lesson is short and gives you **one tangible win**: something you ran and saw work.

1. **Read it through.** The explanation comes first, built from small *bricks*. Each brick rests only on earlier ones (see [the map](../map/)).
2. **Then do it.** A hands-on part at the end: predict in a 🤔 box, run the real command, compare with the output I got when I ran it.
3. **Check yourself.** A few quizzes, then a teach-back in your own words.
4. **Ask.** Anything unclear, ask your teacher (Claude) in the chat. That is part of the lesson, not a detour.

Every claim links to its source. Each lesson names one **primary source** worth reading in full.

## Reference sheets

Lessons are read once. [Reference sheets](../../reference/laptop-vs-server/) are the short version you come back to: commands, ranges, checklists.

## Ground rules

- **This site is public.** No keys, tokens, real IP addresses or server details ever go in it. Examples use the documentation ranges from [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737) or a redacted address like `27.34.x.x`.
- **You run every command on the real deploy.** The point is ownership, not a working server you can't explain.
- **Money first.** A budget alarm goes on in lesson 3, before anything is rented in lesson 4.
