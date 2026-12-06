---
name: ado-work-item-release-readiness
description: "Use this skill when a chosen Azure DevOps release backlog needs evidence-linked hygiene and readiness suggestions without inventing requirements or automatically closing work items."
---

# Azure DevOps Work Item Release Readiness

## When and scope

Review a user-selected release backlog or explicit work-item ID set.
Replace manual release-triage checks for stale items, owners, hierarchy, and criteria.
Do not perform general organization-wide administration or redefine product requirements.
Backlog hygiene is not proof that a release is deployable.

## Inputs and access

- Obtain organization, project, selected release/query/iteration, and work-item types.
- Require an explicit scope definition and release date or review checkpoint.
- Record process-specific state mapping, stale threshold, and hierarchy expectations.
- Request work-item, relation, query, and scoped revision read permissions.
- Discover official Work Item Tracking query and batch/read operations.
- Include only relevant owner metadata; avoid unrelated personal information.
- Treat release inclusion and acceptance criteria as owner-confirmed business context.

## Evidence-backed workflow

1. Resolve the selected backlog into IDs and retain the query/scope snapshot.
   Do not broaden the scope to unrelated projects or historical backlogs.
2. Read state, assignment, changed date, parent relations, and criteria fields.
   Use the project's actual process fields; absent fields differ from empty criteria.
3. Compare age with the agreed stale threshold and release checkpoint.
   Old but deliberately stable items are not automatically stale.
4. Flag missing or unavailable owners and route confirmation to the release lead.
   Do not infer inactivity from personal absence or select a new assignee by guessing.
5. Check parent links against the chosen release hierarchy.
   Report broken, missing, out-of-scope, or intentionally exceptional relationships.
6. Identify possible duplicates using scope, title, description, and relation evidence.
   Similar titles are candidates, not confirmed duplicate requirements.
7. Flag empty or non-verifiable acceptance criteria using owner-supplied standards.
   Suggest questions or a checklist, never fabricate product behavior or test requirements.
8. Prioritize unresolved hygiene issues by stated release impact and owner confirmation.
   Distinguish release-blocking policy violations from informational cleanup suggestions.
9. Produce proposed edits and verification steps without applying them.
   After explicit approval, preserve item revisions and re-read any owner-applied updates.

## Output contract

Return a scoped readiness table:

| Work item | Finding | Evidence | Suggested question/action | Owner | Release significance |
| --- | --- | --- | --- | --- | --- |
| ID/link | Stale, owner, parent, possible duplicate, criteria | Field/revision | Proposal only | Confirmed or unknown | Policy-backed or informational |

Include query scope, process assumptions, exclusions, and unanswered product questions.
Provide a short release-lead summary; never call hygiene completion a deployment approval.
Leave closure, reassignment, duplicate linking, and requirement decisions to authorized owners.

## Guardrails

- Read-only first; edits, comments, relations, reassignment, and closure need explicit approval.
- Never automatically close items, collapse duplicates, or fabricate acceptance criteria.
- Do not expose secrets in descriptions or unnecessary personal data.
- Report missing query/API access, process-field visibility, and permission/license constraints.
- Never silently map custom states to standard meanings or broaden the chosen release.
- Verify approved changes at new revisions and retain unconfirmed findings as questions.

## Worked example

Hypothetical scope: release R12 includes items 101, 102, and 103.
Item 101 lacks an owner; 102 has empty criteria; 103 resembles 102 but targets another OS.
Expected output: owner-confirmation request for 101, criteria questions for 102, and
a possible-duplicate review for 103, not automatic closure or invented requirements.

## Reference

Use the official [Work Item Tracking REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/wit/) and the project's configured process documentation.
