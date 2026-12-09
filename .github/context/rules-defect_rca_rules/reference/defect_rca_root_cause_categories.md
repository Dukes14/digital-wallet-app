# Defect RCA Root Cause Category Taxonomy

Standardised root cause codes used to classify defects.

| Code | Category | Typical signs |
| ------ | ------------------------------- | --------------------------------------------------------------------- |
| RC1 | Requirement gap | Ambiguous or missing acceptance criteria; behaviour never specified |
| RC2 | Design flaw | Wrong approach; missing validation layer |
| RC3 | Logic error | Wrong condition or calculation |
| RC4 | Boundary and null handling | Off-by-one, empty, null, limit values |
| RC5 | Integration and API contract | Field mismatch, version drift, timeout handling |
| RC6 | Data and migration | Bad data, schema change, migration script |
| RC7 | Configuration and environment | Wrong flag, secret, environment difference |
| RC8 | Concurrency and timing | Race condition, duplicate submit, ordering |
| RC9 | Third-party | Vendor behaviour or library defect |
| RC10 | Regression from change | Fix or feature broke existing behaviour |
| RC11 | Test gap (escape) | No test existed for the failing scenario |
