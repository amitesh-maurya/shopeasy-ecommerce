<!-- projectdocs:generated doc=AI_SECURITY_RULES schema=1 -->
# AI Security Rules

> **Purpose:** Security obligations for every change. These rules override convenience.
> Generated from repository evidence by ProjectDocs. Content between `projectdocs:begin`/`projectdocs:end` markers is refreshed by `projectdocs update`; anything you write outside those markers is preserved.

<!-- projectdocs:begin id=AI_SECURITY_RULES.rules hash=2ae827b454 -->
## Always

- Never weaken, bypass or remove authentication, authorization or tenant/data-isolation checks to make a feature work.
- Never commit secrets, credentials, private keys, tokens or real `.env` files. Use environment variables and update example files with names only.
- Never print, log or echo secret values, tokens or passwords — including in tests, error messages and reports.
- Never disable TLS verification, CSRF protection, CORS restrictions or security headers without an approved decision record.
- Do not add network calls to production systems or real third-party accounts in tests.
- Run `projectdocs secrets` before finishing and report new potential exposures (it never prints values).
<!-- projectdocs:end id=AI_SECURITY_RULES.rules -->

<!-- projectdocs:begin id=AI_SECURITY_RULES.project-specific hash=d23e4bb4a7 -->
## Project-specific rules (from evidence)

- Protect new non-public endpoints with the existing guards: `getServerSession()` ([src/app/api/orders/route.js](src/app/api/orders/route.js)).
- Variables prefixed `NEXT_PUBLIC_` are embedded in client bundles. Never put secrets in them.
- Treat these configuration values as secrets (names only): `DATABASE_URL`, `GITHUB_SECRET`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`.
<!-- projectdocs:end id=AI_SECURITY_RULES.project-specific -->

## Notes

<!-- Add project-specific notes here. ProjectDocs does not modify text outside generated blocks. -->
