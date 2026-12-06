---
name: azure-tag-ownership-reconciler
description: "Use this skill when the user asks to reconcile missing or conflicting Azure ownership and cost-allocation tags using approved authoritative records."
---

# Azure Tag Ownership Reconciler

## When and scope

- Reconcile defined ownership/cost keys; do not infer owners from names or activity.
- Replace manual matching of Azure tags with service catalogs, cost centers, and IaC defaults.
- Resource-group or subscription tags do not automatically appear on every resource.
- Current resource tagging does not retroactively rewrite historical cost-record tags.

## Inputs and access

- Obtain subscription/resource scope, required keys, allowed values, and inventory time.
- Request resource/tag reads and approved ownership-source access with appropriate boundaries.
- Identify the authoritative service catalog, team registry, cost-center mapping, and its owner.
- Ask for explicit precedence, inheritance, exceptions, and shared-service allocation rules.
- Identify IaC repositories/pipelines responsible for managing tags and any modify policies.
- Read only first; use approved team identifiers rather than personal details or secrets.

## Evidence workflow

1. Inventory exact resource IDs, types, current tags, resource-group tags, and policy effects.
2. Check current tag support and limitations for each resource type; unsupported does not mean noncompliant.
3. Map resources to authoritative service/owner entries using approved stable identifiers.
4. Preserve source record ID, source timestamp, mapping method, and authority owner.
5. Identify missing, invalid, conflicting, stale, and unsupported tag findings separately.
6. Treat inferred name/email/activity matches as hypotheses requiring owner confirmation.
7. Mark unknown ownership for escalation; never guess a plausible team to fill the field.
8. Apply inheritance only where an approved rule or effective policy explicitly establishes it.
9. Check whether IaC, a deployment pipeline, or modify policy will overwrite a manual correction.
10. Inspect shared resources with multiple consumers; do not assign a single cost center arbitrarily.
11. Verify reserved keys, value constraints, and service-specific tag behavior before drafting a patch.
12. Produce merge-only proposed changes that preserve unrelated keys and explicit removals separately.
13. Compare cost exports with tag collection dates; document historical gaps and any separate allocation rules.
14. Do not claim a new tag repairs past billing attribution or guarantees instant export visibility.

## Approval and verification

- Use [Azure resource tag guidance](https://learn.microsoft.com/azure/azure-resource-manager/management/tag-resources).
- Discover supported tag operations and resource-type limitations; do not use a universal write blindly.
- Approval names exact resource IDs, key/value changes, authoritative source, and exceptions.
- Prefer correcting authoritative IaC or policy inputs instead of creating persistent manual drift.
- Recheck source ownership and current tags before an approved merge to avoid overwriting concurrent edits.
- Record previous values and scoped recovery instructions.
- Verify exact keys/values on each supported resource and ensure unrelated tags remain unchanged.
- Inspect subsequent deployment behavior and future cost exports after their documented delay.
- Surface denied reads, conflicting authorities, unsupported types, and unresolved ownership.

## Output contract

Return a reconciliation table: resource ID/type, current tags, desired approved values,
authority/source time, inheritance rule, managing system, support status, owner, and action.
Include unknown-owner queue, exact proposed merges, approval, verification, and historical-cost caveat.
Separate confirmed source mappings from unapproved suggestions.

## Worked example — hypothetical fixture

- Input: `rg-web` is tagged `team-a`, but the approved catalog maps one contained app to `team-b`.
- No inheritance policy exists; the app's IaC still specifies `team-a`.
- A shared network resource has no approved single-owner mapping.
- Output: propose the app's IaC correction to `team-b`; leave the shared owner unknown for review.
- Preserve the resource-group value and unrelated app tags unless separately approved.
- Verify the next deployment's tags; prior month's export remains historical evidence, not rewritten data.
