> **Persona:** Adopt `qta_rca_agent` — read `.github/agents/qta-rca-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_rca_analysis_task
description: Rank possible root causes from similar closed tickets.
---

Phase: Plan
Persona (agent): qta_rca_agent

## Goal
Rank possible root causes from similar closed tickets.

## Inputs
- 01_defect.md
- 02_related.csv

## Steps
1. Use qat_rca_from_history_skill
2. Ask the user if confidence is Low

## Outputs
- runs/<ID>/04_rca.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
