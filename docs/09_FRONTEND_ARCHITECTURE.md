# Frontend Architecture

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Routes
/login, /app/dashboard, /app/memories, /app/journal, /app/ask, /app/people, /app/reminders, /app/calendar, /app/settings. Responsive navigation and accessible forms.

## Components
Capture composer with text/recording, memory cards and indexing status, chat stream with clickable sources, journal timeline, people detail and relationship editor, reminder proposal confirmation, calendar view, integration settings.

## State
Server-state query cache (proposed TanStack Query); local UI state for drafts and recording; cookie-based auth without tokens in localStorage. Handle loading, empty, offline, error and retry. Abort streams on navigation. User controls recording consent, deletion and playback. No admin UI required for MVP; operational logs restricted to developer access.
