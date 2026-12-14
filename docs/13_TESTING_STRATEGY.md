# Testing Strategy

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Layers
Unit: date/recurrence rules, chunking, prompt assembly, action validation, ownership checks. Integration: PostgreSQL constraints, Qdrant owner filtering and hydration, BullMQ retries, mocked provider failures and calendar idempotency. E2E: login stub, capture → index → chat → source → approved reminder; edit/delete → no stale retrieval.

Frontend: component tests for composer, stream errors, confirmation and empty states; Playwright for primary journey. Use synthetic fixtures, local containers and deterministic provider doubles in CI. Real provider smoke tests are opt-in and quota-limited.

## Release gate
Lint/typecheck/build pass; migration works on empty DB; security regression passes; eval report saved; queue restart and retry tested. No paid API calls in default CI.
