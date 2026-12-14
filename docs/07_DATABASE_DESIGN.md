# Database Design

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## PostgreSQL logical schema (proposed)
All private domain rows carry user_id; use UUID IDs, created_at/updated_at UTC, foreign keys and owner-scoped access. Cross-entity ownership enforced by composite foreign keys where applicable.

| Table | Key fields |
|---|---|
| users | id, email unique, timezone, display_name |
| auth_accounts | user_id, provider, provider_subject unique per provider |
| memories | id, user_id, kind, content, occurred_at, local_date, version, index_status, deleted_at |
| memory_chunks | id, user_id, memory_id, version, ordinal, text, embedding_model |
| journal_entries | id, user_id, memory_id unique, journal_date |
| people | id, user_id, name, notes |
| person_relationships | user_id, from_person_id, to_person_id, type |
| memory_people | user_id, memory_id, person_id |
| important_dates | id, user_id, person_id, kind, month, day, year nullable |
| attachments | id, user_id, memory_id, storage_key, mime, status |
| reminders | id, user_id, memory_id nullable, due_at, timezone, recurrence, status |
| calendar_events | id, user_id, reminder_id nullable, external_id, operation_id, status |
| integration_accounts | id, user_id, provider, encrypted_tokens, scopes |
| conversations | id, user_id, title |
| messages | id, user_id, conversation_id, role, content, source_refs JSONB |
| memory_summaries | id, user_id, period_start, period_end, content, source_versions JSONB |
| action_proposals | id, user_id, type, args JSONB, expires_at, status |
| outbox_events | id, user_id, type, payload JSONB, status, attempts |
| ai_execution_logs | id, user_id, model, operation, latency_ms, token_counts, status |

## Indexes and constraints
Memories (user_id, occurred_at), reminders (status, due_at), chunks unique (memory_id, version, ordinal), journal (user_id, journal_date), messages (conversation_id, created_at), outbox (status, created_at). Prevent self relationships and duplicate directed edges. Validate partial birth dates and leap-day recurrence policy. Do not infer identity from names alone.

## Qdrant
Collection per embedding configuration; point ID = chunk UUID; payload owner_id, memory_id, version, occurred_at, category, person_ids. Index owner and filter fields; require owner filter on every search. SQL is source of truth; no original-only records in Qdrant. Redis is not durable business storage.
