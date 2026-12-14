# Ai Architecture

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Components
Provider adapters for generate, stream, embed and transcribe. Configure capabilities independently; normalize timeouts, rate limits and token usage. Use Vercel AI SDK for generation/tool interfaces where supported, direct adapters otherwise. No model names finalized.

## Routing
Deterministic routes for exact IDs and date ranges; validated LLM structured intent for ambiguous natural language. Tools: searchMemories, getPerson, listReminders, proposeReminder, proposeCalendarEvent. Read tools are scoped to authenticated user. Write tools create proposals only; confirmed API call performs action.

## Grounding
Construct prompts from bounded retrieved evidence, with source IDs and clear separation between instructions and untrusted memory text. Validate citations against retrieved IDs. Say when information is missing or contradictory; do not invent facts. Use recent conversation context plus relevant memories, not full history.

## Model evaluation
Compare eligible free models using synthetic data, structured output validity, faithfulness, latency and quotas. Embeddings require fixed model/version/dimension per collection; model change triggers reindex. Limit agent steps, time and token budget; no autonomous external writes.
