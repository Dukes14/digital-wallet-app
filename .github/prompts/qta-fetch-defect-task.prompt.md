> **Persona:** Adopt `qta_defect_analyst_agent` — read `.github/agents/qta-defect-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_fetch_defect_task
description: Read the defect with links and PR links.
---

Phase: Define
Persona (agent): qta_defect_analyst_agent

## Goal
Read the defect with links and PR links.

## Inputs
- Run input: defect ID

## Steps
1. Use qat_defect_reader_skill
2. Write 01_defect.md

## Outputs
- runs/<ID>/01_defect.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
