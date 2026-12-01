# Platform Engineering Glossary

The words this course uses for putting Dristi on a server and keeping it there. A term goes in only once Hari has shown they can use it correctly.

## Terms

**Port**:
A number that picks which program on a machine gets a connection; a program receives connections by listening on it.
_Avoid_: socket (a different thing), channel

**Default port**:
The port used when a URL doesn't write one, decided by the scheme: 80 for `http`, 443 for `https`.
_Avoid_: standard port, normal port

**DNS**:
The system that turns a name like `example.com` into an address. It never says which port.
_Avoid_: domain server, name lookup service

**TTL**:
The number of seconds a DNS answer may be kept in a cache before it must be asked for again.
_Avoid_: expiry, refresh time

**Hosts file**:
`/etc/hosts`, a local list of names and addresses that your own machine checks alongside DNS. `dig` ignores it.
_Avoid_: local DNS
