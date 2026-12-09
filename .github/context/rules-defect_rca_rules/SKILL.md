---
name: defect_rca_rules
description: >
  Covers the end-to-end process for classifying, scoring, and analysing
  defects through root cause analysis (RCA). Triggers when a user asks about
  root cause categories, defect severity levels, hot-spot scoring, RCA
  confidence assessment, or defect escape reasons. Also applies when
  investigating recurring defects, prioritising bug backlogs, or generating
  RCA reports. Do NOT trigger for general software testing questions unrelated
  to defect classification or for incident management processes outside the
  defect RCA workflow.
---

# Defect RCA Rules

## Overview

This skill guides analysis and classification of defects using a standardised
root cause analysis framework. It covers a taxonomy of root cause codes (RC1
through RC8+) that map each defect to a repeatable category, severity level
definitions that drive prioritisation, and a composite hot-spot score formula
that surfaces high-risk components. Confidence rules determine how firmly a
root cause can be asserted based on historical evidence and code signals.
Escape reason codes explain why a defect survived testing and reached
production. Together these references form a consistent, auditable workflow
for diagnosing defects, ranking components by risk, and feeding findings back
into prevention activities. Use this skill whenever a defect needs to be
categorised, scored, or traced back to a systemic cause.

## Topics Covered

- **Root cause classification**
  - Standardised RC codes (RC1–RC8+) for tagging every defect
  - Mapping from defect symptoms to the correct root cause category
  - Distinguishing requirement gaps, design flaws, logic errors, boundary
    issues, integration failures, data problems, and configuration drift

- **Severity levels**
  - Four-tier severity scale: Critical, High, Medium, Low
  - Meaning and typical examples for each tier
  - Numeric weights used in hot-spot scoring

- **Hot-spot score calculation**
  - Composite 0–100 score formula across four weighted parameters
  - Component weighting breakdown: defect count (40%), severity-weighted
    count (30%), change rate (20%), test coverage gap (10%)
  - Threshold rule: score ≥ 60 classifies a component as a hot spot
  - Measurement window and normalisation approach

- **RCA confidence assessment**
  - Three confidence levels: High, Medium, Low
  - Evidence criteria required to assert each level
  - Guidance on when to request additional logs or reproduction steps

- **Defect escape reasons**
  - Six coded reasons a defect bypassed testing
  - Using escape reasons to target test improvement actions
  - Linking escape reason back to the RCA root cause category

## Reference Files

- `reference/defect_rca_root_cause_categories.md` — **Taxonomy of standardised root cause codes (RC1–RC8+) with typical defect signs for each category** — Read when: classifying a defect or mapping symptoms to a root cause code.

- `reference/defect_severity_levels.md` — **Four-level severity scale definitions and their numeric weights for scoring** — Read when: assigning severity to a defect or understanding how severity feeds into hot-spot calculations.

- `reference/defect_hotspot_score_calculation.md` — **Formula, parameter weights, and threshold for computing a component's hot-spot score (0–100)** — Read when: calculating or interpreting a hot-spot score for a module or component.

- `reference/defect_rca_confidence_rules_and_escapes.md` — **Confidence level criteria for RCA conclusions and coded reasons why defects escape testing** — Read when: determining how strongly a root cause can be asserted or explaining why a defect reached production.