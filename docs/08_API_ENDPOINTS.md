# Api Endpoints

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Proposed REST contract
Prefix /api/v1. Authenticated routes derive user ID from session, never request body. JSON errors include code, message and requestId. Cursor pagination for lists; validate inputs. SSE for chat with delta, sources, done and error events.

| Method | Path | Purpose |
|---|---|---|
| GET | /auth/google, /auth/google/callback | OAuth flow |
| POST | /auth/logout, /auth/refresh | Session lifecycle |
| GET | /me | Profile |
| GET/POST | /memories | List/create |
| GET/PATCH/DELETE | /memories/:id | Read/edit/delete |
| POST | /memories/:id/attachments | Authorized upload |
| POST | /memories/:id/reindex | Retry indexing |
| GET/POST | /journals | Date listing/create |
| GET/POST | /summaries | List/request recap |
| GET/POST | /people | List/create |
| PATCH/DELETE | /people/:id | Update/delete |
| POST | /people/:id/relationships | Create link |
| POST | /people/:id/important-dates | Add date |
| GET/POST | /conversations | List/create |
| POST | /conversations/:id/messages | Stream grounded response |
| GET/POST | /reminders | List/create manual reminder |
| PATCH/DELETE | /reminders/:id | Edit/cancel |
| POST | /actions/:id/confirm | Execute approved proposal idempotently |
| GET | /integrations/google-calendar/connect, /integrations/google-calendar/callback | Calendar authorization |
| DELETE | /integrations/google-calendar | Disconnect |
| GET | /calendar/events | Synced events |
| GET | /health/live, /health/ready | Health checks |

Detailed DTOs and OpenAPI schemas to be finalized alongside each module; POST creation returns 201 or 202 for queued work.
