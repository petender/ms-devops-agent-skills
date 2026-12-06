---
name: github-actions-permission-minimizer
description: "Use this skill when existing GitHub Actions workflows need least-privilege token, scoped-secret, and action-pinning review with a tested change proposal."
---

# GitHub Actions Permission Minimizer

## When and scope

Review existing workflows and called workflows at a specified revision.
Replace manual tracing of token scopes, secret references, and third-party action refs.
Do not add scanners, create OIDC trust, or rewrite the CI architecture.
Treat event context and untrusted code execution as part of the permission boundary.

## Inputs and access

- Obtain repository, workflow paths, revision, event types, and expected job behavior.
- Request workflow/source, Actions settings, run/log, and secret-name metadata read access.
- Organization or environment settings may require separate authorized readers.
- Discover GitHub read tools and official workflow-permission/settings endpoints.
- Read only secret names, scope, and selected-repository metadata, never values.
- Record reusable workflow dependencies, local actions, and composite-action sources.
- Define an approved sandbox and expected functional tests before any proposed execution.

## Evidence-backed workflow

1. Trace each workflow's jobs, events, and called workflows at recorded refs.
   Identify `pull_request_target` or other privileged contexts that touch untrusted input.
2. Read repository/organization default token permissions and event-specific restrictions.
   Do not infer effective permissions solely from the absence of a YAML permissions block.
3. Resolve workflow/job `permissions` and reusable-call boundaries.
   Explicit permission maps leave unspecified scopes at none; called workflows cannot elevate them.
4. Map each requested scope to an observed operation or documented action requirement.
   Distinguish repository reads, status writes, package publishing, and identity-token requests.
5. Trace secret references and inherited secret forwarding through called workflows.
   Separate repository, organization, and environment scope; availability is not necessity.
6. Inspect action refs and transitively executed action code where accessible.
   Recommend verified full commit pins for third-party actions and a maintainable update process.
7. Identify excess scopes and avoidable secret exposure with file/job evidence.
   Unknown action behavior needs owner review, not a guessed permission removal.
8. Draft a small reviewed PR/diff with per-job scopes and verified pins.
   Require explicit approval before file edits, PR creation, settings changes, or trial runs.
9. Verify representative trusted and untrusted event paths in an approved sandbox.
   Confirm intended operations, denied unnecessary writes, and preserved required checks.

## Output contract

Return a job-level permission and exposure table:

| Workflow/job | Context | Current scope/secret reference | Required operation | Proposed reduction | Test |
| --- | --- | --- | --- | --- | --- |
| Path/revision | Event and trust | Metadata only | Evidence-backed need | Diff proposal | Expected outcome |

Include action pin verification, inherited-secret paths, unresolved source access,
reviewer approval, rollback, and a functional regression checklist.
Do not include actual secret values or raw authenticated log output.

## Guardrails

- Read-only first; modifications, PR creation, settings changes, and runs require approval.
- Never execute untrusted fork code with privileged tokens or secrets to test safety.
- Do not remove required checks or silently switch event triggers to make a test pass.
- Do not request secret values, mint tokens, or introduce replacement credentials.
- Report inaccessible called workflows, missing APIs, permissions, and plan-dependent features.
- Verify each removed scope against intended behavior; pin a verified commit, never a guessed SHA.

## Worked example

Hypothetical evidence: a build-only job inherits write-all defaults, while a separate
release job publishes packages and references an environment secret.
Expected output: propose `contents: read` for build and justified release-specific
scopes; retain environment gating, verify third-party action pins, and test both paths.
Do not add security scanners or grant package writes to every job.

## Reference

Use [GitHub automatic token authentication](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication) and [secure use guidance](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions).
