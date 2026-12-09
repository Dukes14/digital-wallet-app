---
name: qat_defect_reader
description: Read a defect with comments, linked issues, linked tests and Git PR links through the JIRA tool. Use when a task gives a defect ID.
content_type: tool_use
category: jira
---
# Defect Reader

## Purpose
Collect everything known about one defect.

## Inputs
- Defect key such as <JIRA_PROJECT_KEY>-501

## Steps
1. Call jira_get_issue and jira_get_links
2. Extract: summary, steps to reproduce, expected vs actual, severity, component, found in version, environment
3. Find PR links in description and comments (pattern pull/<number> on https://github.com/qat-stub-org/qat_stub_app_repo)
4. List linked tests and linked stories
5. Write runs/<ID>/01_defect.md

## Outputs
- runs/<ID>/01_defect.md

## Rules
- Read only
- Do not guess missing PR links; list "none found"
