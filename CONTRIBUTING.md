# Contributing

Issues and focused pull requests are welcome.

## Scope

This repository contains only the StaticX MCP server. Suitable changes include:

- MCP protocol or transport fixes
- clearer tool descriptions and errors
- wrappers for endpoints already available in the public StaticX API
- documentation and client configuration improvements
- tests

Platform, billing, and dashboard changes belong in the main StaticX application.

## Development

```bash
npm install
npm test
```

Keep the server independent from StaticX application internals. Every operation must go through the public `/api/v1` contract.

Never add real API tokens to tests, examples, fixtures, issues, or pull requests.
