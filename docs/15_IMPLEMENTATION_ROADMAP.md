# Implementation Roadmap

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Four-week target (ambitious, not a guarantee)
| Week | Deliverable | Exit criterion |
|---|---|---|
| 1 | Monorepo, auth, Docker, PostgreSQL, Qdrant, text RAG | Save text and retrieve cited answers |
| 2 | Voice, journal, date retrieval, recaps, baseline evals | Capture and summarize synthetic daily entries |
| 3 | People, dates, reminders, calendar proposals | Confirmed reminder and calendar demo |
| 4 | Personalization, hybrid comparison, security, tests, deployment | Reproducible demo and interview-ready README |

## Prioritization
If quota or time blocks voice/calendar, ship robust text RAG, journal and evaluation first; document limitations. Photo processing and knowledge graphs stay in Phase 2.

## Interview evidence
Architecture diagram, indexing/query walkthrough, baseline vs improved retrieval metrics, failure handling demo, tradeoff notes and short demo recording. Explain why exact/date SQL retrieval is not vector search.
