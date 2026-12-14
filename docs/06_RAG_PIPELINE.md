# Rag Pipeline

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Indexing
1. Store original memory and version; mark pending.
2. Transcribe voice if needed, preserve user edits.
3. Extract suggested people, dates, intent and category; validate schema and request confirmation for durable facts.
4. Chunk by semantic boundaries; keep short notes intact. Initial experiment: 400–600 tokens, 50-token overlap for long notes.
5. Embed in batches; upsert deterministic chunk IDs with owner, memory ID, version, event date and tags.
6. Mark indexed only after successful current-version upsert; remove obsolete points.

## Query
Authenticate → parse intent/time range → SQL exact/date retrieval or Qdrant dense + sparse search → fuse with reciprocal rank fusion → hydrate authorized current records from SQL → rank/deduplicate → bounded context → generate streamed answer → validate source IDs.

Start dense-only baseline; add sparse retrieval and compare on eval set. Initial top-k 10–20, final context 4–8 chunks are tunable hypotheses, not measured optima. Recaps use date queries and batched summarization, not only nearest neighbors. Distinguish event date from capture date. Reject stale, deleted or foreign records after hydration. No evidence means explicit uncertainty.

## Maintenance
Reindex after edits/model changes; delete vectors on deletion; retry failed jobs; periodically reconcile index against authoritative versions.
