# The scheme picks the port; DNS gives only the address

Hari can say how a URL reaches a program: DNS turns the name into an address, an explicit port wins, otherwise `http` means 80 and `https` 443. They also predicted correctly that `dig` ignores `/etc/hosts`. Lesson 6 (reverse proxy) can build on this without re-teaching it.

**Evidence**: lesson 2 Think answers `pe-l2-teachback`, `pe-l2-port-predict`, `pe-l2-dig-after-hosts` (2026-12-01). After reading lesson 2, they asked unprompted why a separate program sits on 443 instead of Dristi, which shows they took the port model seriously.
