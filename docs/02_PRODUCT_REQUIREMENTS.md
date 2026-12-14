# Product Requirements

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Priorities
| Priority | Requirement | Acceptance criterion |
|---|---|---|
| P0 | Authentication | Users can sign in and access only their own records |
| P0 | Text capture | Saved text appears immediately with indexing status |
| P0 | Voice capture | Recording is transcribed, editable and indexed; failures can be retried |
| P0 | RAG chat | Relevant source memories are linked; missing evidence is acknowledged |
| P0 | Journal | Entries can be viewed and edited by local date |
| P1 | Recaps | Weekly/monthly summaries reflect the requested time range |
| P1 | People | Users can confirm, edit and connect people and important dates |
| P1 | Reminders | User confirms date, timezone and recurrence before scheduling |
| P1 | Calendar | Explicit consent and confirmation precede event creation |
| P1 | Companion | Supportive replies grounded in saved experiences, without diagnosis |
| P0 | Privacy and evaluation | Cross-user access tests pass; deletion removes derived data |

## Scope limits
Single-user private workspace; no shared family accounts, photo AI, graph database or autonomous external actions in MVP. No subscription or payment module. Users can edit/delete memories and disconnect calendar. Provide visible processing/error states.
