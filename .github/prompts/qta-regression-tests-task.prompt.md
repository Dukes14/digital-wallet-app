> **Persona:** Adopt `qta_test_designer_agent` — read `.github/agents/qta-test-designer-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_regression_tests_task
description: Generate regression tests from the fix and classify against existing tests.
---

Phase: Build
Persona (agent): qta_test_designer_agent

## Goal
Generate regression tests from the fix and classify against existing tests.

## Inputs
- 05_fix_analysis.md
- 04_rca.md
- qat_jira_testcases_kb

## Steps
1. Use qta_regression_from_fix_skill
2. Use qta_review_pack_builder_skill format
3. Open or update the pull request

## Outputs
- runs/<ID>/07_regression_tests.csv

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
