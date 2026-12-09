> **Persona:** Adopt `qta_jira_publisher_agent` — read `.github/agents/qta-jira-publisher-agent.agent.md` in full before starting.
> **Skills:** Read any files under `.github/skills/` referenced by that persona before acting.

---
name: qta_publish_rca_and_tests_task
description: Write the RCA note, labels and tests to JIRA after approval.
---

Phase: Publish
Persona (agent): qta_jira_publisher_agent

## Goal
Write the RCA note, labels and tests to JIRA after approval.

## Inputs
- Approved pull request

## Steps
1. Use qat_jira_rca_publisher_skill
2. Log actions

## Outputs
- runs/<ID>/10_publish_log.md

## Rules
- Replace <ID> with the JIRA ID (or defect ID) from the run input.
- If a tool reports MOCK mode, say so at the top of the output file.
- Do not continue to the next phase; stop when the phase work is done and wait for approval.
- If input from a person is needed, post an [auto-pilot] question and stop.
