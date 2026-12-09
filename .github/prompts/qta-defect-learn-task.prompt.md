> **Persona:** Adopt `qta_defect_analyst_agent` — read `.github/agents/qta-defect-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_defect_learn_task
description: Update defect knowledge and hand tests to Harness 1 automation.
---

Phase: Learn
Persona (agent): qta_defect_analyst_agent

## Goal
Update defect knowledge and hand tests to Harness 1 automation.

## Inputs
- 10_publish_log.md

## Steps
1. Add the defect with RCA and fix to the closed defects file for the next refresh
2. List tests labelled ready-for-automation

## Outputs
- runs/<ID>/11_lessons.md
- catalog/closed_defects_update.json

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
