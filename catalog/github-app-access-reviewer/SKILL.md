---
name: github-app-access-reviewer
description: "Use this skill when installed GitHub Apps need permission, selected-repository, ownership, and dependency review before explicitly approved access reduction or revocation."
---

# GitHub App Access Reviewer

## When and scope

Review installed GitHub Apps for a named organization or account and repository scope.
Replace manual installation settings, vendor-owner, and integration-dependency reconciliation.
Do not conflate installed GitHub Apps with OAuth app grants or personal access tokens.
Last observed activity does not establish whether an installation is necessary.

## Inputs and access

- Obtain installation/account scope, repository list, baseline, and review period.
- Request authorized installation/settings metadata and scoped repository read access.
- Audit-log access is optional and may require organization role and plan support.
- Discover supported GitHub App installation reads or owner-provided settings exports.
- Authentication requirements differ by endpoint; do not mint an app token just for inventory.
- Record technical/business owners, vendor identity, purpose, and accepted exceptions.
- Never request private keys, webhook secrets, installation tokens, or credential payloads.

## Evidence-backed workflow

1. Inventory installations by installation ID, app ID/slug, account, and suspended state.
   Different installations of the same app can have different repository access.
2. Read granted repository/organization permissions and event subscription metadata.
   Distinguish granted permissions from newly requested permissions awaiting owner acceptance.
3. Capture all-repositories versus selected-repositories access and actual selected IDs.
   If an endpoint cannot expose the list with current credentials, record the gap.
4. Map installation purpose to CI checks, deployment automation, issue workflows, or compliance.
   Link app-origin checks or known integration configuration where available.
5. Confirm business and technical ownership using approved owner metadata.
   Unknown ownership requires follow-up, not immediate removal.
6. Review available audit/event evidence within retention and plan limits.
   Note the observation window; absence of recent events is not proof of no dependency.
7. Compare each permission and repository grant with owner-confirmed needs.
   Consider periodic jobs, disaster recovery, dormant release branches, and external dependencies.
8. Classify justified, excessive, unowned, exception-approved, or unknown access.
   Propose selected-repository reduction, owner review, suspension, or revocation only with impact analysis.
9. After explicit approval and authorized owner execution, re-read installation access.
   Verify dependent checks/integrations and recovery arrangements; report incomplete verification.

## Output contract

Return an installation review matrix:

| Installation/app | Granted permissions | Repository selection | Purpose/owner evidence | Finding | Approved next step |
| --- | --- | --- | --- | --- | --- |
| Stable IDs | Current metadata | All/selected plus IDs | Confirmed or unknown | Classification | Owner action proposal |

Include pending permission requests, event-window caveats, dependency risks,
exception expiry, proposed scope changes, approval owner, and verification checklist.
Separate GitHub-provided installation metadata from inferred integration usage.

## Guardrails

- Start read-only; permission acceptance, scope edits, suspension, and revocation need approval.
- Never uninstall or reduce access solely because the last observed event is old.
- Do not confuse app publisher, installation administrator, and internal service owner.
- Never expose private keys, tokens, webhook secrets, or unrelated private repository metadata.
- Report unsupported APIs/authentication, missing selected-repo visibility, audit licenses, and permissions.
- Do not silently substitute OAuth inventory; verify actual installation scope and dependent behavior.

## Worked example

Hypothetical evidence: app installation 77 has checks write on all repositories,
but its confirmed owner supports release checks in two repositories; audit logs show
no events for 30 days and the next release is quarterly.
Expected output: owner review of selected-repository reduction with dependency checks,
not immediate revocation based on inactivity. Apply only after explicit approval and
verify the next safe release-check invocation in a sandbox.

## Reference

Use [GitHub App permissions guidance](https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps) and the [GitHub Apps REST reference](https://docs.github.com/en/rest/apps/apps).
