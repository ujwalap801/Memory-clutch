# Security And Privacy

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Threat controls
- Tenant isolation in SQL queries, relationships, vector filters and media authorization; test IDOR and cross-user retrieval.
- OAuth state and PKCE where supported; separate calendar consent and least-privilege scopes. Encrypt refresh tokens; rotate secrets. HttpOnly Secure cookies, CSRF protection and explicit CORS allowlist. Prefer same-site deployment/proxy; verify cross-origin cookie behavior.
- Treat memories and provider outputs as untrusted; allowlisted tools, schema validation and explicit confirmation of exact write arguments.
- Private signed media access, type/size limits, no public family audio or photos.
- No raw journals, tokens or prompt content in routine logs. Explain external AI processing and verify free-tier data handling before using real personal data; use synthetic demo data until verified.
- Delete authoritative records and derived vectors, summaries, media and applicable caches; retry cleanup and document backup retention. Disconnect revokes integration access where supported.
- Rate limit upload/chat/actions; enforce token budgets. Provide export/deletion controls. Supportive chat is not medical advice; crisis responses should prioritize appropriate real-world support.

No compliance certification or security audit is claimed.
