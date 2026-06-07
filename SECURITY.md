# Security Policy

## Reporting a vulnerability

Do not open a public issue for a security vulnerability.

Email `support@staticx.site` with:

- the affected package and version
- the Node.js version and transport used
- a concise impact description
- reproduction steps with all tokens and customer data removed

StaticX will acknowledge a complete report within five business days.

## Security model

- API tokens are secrets and must never be logged, committed, or included in screenshots.
- Use short-lived, site-scoped tokens whenever possible.
- HTTP mode binds to `127.0.0.1` by default and is intended for local debugging.
- Destructive tools require exact confirmation text.
- The server calls only the documented StaticX API contract.

Security fixes are provided for the latest published version.
