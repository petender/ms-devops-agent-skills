---
name: ado-pipeline-duration-optimizer
description: "Use this skill when an existing Azure DevOps pipeline is slow and measured critical-path or cache evidence is needed to justify and verify targeted improvements."
---

# Azure DevOps Pipeline Duration Optimizer

## When and scope

Optimize a measured existing pipeline, not generic YAML authoring.
Replace manual duration spreadsheets and speculative cache or parallelism advice.
Separate developer feedback time, queue wait, execution time, and deployment gate wait.
Preserve required tests, security controls, artifact integrity, and deployment semantics.

## Inputs and access

- Obtain organization, project, pipeline, target branch, and representative run window.
- Define the target metric and acceptable cost, reliability, and concurrency bounds.
- Request run/timeline, sanitized log, test-result, and repository read permissions.
- Collect agent class, source revisions, workload size, parameters, and dependency versions.
- Discover official Build timeline/log read tools and available organization capacity views.
- Require enough comparable runs to describe variability; state sample limits.
- Do not fetch cache contents, secret values, or credentials.

## Evidence-backed workflow

1. Establish a baseline cohort with comparable branch, workload, agent, and parameters.
   Exclude or separately report failed, cancelled, gate-waiting, and manual reruns.
2. Extract queue, stage, job, and task timestamps from timelines.
   Keep wall-clock duration distinct from the sum of parallel task durations.
3. Reconstruct dependency edges from the recorded pipeline/template revision.
   Identify the longest dependency path; overlapping jobs cannot be summed blindly.
4. Attribute time on that path to restore, build, test, transfer, or external wait.
   Correlate duration anomalies with workload and agent changes before proposing fixes.
5. Inspect existing cache tasks and redacted hit/miss evidence.
   Distinguish exact/inexact hits, save time, key churn, and download overhead.
6. Inspect repeated work, artifact transfer, and eligible concurrency constraints.
   Recommend parallelism only where dependencies, licenses, and resources permit it.
7. Rank bounded changes by measured opportunity, risk, cost, and expected mechanism.
   Do not promise numeric savings without a measured experiment.
8. Draft one approved experiment or PR at a time with rollback and correctness checks.
   Route substantial YAML changes to the existing pipeline authoring skill.
9. Compare before/after cohorts under matching conditions.
   Report median and tail duration, sample counts, failure rate, and cost/concurrency effects.

## Output contract

Return a performance brief:

| Bottleneck | Baseline evidence | Proposed experiment | Risks | Verification |
| --- | --- | --- | --- | --- |
| Critical-path segment | Run IDs and timing distribution | Bounded change | Reliability/cost | Comparable cohort |

Include queue versus execution breakdown, dependency path, cache hit evidence,
sample exclusions, approved change scope, and rollback condition.
Mark benefit estimates as hypotheses until after the controlled comparison.

## Guardrails

- Read-only first; workflow edits, cache deletion, and trial runs need explicit approval.
- Never remove required tests, scans, approvals, or isolation to improve reported speed.
- Keep cache trust boundaries intact; do not share privileged data with untrusted runs.
- Never disclose secret-derived keys, log secrets, or cache payloads.
- Report unavailable timing APIs, entitlement data, licenses, or comparison evidence.
- Do not silently compare unlike workloads or claim total task time equals elapsed time.

## Worked example

Hypothetical baseline: ten comparable runs have a 14-minute median execution path;
restore takes six minutes with mostly cache misses caused by an unnecessary key input.
Expected output: propose a reviewed key correction preserving dependency-lock identity.
After approval, compare ten matching runs, verify tests/artifacts, and report observed
duration and cache behavior rather than assuming a six-minute saving.

## Reference

Use [Azure Pipelines caching guidance](https://learn.microsoft.com/en-us/azure/devops/pipelines/release/caching) and the official [Build REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/).
