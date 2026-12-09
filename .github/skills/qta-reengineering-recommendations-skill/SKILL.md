---
name: qta_reengineering_recommendations_skill
description: Recommend shift-left and re-engineering actions from the hot spots, root cause and fix - unit tests, code review checklist items, monitoring, refactoring candidates. Use in the Build phase.
content_type: workflow
category: analysis
---
# Reengineering Recommendations

## Purpose
Turn one defect into lasting improvements.

## Inputs
- runs/<ID>/03_hotspots.md
- runs/<ID>/04_rca.md
- runs/<ID>/05_fix_analysis.md

## Steps
1. Propose up to 8 actions, each with owner type (dev, QE, product), effort (S/M/L) and expected benefit
2. Group into: tests, code quality, process, monitoring, requirements
3. Link each action to the evidence
4. Rank by risk reduction divided by effort

## Outputs
- runs/<ID>/08_recommendations.md

## Rules
- Actions must be specific and testable
