# NAT direction is still shaky

In lesson 1, Hari predicted that a phone on mobile data could reach the laptop server through the public address "cause its a public ip", and wrote that the friend's router "changes it". So they have not yet separated *whose* public address it is (the home router's) from *which direction* NAT helps (outbound only). This matters for lessons 4–5: an EC2 instance has its own public address, and closed doors there come from security groups, not NAT.

**Evidence**: Think answers `pe-l1-exp-b`, `pe-l1-teachback`, `pe-l1-exp-a` (2026-12-01).

**Implications**: lesson 3 opens with a recall question on exactly this (`pe-l3-recall-public`). Check that answer before lesson 4. When lesson 5 explains security groups, contrast them with NAT explicitly.
