---
name: ado-branch-policy-drift-auditor
description: "Use this skill when existing Azure DevOps branch policies and bypass permissions must be audited against an approved review and build-validation baseline."
---

# Azure DevOps Branch Policy Drift Auditor

## When and scope

Audit named repositories and protected branches against a supplied baseline.
Replace manual comparison of policy screens and repository permission inheritance.
Do not invent an organizational baseline or automatically harden every branch.
Policy configuration and bypass permissions are separate evidence sources.

## Inputs and access

- Obtain organization, project, repository IDs, branch refs, and baseline version.
- Require explicit baseline rules for reviews, build validation, and accepted exceptions.
- Request repository, policy configuration, build definition, and security ACL read access.
- Identify an authorized security administrator for permission interpretation.
- Discover official Policy Configurations and Git/security read operations.
- Capture policy type IDs and settings; do not rely only on localized display names.
- Record unavailable permission inheritance or group membership as unknown.

## Evidence-backed workflow

1. Fix the audit scope and snapshot time, including exact branch refs.
   Distinguish repository-specific, project-wide, exact, and prefix policy scopes.
2. Enumerate enabled and disabled policy configurations that can match each branch.
   Evaluate blocking versus optional behavior rather than counting policies.
3. Compare reviewer minimums, creator/last-pusher vote handling, and reset behavior.
   Check required reviewers, path filters, and applicable exceptions where configured.
4. Resolve build-validation definition IDs and verify they still identify active pipelines.
   Compare trigger mode, blocking status, path filters, and expiration settings.
5. Inspect status-check, comment-resolution, and work-item requirements in the baseline.
   Mark policies not requested by the baseline as context, not automatically as drift.
6. Inspect bypass-on-push and bypass-on-PR-completion permissions separately.
   Consider inherited/group permissions; unavailable effective rights are an evidence gap.
7. Review a recent representative PR to corroborate observed enforcement.
   One PR is a sample, not proof that every branch or actor is protected.
8. Classify each difference as weakening, strengthening, approved exception, or unknown.
   Attach policy ID, baseline clause, and evidence; prioritize actionable weaknesses.
9. Draft scoped corrections and verification cases for the policy owner.
   After explicit approval, re-read configuration and test behavior in a sandbox PR.

## Output contract

Return one row per baseline clause and branch:

| Branch | Baseline clause | Observed policy/permission | Drift | Evidence | Owner |
| --- | --- | --- | --- | --- | --- |
| Full ref | Versioned expectation | ID and effective setting | Classification | Snapshot link | Reviewer |

Include bypass findings, inherited-access unknowns, exceptions with expiry, and proposed diffs.
Specify how each correction will be verified without affecting production merges.

## Guardrails

- Start read-only; policy edits and permission changes need explicit owner approval.
- Never exercise bypass, merge an unapproved PR, or weaken gates to test enforcement.
- Do not disclose credentials or export unrelated membership information.
- Report missing APIs, policy-type support, licenses, and permission visibility.
- Do not infer effective access from a single explicit allow or ignore inherited rights.
- Verify both configuration and representative enforcement after approved changes.

## Worked example

Hypothetical baseline: `refs/heads/main` requires two reviews and blocking build 12.
Snapshot: review policy requires one vote; build 12 is optional; a release group has
PR-completion bypass without a documented exception.
Expected output: three distinct weakening findings with IDs and owners; propose approval
of narrow corrections and verify with a non-production PR, never use bypass.

## Reference

Consult the official [Policy REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/policy/) and [branch permissions guidance](https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-permissions).
