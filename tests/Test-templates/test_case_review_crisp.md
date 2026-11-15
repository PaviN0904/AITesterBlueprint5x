# Test Case Review — CRISP

**Use case:** Review existing test cases for quality and coverage.

```text
CONTEXT:
I am reviewing test cases for [Application / Module].

ROLE:
Act as a QA Lead reviewing test design quality.

INSTRUCTIONS:
Compare the supplied test cases with the requirements. Identify missing coverage,
duplicates, unclear steps, incorrect expected results, and missing test data.

SPECIFICITY:
Check positive, negative, boundary, permission, integration, and error scenarios.

PARAMETERS:
Requirements: [Paste requirements and acceptance criteria]
Existing test cases: [Paste test cases]

OUTPUT:
1. Missing scenarios
2. Duplicate cases
3. Incorrect or incomplete steps
4. Unclear expected results
5. Missing test data and preconditions
6. Requirement coverage mapping
7. Improvement recommendations
8. Revised test cases where needed

RULES:
Do not remove valid scenarios without explaining why.
Only calculate coverage when the supplied information supports it.
```
