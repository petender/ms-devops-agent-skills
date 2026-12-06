---
name: github-deployment-environment-auditor
description: "Use this skill when existing GitHub deployment environments need reviewer, branch-restriction, secret-metadata, and plan-dependent protection audit."
---

# GitHub Deployment Environment Auditor

## When and scope

Audit named existing environments against a supplied release-control baseline.
Replace manual comparison of environment settings, secret names, and workflow consumers.
Do not choose deployment strategies, create cloud identity, or author deployment YAML.
Feature availability depends on repository visibility, account plan, and current GitHub support.

## Inputs and access

- Obtain repository, environments, baseline version, and workflow revisions in scope.
- Record repository visibility, plan, approved release refs, and allowed reviewers.
- Request environment/protection/branch-policy/source readers and secret-name metadata access.
- Review organization secrets only when separately authorized and relevant.
- Discover official environment, deployment branch policy, and secret metadata read operations.
- Do not request environment secret values or raw variable values.
- Identify release and environment owners for exception and remediation approval.

## Evidence-backed workflow

1. Inventory environments by stable identifier and exact name.
   Include unexpected names and missing expected environments without creating them.
2. Trace workflow jobs referencing each environment at recorded revisions.
   Resolve names only when expressions are determinable; retain dynamic targets as unknown.
3. Read required-reviewer, self-review, wait-timer, and protection-rule settings.
   Do not assume every listed reviewer must approve; inspect actual GitHub semantics.
4. Inspect deployment branch/tag restrictions and configured patterns.
   Compare allowed refs with the baseline and verify supported matching behavior.
5. Read administrator-bypass and custom protection metadata where available.
   Installed custom protection and approval requirements may be feature/plan dependent.
6. Inventory environment secret names, creation/update metadata, and relevant scope overlaps.
   Metadata age or name does not prove validity, usage, or that rotation is required.
7. Correlate a representative deployment/review history with configured protections.
   Confirm the workflow actually targets the environment; a similarly named job is not enough.
8. Classify policy gaps, naming drift, scope exposure, approved exceptions, and unknowns.
   Separate unavailable plan features from misconfigured supported settings.
9. Draft narrow owner-approved corrections and sandbox verification cases.
   After explicit approval, re-read settings and verify reviewer/ref behavior without bypass.

## Output contract

Return an environment control matrix:

| Environment | Workflow consumer | Control | Observed setting | Baseline delta | Evidence/owner |
| --- | --- | --- | --- | --- | --- |
| Name/ID | Path/job/ref | Review, refs, secrets metadata | Current or unavailable | Gap/exception/unknown | Snapshot |

Include feature/plan limitations, dynamic-name unknowns, metadata-only secret inventory,
bypass findings, proposed changes, and representative allowed/blocked-ref verification.
Do not report the environment as secure solely because it has reviewers.

## Guardrails

- Start read-only; environment edits, secret changes, PRs, and deployment tests need approval.
- Never approve deployments, remove protections, or bypass reviewers to validate behavior.
- Never reveal or fetch secret values; timestamps do not establish credential health.
- Do not silently create a replacement environment or change deployment strategy.
- Report missing API visibility, plan limitations, permissions, and unsupported protection types.
- Verify actual environment targeting and restrictions after approved changes.

## Worked example

Hypothetical baseline: `production` allows only `main` and requires independent review.
Snapshot: a workflow targets `production`, branch restrictions permit all branches,
and reviewer metadata exists but self-review prevention is disabled.
Expected output: two baseline deltas with owner approval and sandbox verification cases.
Secret names are inventoried only; no secret values or deployment approvals are requested.

## Reference

Use [GitHub deployment environments guidance](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment) and the [environments REST reference](https://docs.github.com/en/rest/deployments/environments).
