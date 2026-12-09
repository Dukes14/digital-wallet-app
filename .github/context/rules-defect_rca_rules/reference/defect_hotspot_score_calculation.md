# Defect Hot-Spot Score Calculation

## Formula

Score (0-100) = 40 × defect count (normalised) + 30 × severity-weighted count (normalised) + 20 × change rate (normalised) + 10 × test coverage gap (normalised)

## Severity weights

- Critical: 5
- High: 3
- Medium: 2
- Low: 1

## Parameters

- Measurement window: `<HOTSPOT_WINDOW_MONTHS>` months.
- Hot-spot threshold: any component or module scoring **60 or above** is classified as a hot spot.

## Component weighting breakdown

- 40% - defect count (volume)
- 30% - severity-weighted defect count (impact)
- 20% - change rate (churn risk)
- 10% - test coverage gap (detectability risk)
