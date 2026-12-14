# System Design

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Architecture
```mermaid
flowchart TD
  UI[React frontend] --> API[NestJS API]
  API --> DB[(PostgreSQL)]
  API --> Q[(Qdrant)]
  API --> R[(Redis / BullMQ)]
  R --> W[Worker process]
  W --> DB
  W --> Q
  W --> AI[AI provider adapters]
  API --> AI
  API --> G[Google Calendar]
  W --> M[Private media storage]
  API --> M
```
API and worker share a codebase and domain modules. API owns authentication, validation and synchronous requests; worker handles transcription, indexing, recap and reminders. PostgreSQL is authoritative; Qdrant is rebuildable.

## Reliability
Commit memory/version and outbox event atomically. Dispatcher publishes deterministic job IDs; worker checks version before updating, retries transient failures with backoff, and records terminal failures. Reconcile missing or stale vectors. Calendar writes use durable operation IDs and reconcile uncertain outcomes. Redis loss must not erase reminders: rescan PostgreSQL due records.

## Scale
Start single API and worker; scale stateless API and worker concurrency separately. Use pagination, connection pooling, per-user limits and queue metrics. No availability SLA claimed. Use UTC instants plus IANA timezone for calendar semantics.
