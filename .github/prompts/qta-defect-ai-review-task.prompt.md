> **Persona:** Adopt `qta_test_reviewer_agent` — read `.github/agents/qta-test-reviewer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_defect_ai_review_task
description: Review the regression tests and the analysis for quality.
---

Phase: Verify
Persona (agent): qta_test_reviewer_agent

## Goal
Review the regression tests and the analysis for quality.

## Inputs
- 07_regression_tests.csv
- 06_insight_pack.md

## Steps
1. Use qta_test_review_rubric_skill
2. Check that the tests reproduce the defect and its neighbours

## Outputs
- runs/<ID>/09_review.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
