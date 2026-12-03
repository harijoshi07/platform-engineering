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
- 2026-12-01: site scaffolded, lesson 1 and reference sheet `laptop-vs-server` written.
- 2026-12-01: Hari pasted a GitHub token into a Think box; GitHub revoked it. Gist was rebuilt clean; Think.astro now has "Change token" and refuses to sync token-like text.
- 2026-12-01: Hari moved on to lesson 2 before doing lesson 1's hands-on (only a test answer in the gist; Experiment B not reported). Lesson 2 opens with lesson 1 recall. Done later the same day; see learning records 0001–0002.
- 2026-12-01: lesson 2 (addresses, ports, DNS) and reference `addresses-ports-dns` written. Asked whether Hari owns a domain (Think `pe-l2-domain`); the answer shapes lesson 3's money section. Next: lesson 3.
- 2026-12-01: Hari's domain is a DuckDNS subdomain (free, under duckdns.org; they wrote ".com", probably a slip). No domain purchase needed. Keep the exact name out of this public repo.
- 2026-12-01: AWS free plan closes the account at 6 months or when credit runs out (verified). Split old lesson 3 into 3 "Money first" and 4 "Renting a computer"; course is now 13 lessons. Paid-plan decision goes in lesson 13.
- 2026-12-01: lesson 3 written. Hari's console reports are needed for: budget template thresholds (`pe-l3-thresholds`), whether budgets count credits (`pe-l3-credits-counted`). Use them in lesson 4.
- Planned instance: t4g.small (Arm64) in ap-south-1. Images must be arm64 (lessons 7–8). 2 GiB may be tight for JVM + Postgres; measure, resize to t4g.medium if needed.
- 2026-12-02: Hari asked for lesson 4 with lesson 3 barely done (only filler in `pe-l3-bill`; budget unconfirmed; NAT recall unanswered). Lesson 4 starts with a "no budget, no launch" gate and repeats the NAT recall. Ask in chat whether the budget exists.
- Lesson 4 launches without a key pair (plan: Session Manager in lesson 5; needs an IAM instance role, so lesson 5 must touch IAM lightly before lesson 12). Unverified for lesson 5: wizard's default SSH rule, default VPC CIDR, whether no inbound rules = all inbound blocked.
- 2026-12-02: Hari chose **read ahead, do later**: keep writing lessons; they'll do the hands-on parts afterwards, in order. Keep the list below current and remind them at the end of each turn.
- Hands-on waiting (none done yet beyond lessons 1–2): L3 budget alarm + plan/credits; L4 launch t4g.small + Elastic IP + curl knock; L5 IAM role dristi-server + Session Manager + port 80/443 rules.
- Lesson 5 written. (Old) lesson 6 plan: HTTPS/certificates/Let's Encrypt HTTP-01, Caddy on the server (no containers yet? decide: install Caddy directly, then containerise in lesson 7), DuckDNS A record → EIP.
- 2026-12-02: lesson 6 (trust) written. Caddy v2.11.9 installed as a static arm64 binary (checksum-checked, setcap +p), run in the foreground as ssm-user with `caddy reverse-proxy --from <you>.duckdns.org --to 127.0.0.1:8080` in front of python on 127.0.0.1:8080. Cert stored in /home/ssm-user/.local/share/caddy. Lesson 7 must move Caddy into a container **with a persistent data volume** (rate limits: 5 certs per exact set per 7 days) and stop the binary; decide whether to copy the existing data dir in. Lesson 13: Dristi behind a proxy sees 127.0.0.1; needs forwarded headers (verify Spring Boot's server.forward-headers-strategy before teaching).
- Hands-on waiting now adds L6: DuckDNS IP → EIP, dig, install Caddy, get a cert, curl 308/issuer, :8080 timeout.
- 2026-12-02: **Hari will use SSH, not Session Manager.** Then asked for small changes to earlier lessons: lessons 4–6 (and reference sheets, map) now use SSH (lesson 4 creates the key pair; lesson 5 bricks 2–3 are SSH and My IP; Session Manager is an aside; lesson 6 uses two SSH windows as ec2-user). Agreed setup: key-only login, inbound 22 from **My IP** only (switch to 0.0.0.0/0 + key-only if the IP changes too often; possible CGNAT, 100.64.0.0/10). Consequences: lesson 4 launch must **create a key pair** (.pem, chmod 400, never in the repo); lesson 5 role/Session Manager steps optional; lesson 6 runs in two SSH terminals as `ec2-user` (Caddy data dir /home/ec2-user/.local/share/caddy). Security group = 22 (My IP), 80, 443. IAM still taught in lesson 12. Remind Hari about the key pair before they launch.
- 2026-12-02: lesson 7 (boxes) written. Server layout: `~/server/{compose.yaml,web/Dockerfile,web/index.html,conf/Caddyfile}`, services `web` (python:3.15-alpine test page, no published port) and `caddy` (caddy:2.11.9, 80/443, volumes caddy_data/caddy_config). Docker via dnf + systemctl enable; Compose plugin v5.8.1 aarch64 installed by hand if missing (unverified whether AL2023 ships it). Lesson 7 gets a 2nd cert for the name (old data dir deleted in step 9). Lesson 8: Dristi image must be built for linux/arm64 in CI and replace `web`; keep the Caddyfile pointing at the new service on 8080.
- Local Docker on this Mac is shared with the dristi_library thread (compose project `dristi`, containers mailpit/s3/redis). Never use project name `dristi` for demos; colima only mounts $HOME (bind mounts from /private/tmp come up empty).
- Hands-on waiting adds L7: install Docker + Compose, forget/volume demo, ~/server compose up, down/up keeps cert, reboot test, tidy lesson 6.
- 2026-12-03: lesson 8 (where the box comes from) written. Found (read-only, via gh API; local folder untouched) that the Dristi repo already has `.github/workflows/image.yml` pushing `ghcr.io/<gh-user>/dristi:{latest,sha}` from `ops/aws/Dockerfile` (multi-stage, temurin 25), but on `ubuntu-latest` with no platforms: **amd64 only** (log: Platforms linux/amd64…). Its `ops/aws/README.md` (written by the other thread) targets x86 t3.small Ubuntu + SSM; the course uses t4g/AL2023/SSH. Lesson 8 has Hari change `runs-on: ubuntu-24.04-arm` + `platforms: linux/arm64` themselves. Tell Hari about the conflict with the other thread's plan. Server pulls with PAT classic read:packages (`read -rs` + --password-stdin). Real `no matching manifest for linux/arm64/v8` reproduced locally with a throwaway registry (cleaned up). Lessons 9–13 should reuse ops/aws files (compose.yaml, gen-env.sh, backup.sh, restore.sh, deploy.sh) as the thing Hari reads and understands, rather than inventing new ones; check them again then, they change.
- Hands-on waiting adds L8: find Platforms line, PAT + docker login, failing pull, fix workflow (Arm), pull by SHA, inspect arch, java -version.
