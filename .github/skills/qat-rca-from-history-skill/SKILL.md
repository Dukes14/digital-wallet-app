---
name: qat_rca_from_history
description: Rank possible root causes for a defect using similar closed tickets, with evidence and a confidence value. Use for the Plan phase.
content_type: workflow
category: analysis
---
# Rca From History

## Purpose
Suggest likely causes backed by past fixes, not guesses.

## Inputs
- runs/<ID>/01_defect.md
- qat_closed_defects_kb
- qat_defect_rca_rules

## Steps
1. Search the defect KB for similar defects by symptom, component and error text; keep top 8
2. For each, take its root cause category and fix summary
3. Group by category using qat_defect_rca_rules
4. Rank hypotheses; for each give evidence (defect keys), what to check, and confidence High, Medium or Low
5. If top confidence is Low, post an [auto-pilot] question asking for logs or reproduction details

## Outputs
- runs/<ID>/04_rca.md

## Rules
- At least 2 evidence items for a High confidence
- Say "no strong precedent" when none
