# Platform Engineering Resources

## Knowledge

- [MDN: Client-Server overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)
  What a web server does with a request. Use for: lesson 1, what "a server" means.
- [RFC 1918: Address Allocation for Private Internets](https://www.rfc-editor.org/rfc/rfc1918)
  Defines the private blocks 10/8, 172.16/12, 192.168/16. Use for: private versus public addresses.
- [RFC 5737: IPv4 Address Blocks Reserved for Documentation](https://www.rfc-editor.org/rfc/rfc5737)
  203.0.113.0/24 and friends. Use for: example addresses in lessons, so no real IP is published.
- [RFC 3022: Traditional IP Network Address Translator](https://www.rfc-editor.org/rfc/rfc3022)
  How a home router shares one public address (NAT). Use for: why a friend cannot reach your laptop.
- [MDN: What is a domain name?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name)
  Names, DNS servers, caching. Use for: lesson 2 primary source.
- [MDN: What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
  URL parts; the port is omitted for the standard 80/443. Use for: lesson 2.
- [RFC 9110 §4.2: http and https URI schemes](https://www.rfc-editor.org/rfc/rfc9110#section-4.2.1)
  Default ports 80 and 443. Use for: why a URL needs no port.
- [RFC 1034: DNS concepts](https://www.rfc-editor.org/rfc/rfc1034)
  Records, the A type, TTL as a cache time limit. Use for: reading dig output.
- [RFC 3596: DNS extensions for IPv6](https://www.rfc-editor.org/rfc/rfc3596)
  The AAAA record. Use for: IPv6 asides.
- [RFC 2606: Reserved top-level DNS names](https://www.rfc-editor.org/rfc/rfc2606)
  `.test` for testing, `example.com` for documentation. Use for: safe names in lessons.
- [Julia Evans: What happens when you update your DNS?](https://jvns.ca/blog/how-updating-dns-works/)
  Why DNS changes take time: resolvers, TTLs. Use for: launch day (lesson 12).
- [capabilities(7)](https://man7.org/linux/man-pages/man7/capabilities.7.html)
  CAP_NET_BIND_SERVICE for ports below 1024. Use for: why Dristi stays on 8080 behind a proxy.
- macOS `man 5 hosts`
  The hosts file feeds getaddrinfo alongside DNS. Use for: local names, dig vs curl.
- [AWS: Free Tier plans](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html)
  Free vs paid plan; free plan ends at 6 months or when credit is used, then the account closes. Use for: lesson 3, the go-live decision.
- [AWS: Free Tier activities](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans-activities.html)
  $20 per activity, up to $100 extra. Use for: lesson 3.
- [AWS Budgets: managing costs](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) and [templates](https://docs.aws.amazon.com/cost-management/latest/userguide/budget-templates.html)
  Actual vs forecasted alerts, update lag 8–12 h. Use for: the budget alarm.
- [AWS Budgets pricing](https://aws.amazon.com/aws-cost-management/aws-budgets/pricing/)
  Plain alert budgets are free.
- [AWS price list API (bulk files)](https://pricing.us-east-1.amazonaws.com/offers/v1.0/aws/AmazonVPC/current/ap-south-1/index.json)
  Machine-readable prices per region (AmazonEC2, AmazonVPC). Use for: every price quoted. Re-fetch before quoting; prices change.
- [AWS: burstable instances](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances.html) and [Unlimited mode](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode-concepts.html)
  T-family baseline and CPU credits; T4g is Unlimited by default. Use for: lessons 3–4.
- [AWS: general purpose instance types](https://docs.aws.amazon.com/ec2/latest/instancetypes/gp.html)
  T4g is Graviton (Arm64). Use for: instance choice, image architecture (lessons 7–8).
- [AWS: change the instance type](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-resize.html)
  Resize later; the instance must be stopped. Use for: if 2 GiB is too small.
- [AWS: instance lifecycle](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html) and [terminating](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html)
  What each state bills; terminate is irreversible and deletes the root disk by default. Use for: lesson 4.
- [AWS: launch instance wizard](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-launch-instance-wizard.html)
  The wizard's sections; "Proceed without a key pair". Use for: lesson 4.
- [AWS: Elastic IPs, working with](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/working-with-eips.html)
  Allocate, associate, quota of 5 per region. Use for: lesson 4.
- [Amazon Linux 2023](https://docs.aws.amazon.com/linux/al2023/ug/what-is-amazon-linux.html) and [SSM Agent preinstalled AMIs](https://docs.aws.amazon.com/systems-manager/latest/userguide/ami-preinstalled-agent.html)
  AL2023 is free; SSM Agent usually preinstalled. Use for: lessons 4–5.
- [AWS: security groups](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-security-groups.html)
  Stateful; default group used if none chosen. Use for: lesson 5.
- [AWS: security groups (VPC guide)](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html) and [rules](https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html)
  Allow-only, no inbound by default, all outbound by default, stateful, 0.0.0.0/0. Use for: lesson 5 primary source.
- [AWS Systems Manager: Session Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html), [prerequisites](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-prerequisites.html), [instance permissions](https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-instance-permissions.html), [starting a session](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html)
  No inbound ports or SSH keys; outbound 443; AmazonSSMManagedInstanceCore; ssm-user. Use for: lesson 5.
- [AWS: EC2 key pairs](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html), [create a key pair](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html), [connection prerequisites](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connection-prereqs-general.html)
  Public key in authorized_keys, private key unrecoverable, ED25519 + .pem, only one chance to download, chmod 400, ec2-user. Use for: lessons 4–5 (Hari uses SSH).
- [AWS: security group rules (console)](https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html)
  The "My IP" source option. Use for: port 22 from your address only.
- [RFC 6598: shared address space](https://www.rfc-editor.org/rfc/rfc6598)
  100.64.0.0/10 for carrier-grade NAT. Use for: why My IP may cover neighbours.
- [AWS: attach an IAM role to an instance](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/attach-iam-role.html)
  Running or stopped; one role per instance. Use for: lessons 5, 12.
- [AWS: connect with SSH](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-ssh.html)
  Needs the .pem key and an inbound rule from your IP. Use for: the SSH comparison.
- [AWS: Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html)
  ap-south-1 = Mumbai; pick a region close to users. Use for: lesson 4.
- [Let's Encrypt: challenge types](https://letsencrypt.org/docs/challenge-types/) and [FAQ](https://letsencrypt.org/docs/faq/)
  HTTP-01 only on port 80; certificates valid 90 days. Use for: lesson 6.
- [Spring Boot: embedded web server how-to](https://docs.spring.io/spring-boot/how-to/webserver.html)
  server.ssl.*, running behind a front-end proxy. Use for: lesson 6.
- [DuckDNS FAQ](https://www.duckdns.org/faqs.jsp) and [spec](https://www.duckdns.org/spec.jsp)
  Free dynamic DNS; update URL takes the account token (a secret) and an optional ip. A TXT API exists, but we use HTTP-01 so no token lives on the server. Use for: lesson 6.
- [Caddy: Automatic HTTPS](https://caddyserver.com/docs/automatic-https)
  Five requirements, HTTP/TLS-ALPN challenges picked at random, staging for tests, retries and issuer fallback. Use for: lesson 6 primary source.
- [Caddy: reverse proxy quick-start](https://caddyserver.com/docs/quick-starts/reverse-proxy), [command line](https://caddyserver.com/docs/command-line), [conventions](https://caddyserver.com/docs/conventions), [install](https://caddyserver.com/docs/install)
  `caddy reverse-proxy --from --to`; `setcap cap_net_bind_service=+p` (v2.11.8+); data dir `$HOME/.local/share/caddy`. Releases on GitHub with SHA-512 checksums. Use for: lesson 6.
- [Let's Encrypt: How It Works](https://letsencrypt.org/how-it-works/) and [rate limits](https://letsencrypt.org/docs/rate-limits/)
  ACME, domain validation from multiple vantage points; 5 failures/name/hour, 5 certs per exact set per 7 days. Use for: lesson 6, and lesson 7 (keep the data volume).
- [MDN: Transport Layer Security](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security)
  Encryption, integrity, authentication; handshake; certificates; HSTS. Use for: lesson 6.
- [Public Suffix List](https://publicsuffix.org/list/public_suffix_list.dat)
  Includes duckdns.org, so each DuckDNS name is its own registered domain for rate limits.
- [Docker: What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
  Container = isolated process, image = immutable layers, writable layer dies with the container, registry/repository/tag. Use for: lesson 7 primary source.
- [Docker: volumes](https://docs.docker.com/engine/storage/volumes/), [port publishing](https://docs.docker.com/engine/network/port-publishing/), [restart policies](https://docs.docker.com/engine/containers/start-containers-automatically/), [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
  Volumes outlive containers; ports private until published; unless-stopped; EXPOSE publishes nothing. Use for: lesson 7.
- [Docker: Compose networking](https://docs.docker.com/compose/how-tos/networking/) and [install Compose on Linux](https://docs.docker.com/compose/install/linux/)
  Services found by name on <project>_default; manual plugin install to /usr/local/lib/docker/cli-plugins. Use for: lesson 7.
- [Docker: multi-platform builds](https://docs.docker.com/build/building/multi-platform/)
  Image must match host architecture; official images auto-select. Use for: lessons 7–8 (t4g is arm64).
- [Docker: Linux post-install](https://docs.docker.com/engine/install/linux-postinstall/)
  docker group = root-level; systemctl enable for boot. Use for: lesson 7.
- [AWS: install Docker on Amazon Linux 2023](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-container-image.html)
  yum/dnf install docker, usermod -aG docker ec2-user. Use for: lesson 7.
- [Caddy Docker image docs](https://github.com/docker-library/docs/blob/master/caddy/content.md)
  /data must persist (certs, keys), /config, Compose example, NET_ADMIN optional. Use for: lesson 7.
- [Python docs: http.server](https://docs.python.org/3/library/http.server.html)
  The one-line test server; the docs say it is not for production. Use for: lesson 1 hands-on.
- [AWS: What is Amazon EC2? (concepts)](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html)
  Instances, AMIs, regions. Use for: renting the server (lesson 3).
- [AWS: EC2 instance IP addressing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html)
  Private and public IPv4 on an instance, and when the public one changes. Use for: lessons 2–3.
- [AWS: Elastic IP addresses](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html)
  "An Elastic IP address is static; it does not change over time." Use for: a stable address for DNS.
- [The Twelve-Factor App: Config](https://12factor.net/config)
  Config lives in the environment, not the code. Use for: lesson 10.
- [Caddy: Automatic HTTPS](https://caddyserver.com/docs/automatic-https)
  How Caddy gets and renews certificates by itself. Use for: lesson 5.
- [Let's Encrypt: How it works](https://letsencrypt.org/how-it-works/)
  The ACME challenge that proves you control a domain. Use for: lesson 5.
- [Julia Evans: Networking zine](https://wizardzines.com/zines/networking/)
  Short drawn explanations of DNS, ports, TCP. Use for: a second angle on lesson 2.
- [Docker: What is a container?](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
  Containers as isolated processes. Use for: lesson 6.
- [AWS IAM: Security best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)
  Least privilege, no root keys, roles over long-lived keys. Use for: lesson 11.
- [AWS: What is Amazon S3?](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)
  Buckets and objects. Use for: lessons 8–9 (uploads, backups).

- [GitHub: Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)
  Workflow, event, job, step, action, runner definitions; workflows in .github/workflows. Use for: lesson 8 primary source.
- [GitHub: GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token), [workflow syntax: permissions](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax), [variables (GITHUB_SHA)](https://docs.github.com/en/actions/reference/workflows-and-actions/variables)
  Per-job token, limited to the repo, expires with the job; permissions trims it. Use for: lesson 8.
- [GitHub: hosted runners](https://docs.github.com/en/actions/reference/runners/github-hosted-runners) and [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions)
  ubuntu-24.04-arm for public and private repos (private: 2 CPU/8 GB). Free plan: $12/month included, Arm Linux $0.005/min; public repos free. Use for: lesson 8.
- [GitHub: Working with the Container registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) and [Packages billing](https://docs.github.com/en/billing/concepts/product-billing/github-packages)
  ghcr.io/NAMESPACE/IMAGE; PAT classic only, read:packages to pull; new packages private, linked ones inherit repo access; ghcr storage/bandwidth currently free. Use for: lesson 8.
- [Docker: multi-platform in GitHub Actions](https://docs.docker.com/build/ci/github-actions/multi-platform/) and [docker login](https://docs.docker.com/reference/cli/docker/login/)
  platforms input, QEMU vs native runners; credentials base64 in ~/.docker/config.json without a helper, --password-stdin. Use for: lesson 8.

- [postgres Docker image docs](https://github.com/docker-library/docs/blob/master/postgres/content.md)
  POSTGRES_PASSWORD/USER, initdb.d runs only on empty data dir, PG 18+ volume at /var/lib/postgresql, local trust inside the container. Use for: lesson 9 primary source.
- [Redis: persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
  RDB vs AOF, appendfsync everysec (lose up to 1 s). Use for: lesson 9.
- [AWS: instance lifecycle](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html), [preserving volumes on termination](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/preserving-volumes-on-termination.html), [EBS features](https://aws.amazon.com/ebs/features/)
  Stop keeps root volume, terminate deletes it by default; EBS single AZ, AFR 0.1-0.2%. Use for: lessons 9-10.
- [AWS: S3 durability](https://docs.aws.amazon.com/AmazonS3/latest/userguide/DataDurability.html), [bucket naming](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucketnamingrules.html), [Block Public Access](https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html)
  11 nines, >=3 AZs; global names; new buckets private by default. Use for: lessons 9-10.
- [Compose: variable interpolation](https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/), [interpolation spec](https://docs.docker.com/reference/compose-file/interpolation/), [workload spec (healthcheck, depends_on)](https://docs.docker.com/reference/compose-file/workload-spec/)
  .env next to compose.yaml, ${VAR:?err}, $$ literal; service_healthy waits for healthchecks. Use for: lessons 9, 11.

- [PostgreSQL: pg_dump](https://www.postgresql.org/docs/current/app-pgdump.html), [pg_restore](https://www.postgresql.org/docs/current/app-pgrestore.html), [SQL dump](https://www.postgresql.org/docs/current/backup-dump.html)
  Consistent, non-blocking; -Fc custom format; one database, no roles; --clean/--if-exists/--no-owner/--role. (Current docs are PG 19; server runs 18.) Use for: lesson 10 primary source.
- [12factor: config](https://12factor.net/config) and [Spring Boot: externalized configuration](https://docs.spring.io/spring-boot/reference/features/external-config.html)
  Config varies per deploy, env vars; OS env overrides application.properties; SPRING_CONFIG_NAME form. Use for: lesson 11 primary source.
- [Docker: secrets in Compose](https://docs.docker.com/compose/how-tos/use-secrets/)
  Env vars risk unintentional exposure, printed in logs. Use for: lesson 11.
- [AWS: IAM best practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), [users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_users.html), [roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html), [root user](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html), [policy elements](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_effect.html), [access keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html), [rotating keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html), [IAM FAQ](https://aws.amazon.com/iam/faqs/)
  Default deny, least privilege, roles give temporary creds, secret shown once, rotation steps, IAM free. Use for: lesson 12 primary source.
- [AWS: instance role credentials](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-metadata-security-credentials.html), [S3 lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html), [AWS CLI s3 cp](https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html), [CLI env vars](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html)
  IMDS creds rotated automatically; expiration rules apply to existing objects. Use for: lesson 12.
- [AWS: AL2023 cron](https://docs.aws.amazon.com/linux/al2023/ug/cron.html), [systemd.timer](https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html), [systemd.time](https://www.freedesktop.org/software/systemd/man/latest/systemd.time.html)
  cronie not installed on AL2023; timers; Persistent=; OnCalendar timezone suffix. Use for: lesson 13.
- [swapon(8)](https://man7.org/linux/man-pages/man8/swapon.8.html), [mkswap(8)](https://man7.org/linux/man-pages/man8/mkswap.8.html)
  dd from /dev/zero is the portable way; fallocate may make holes. Use for: lesson 13. (AWS re:Post swap article returns 403 to fetchers.)
- [Caddy: reverse_proxy defaults](https://caddyserver.com/docs/caddyfile/directives/reverse_proxy)
  Sets X-Forwarded-For/Proto/Host. Use for: lesson 13.

## Wisdom (Communities)

Hari wants communities listed (confirmed 2026-12-01).

- [r/aws](https://www.reddit.com/r/aws/)
  Large AWS practitioner subreddit. Use for: "is this setup sane / what does this cost really" questions.
- [r/devops](https://www.reddit.com/r/devops/)
  Practitioners running production systems. Use for: deploy, CI and backup practice questions.

## Gaps

- S3 Standard price for ap-south-1 not obtained (pricing page didn't render). Needed for lesson 13.
- Whether a new cost budget counts credits by default: not in the docs; Hari to report from the console.
- Data transfer out pricing not yet fetched.
- Spring Boot's current proxy docs name `server.request.header.forwarded.strategy` (web-server/framework/none); Dristi (Boot 4.0.0) uses `server.forward-headers-strategy=native`. Not taught by name; verify if Hari asks.
- Actuator health output text on Dristi not observed; lesson 13 hedges.
