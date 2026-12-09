> **Persona:** Adopt `qta_pr_analyst_agent` — read `.github/agents/qta-pr-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_fix_analysis_task
description: Explain the fix from the linked pull requests.
---

Phase: Plan
Persona (agent): qta_pr_analyst_agent

## Goal
Explain the fix from the linked pull requests.

## Inputs
- 01_defect.md

## Steps
1. Use qat_pr_fix_analysis_skill
2. Cite files and lines

## Outputs
- runs/<ID>/05_fix_analysis.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
