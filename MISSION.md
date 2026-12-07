# Mission: Platform engineering for Dristi

## Why
Put Dristi (the library-management app: a Kotlin/Spring Boot backend with the React admin app bundled in the jar) live on AWS using the $100 credit, and own it. In Hari's words: "i don't wanna delegate all this to ai and not understand a thing. teach me only whats needed for our need", taught in depth from first principles.

## Success looks like
- Hari can explain, and redo alone, each step of the real Dristi deploy:
  - the server (a rented computer) and why a laptop is not one
  - addresses, ports and DNS
  - firewall rules (security groups) and how to get a shell on the server
  - HTTPS: certificates and a reverse proxy
  - containers: images and compose
  - the build pipeline: CI and a registry
  - state and backups, including a real restore
  - config and secrets
  - IAM
  - money: what each piece costs, and a budget alarm
- Dristi is live on AWS, and Hari can debug it from a written runbook.

## Constraints
- Budget: the $100 AWS credit. On the AWS free plan the account closes after six months or when credit runs out; going live needs a decision on the paid plan (lesson 13).
- Only what Dristi's admin-only launch needs.
- Lessons are read first, then done (confirmed 2026-12-01).
- No keys, tokens, IP addresses or server details in the public course repo.

## Out of scope
- Kubernetes, Terraform, multi-region.
- Anything Dristi's admin-only launch does not need.

# Next mission (draft, 2026-12-07): platform engineering, junior to senior

Hari finished reading the Dristi course end to end and asked for the full path: "if we had to learn platform engineering and grow within it from junior to mid to senior, what'd be the map, books, resources, videos, blogs ... prep a course plan ... platform from first principles", like the backend course.

- Draft plan v0.1 on the site under "Junior to senior (draft)": `site/src/content/docs/road/` (ladder, plan, library).
- 96 sessions, 4 parts, 14 phases with gates; flagship = grow Dristi's one server into a small internal platform (OpenTofu, self-built Kubernetes, Argo CD, observability, SLOs, OIDC/no static keys, policies, golden path, portal, cost).
- Locks as v1.0 after Hari answers the six open questions at the end of the plan page.
