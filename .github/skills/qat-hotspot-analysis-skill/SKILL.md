---
name: qat_hotspot_analysis
description: Find hot spots - components or modules with repeated defects, high change rate and thin test coverage, using the defect knowledge base and the code graph. Use for the Plan phase.
content_type: workflow
category: analysis
---
# Hotspot Analysis

## Purpose
Show where quality risk concentrates.

## Inputs
- runs/<ID>/01_defect.md
- qat_closed_defects_kb
- qat_app_code_graph
- qat_defect_rca_rules

## Steps
1. Count closed defects per component and per module for the last <HOTSPOT_WINDOW_MONTHS> months
2. Weight by severity: Critical 5, High 3, Medium 2, Low 1
3. Add change rate from the code graph report where available
4. Add test coverage gap: modules with few linked tests
5. Score = defects 40, severity 30, change rate 20, coverage gap 10; rank top 5
6. Write the ranking with the evidence (defect keys)

## Outputs
- runs/<ID>/03_hotspots.md: ranked table, evidence, trend

## Rules
- Show the formula and inputs for every score
