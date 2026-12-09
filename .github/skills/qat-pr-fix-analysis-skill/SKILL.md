---
name: qat_pr_fix_analysis
description: Read the Git pull requests linked to a defect and explain the fix, the changed areas and why the defect escaped testing. Use for the Plan phase.
content_type: workflow
category: analysis
---
# Pr Fix Analysis

## Purpose
Understand what actually changed so regression tests target it.

## Inputs
- PR links from runs/<ID>/01_defect.md
- Git tool

## Steps
1. For each PR read title, description, changed files and diff
2. Summarise the fix in plain language: what was wrong, what changed
3. List changed modules, functions, conditions and data
4. Identify the fix pattern (guard added, validation, retry, config, query change)
5. State why existing tests did not catch it: missing scenario, wrong expected result, data, or environment
6. Note neighbouring behaviour that the change could affect

## Outputs
- runs/<ID>/05_fix_analysis.md

## Rules
- Cite file and line ranges
- If a PR cannot be read, say so
