> **Persona:** Adopt `qta_reengineering_advisor_agent` — read `.github/agents/qta-reengineering-advisor-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_recommendations_task
description: Write re-engineering recommendations.
---

Phase: Build
Persona (agent): qta_reengineering_advisor_agent

## Goal
Write re-engineering recommendations.

## Inputs
- 06_insight_pack.md

## Steps
1. Use qta_reengineering_recommendations_skill

## Outputs
- runs/<ID>/08_recommendations.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
