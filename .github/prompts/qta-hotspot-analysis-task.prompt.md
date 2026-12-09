> **Persona:** Adopt `qta_hotspot_analyst_agent` — read `.github/agents/qta-hotspot-analyst-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_hotspot_analysis_task
description: Rank hot spots (runs in parallel with the next two tasks).
---

Phase: Plan
Persona (agent): qta_hotspot_analyst_agent

## Goal
Rank hot spots (runs in parallel with the next two tasks).

## Inputs
- 01_defect.md
- 02_related.csv

## Steps
1. Use qat_hotspot_analysis_skill
2. Show formula inputs

## Outputs
- runs/<ID>/03_hotspots.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
