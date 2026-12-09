> **Persona:** Adopt `qta_reengineering_advisor_agent` — read `.github/agents/qta-reengineering-advisor-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_insight_pack_task
description: Merge the three analyses into one insight pack.
---

Phase: Build
Persona (agent): qta_reengineering_advisor_agent

## Goal
Merge the three analyses into one insight pack.

## Inputs
- 03_hotspots.md
- 04_rca.md
- 05_fix_analysis.md

## Steps
1. Summarise findings in one page
2. Explain why the defect escaped

## Outputs
- runs/<ID>/06_insight_pack.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
