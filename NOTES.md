# Notes (teacher's scratchpad)

## How Hari wants to be taught
- Matt Pocock's `teach` method (installed in `.claude/skills/teach/`): short lessons, one tangible win each, cited sources, quizzes, retrieval practice.
- **Read first, then do** (2026-12-01): each lesson is read through, with the hands-on part after the explanation. This differs from their maths course, which went one step at a time with a question before each step.
- "Teach me only what's needed for our need", in depth from first principles. Ownership is the goal: Hari runs every command on the real deploy.
- At most one analogy per lesson. Real commands with real output (run them first). Quiz options the same length, correct answer in varying positions.
- Communities: yes (r/aws, r/devops), 2026-12-01.

## Where things live
- Lessons: `site/src/content/docs/lessons/NNNN-*.mdx` (the teach method's `./lessons/`). Reference sheets: `site/src/content/docs/reference/`. The site's Quiz/Think/Stepper/ByteStrip components are the `./assets/`.
- Brick map: `site/src/content/docs/start/map.mdx`. Keep it current.
- Think boxes sync to Hari's secret gist "platform-engineering answers" (`gh gist list | grep 'platform-engineering answers'`). Read answers there before grading. Never put the gist id in this repo.

## Hard rules
- Public repo: no keys, tokens, IP addresses (use RFC 5737 / redacted `27.34.x.x`), IPv6 prefixes, or server details.
- Do not edit `~/code/personal/dristi_library` from course threads unless Hari asks.

## Context
- Hari is an Android developer. Their backend-engineering "maths" course already taught process, IP address, `127.0.0.1`, port and listening (maths lesson 2) and Spring Boot. Build on that, but recheck before relying on it.
- Hari's Mac: private address 192.168.1.88 on en0; the ISP gives IPv6 as well as IPv4.

## Working notes
- 2026-12-01: site scaffolded, lesson 1 and reference sheet `laptop-vs-server` written. Next: lesson 2, addresses, ports and DNS.
