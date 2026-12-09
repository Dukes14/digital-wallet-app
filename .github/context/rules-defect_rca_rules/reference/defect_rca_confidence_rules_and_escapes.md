# RCA Confidence Rules and Defect Escape Reasons

## RCA Confidence levels

- **High**: At least 2 similar closed defects with the same root cause category AND the fix pattern matches.
- **Medium**: 1 similar defect, or strong code evidence supports the root cause.
- **Low**: Only general reasoning available; request logs or reproduction details before concluding.

## Defect escape reasons

Reasons a defect escaped detection through testing:

1. Missing scenario - the case was never written.
2. Wrong expected result - test existed but assertion was incorrect.
3. Data not representative - test data did not cover the failing case.
4. Environment difference - test ran in a different environment than production.
5. Test not automated - existed only as a manual check that was skipped.
6. Test not run - automated test existed but was excluded from the run.
