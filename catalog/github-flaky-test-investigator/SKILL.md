---
name: github-flaky-test-investigator
description: "Use this skill when GitHub Actions tests fail intermittently and repeated run evidence is needed to distinguish flakiness from a real regression without removing required tests."
---

# GitHub Flaky Test Investigator

## When and scope

Investigate named test failures in existing workflows over a bounded history window.
Replace manual comparison of run attempts, test reports, revisions, and runner contexts.
Do not infer flakiness from one successful rerun or remove required validation.
Separate infrastructure failure, nondeterministic tests, and consistent product regression.

## Inputs and access

- Obtain repository, workflow, test identifiers, failed run IDs, and observation window.
- Define expected platform/matrix variants and a minimum useful sample with the owner.
- Request Actions run/job/log/artifact metadata and source read permissions.
- Read test report artifacts only if approved and safe; prefer sanitized structured fixtures.
- Discover official run-attempt/job/log reads and the project's test-report format.
- Record revision, attempt, seed/order, dependency versions, and runner class where available.
- Never fetch environment secrets or run untrusted artifact-provided executables.

## Evidence-backed workflow

1. Fix exact test IDs, workflow, matrix cell, and sample window.
   Similar display names may refer to different parameterized cases.
2. Enumerate runs and attempts, preserving unsuccessful and cancelled observations.
   A rerun may cover only failed jobs; do not treat it as a full independent test sample.
3. Collect assertion/error signature and test-level outcome per observation.
   A green job without a published test result does not prove the named test passed.
4. Group comparable observations by revision, runner, parameters, and dependencies.
   Preserve sample counts and selection bias caused by rerunning only failures.
5. Compare failures across unchanged revisions and after suspect source changes.
   Consistent new failures after a change support regression, not automatic flakiness.
6. Correlate intermittency with timing, ordering, shared state, resource contention, or network.
   Label missing seed, test order, or reports as unknown rather than guessing.
7. Rank hypotheses and propose an isolated reproduction using the actual project test runner.
   Do not invent test commands; read documented scripts and obtain execution approval.
8. Draft a fix targeting the evidenced mechanism, such as synchronization or state isolation.
   Do not replace assertions with retries or mark required tests optional.
9. After approved implementation, verify repeated comparable runs and normal CI behavior.
   Report remaining failure rate/sample limitations; absence of failures is not certainty.

## Output contract

Return a test investigation brief:

| Test/variant | Run and attempt | Revision/context | Outcome/signature | Hypothesis evidence |
| --- | --- | --- | --- | --- |
| Stable identifier | IDs and links | Comparable cohort | Pass/fail/unknown | Supporting or conflicting |

Include counts, sampling bias, regression comparison, owner, reproduction plan,
proposed mechanism-specific fix, and post-fix verification criteria.
State unresolved infrastructure or missing-report gaps separately.

## Guardrails

- Read-only first; reruns, reproduction execution, test edits, and PRs require approval.
- Never delete, skip, quarantine, or weaken required tests to make CI green.
- Do not claim a single passing rerun proves flakiness or a fix.
- Redact secret-bearing logs and never execute downloaded report content.
- Report expired logs/artifacts, unsupported APIs, permissions, and feature/license limits.
- Do not silently mix revisions or matrix cells; verify the original test after changes.

## Worked example

Hypothetical evidence: test `checkout timeout` fails twice in eight observations on
the same revision, both under parallel execution; reruns pass but omit other matrix cells.
Expected output: supported shared-state/timing hypothesis with rerun-selection bias,
not a confirmed flaky label. Propose approved isolated reproduction and synchronization
review, retain the required test, and verify repeated normal parallel runs after repair.

## Reference

Use the [GitHub workflow runs REST reference](https://docs.github.com/en/rest/actions/workflow-runs) and the repository's documented test-report and runner conventions.
