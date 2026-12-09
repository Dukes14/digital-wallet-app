> **Persona:** Adopt `qta_defect_analyst_agent` — read `.github/agents/qta-defect-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_collect_related_tickets_task
description: Collect related closed defects.
---

Phase: Define
Persona (agent): qta_defect_analyst_agent

## Goal
Collect related closed defects.

## Inputs
- 01_defect.md
- qat_closed_defects_kb

## Steps
1. Retrieve up to 15 by component and symptom
2. Write the CSV with similarity scores

## Outputs
- runs/<ID>/02_related.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
