# Changelog

## 1.1.4 - 2026-07-13

- Form keying is now name-first: a form is keyed by explicit id, else its `data-staticx-form-name` (readable slug), else a field-shape hash. A named form stays ONE collection even if a field varies per page, so a site is duplicate-free on the first deploy. Guide updated with the "any multi-page form needs a name/id" rule. Page labels drop `index.html`.

## 1.1.3 - 2026-07-13

- Document form keying in the built-in agent guide: an unkeyed `data-staticx-form` is now keyed by its shape (so a site-wide widget is ONE collection, not one per page), `data-staticx-form-name` sets the label, `data-staticx-form-id` pins a key, and `data-staticx-form-scope="page"` forces per-page. Note that StaticX prunes stale zero-submission collections on deploy. Server-side behavior; no tool contract change.

## 1.0.5 - 2026-06-22

- Add `versioning_enabled` to create and deploy tools so agents can start or publish in baseline-only mode when requested.
- Clarify release history behavior in README and the built-in agent guide.

## 1.0.3 - 2026-06-15

- Clarify that MCP custom domain tools use the one-record manual DNS flow.
- Add DNS Connect guardrails: browser authorization is required in the StaticX dashboard.
- Keep the built-in agent guide aligned with current domain and quota behavior.

## 1.0.2 - 2026-06-10

- Update the built-in agent guide for the Free, Plus, Pro, and Agency plan model.
- Document team seats and rollback history as real quota dimensions.
- Clarify Agency as custom capacity instead of the previous top-tier wording.

## 1.0.1 - 2026-06-10

- Document plan limits for agent workflows.
- Update the built-in agent guide to stop on `PLAN_QUOTA_EXCEEDED`.
- Clarify that MCP tools cannot bypass StaticX account capacity.

## 1.0.0 - 2026-06-07

- Initial public release.
- Scoped API-token authentication.
- Stdio and local Streamable HTTP transports.
- Site, workspace, upload, deployment, log, domain, and environment tools.
- Explicit confirmation for rollback and deployment deletion.
