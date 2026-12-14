# Backend Architecture

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Monorepo layout
```text
apps/web/
apps/api/src/modules/{auth,users,memories,journals,people,reminders,calendar,chat,ai,rag,media,notifications}/
apps/api/src/worker/
packages/contracts/
packages/config/
infra/compose.yaml
docs/
```
Module controllers validate requests, services implement use cases, repositories access persistence. AI/RAG modules expose interfaces; domain modules do not depend directly on model SDKs. Share DTO schemas, not ORM internals, with web.

## Worker queues
transcription, indexing, recap, reminder-delivery, outbox-dispatch. Deterministic job IDs, bounded retries, concurrency caps and dead-letter/failed status. Idempotent consumers check authoritative records. Separate API/worker process entry points.

## Cross-cutting
Auth guards, owner checks, request IDs, redacted logs, centralized errors, rate limits, configuration validation, graceful shutdown and health checks.
