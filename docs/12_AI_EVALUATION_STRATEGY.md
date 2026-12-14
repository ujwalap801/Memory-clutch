# Ai Evaluation Strategy

Status: architecture baseline; confirmed decisions in 03_TECH_STACK.md; other details are proposed until validated.

## Dataset
Create 40–60 synthetic labeled queries across semantic paraphrases, dates, people, contradictions, no-answer, cross-user attacks and action proposals. Include source memory IDs and expected facts; keep held-out cases separate.

## Metrics
Recall@k and MRR for retrieval; source precision and grounded claim rate for answers; abstention accuracy; schema validity; action argument accuracy; latency p50/p95 and token usage. Human review complements automated checks; optional judge model is not sole authority.

## Proposed release targets (not measured)
Recall@5 ≥ 85%, grounded claim rate ≥ 90%, zero cross-user leaks and unauthorized actions on test suite. Report sample size, failures and free-tier throttling. Compare dense baseline against hybrid/filtering; record model/config/version and results in reproducible JSON or CSV. Run regression after prompt, embedding or retrieval changes.
