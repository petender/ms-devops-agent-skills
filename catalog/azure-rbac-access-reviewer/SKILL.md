---
name: azure-rbac-access-reviewer
description: "Use this skill when the user asks to review Azure resource access and propose least-privilege changes with owner-confirmed evidence."
---

# Azure RBAC Access Reviewer

## When and scope

- Review a specified resource hierarchy; do not equate role listings with effective access.
- Replace manual reconciliation of direct assignments, ancestors, group access, and PIM.
- This is an Azure RBAC review, not a complete review of every service data-plane ACL.
- Never remove access solely because logs show apparent inactivity.

## Inputs and access

- Obtain tenant, exact scopes, review period, principal IDs, and authoritative owners.
- Request role-assignment and role-definition read access at each relevant ancestor.
- Group/transitive membership and PIM reads need separate directory permissions and features.
- Record unavailable directory consent, licensing, PIM history, and management-group visibility.
- Request business purpose, required operations, emergency access, and automation dependencies.
- Read only first; do not export tokens, credentials, or unnecessary personal information.

## Evidence workflow

1. List direct assignments and inspect subscription and management-group inheritance.
2. Preserve assignment ID, principal ID/type, role definition, scope, and source ancestor.
3. Expand custom roles into actions, notActions, dataActions, and notDataActions.
4. Treat notActions as role exclusions, not a universal deny across all assigned roles.
5. Resolve group/transitive access only where authorized; mark hidden membership unknown.
6. Distinguish PIM eligible, activated, and permanent assignments with observed time bounds.
7. Capture assignment conditions and condition version; assess their resource/action applicability.
8. Inspect deny assignments where visible; do not propose deleting system-managed denials.
9. Identify service-specific data-plane permissions outside RBAC that need a separate review.
10. Correlate permitted activity records with pipelines, service principals, and owner testimony.
11. Explain collection-window and logging gaps; lack of observed use is not proof of no need.
12. Map confirmed required operations to a narrower role and scope, considering combined grants.
13. Have owners confirm break-glass, deployment, backup, and DR dependencies before proposing change.

## Approval and verification

- Consult [Azure RBAC overview](https://learn.microsoft.com/azure/role-based-access-control/overview) and current PIM documentation.
- Discover applicable APIs for each scope; distinguish directory roles from Azure resource roles.
- Changes require explicit approval for assignment IDs, replacement roles, scope, and timing.
- Prefer staged replacement and owner-tested access before withdrawing a required grant.
- Do not auto-activate PIM, alter groups, or change role conditions as part of a read-only review.
- Plan recovery through an authorized administrator; do not assume the agent can restore access.
- After an approved change, reread assignments and test required operations with the owner.
- Verify unauthorized operations remain unavailable using approved non-destructive tests.
- Surface propagation delay, denied reads, and unknown effective access as unresolved limitations.

## Output contract

Return an access matrix: principal, assignment ID, role, direct/inherited/group/PIM source,
scope, conditions, deny evidence, business owner, required operations, and confidence.
Add owner-confirmed recommendations with approvers, dependency checks, and recovery steps.
Keep observed inactivity separate from business justification and actual permission coverage.

## Worked example — hypothetical fixture

- Input: a deployment identity appears as subscription Contributor in a project review.
- Evidence: the assignment is inherited from a group; only 14 days of activity are available.
- PIM eligibility and transitive membership are unreadable with the current consent.
- Owner confirms deployment only into `rg-orders`, but shared DR automation is unreviewed.
- Output: propose an owner-tested resource-group role; retain current access pending DR review.
- Mark PIM and group coverage unknown rather than claiming the principal is overprivileged.
- Expected verification: approved deployment succeeds and the final access matrix reflects inheritance.
