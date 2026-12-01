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

## Wisdom (Communities)

Hari wants communities listed (confirmed 2026-12-01).

- [r/aws](https://www.reddit.com/r/aws/)
  Large AWS practitioner subreddit. Use for: "is this setup sane / what does this cost really" questions.
- [r/devops](https://www.reddit.com/r/devops/)
  Practitioners running production systems. Use for: deploy, CI and backup practice questions.

## Gaps

- Postgres backup and restore (pg_dump / pg_restore docs) not yet verified. Needed for lesson 9.
- AWS Budgets and Session Manager docs not yet verified. Needed for lessons 3–4.
- DNS primary source not yet chosen. Needed for lesson 2.
