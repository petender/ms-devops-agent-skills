---
name: azure-policy-compliance-remediator
description: "Use this skill when the user asks to explain Azure Policy noncompliance and plan safe remediation for specific assignments and resources."
---

# Azure Policy Compliance Remediator

## When and scope

- Investigate existing noncompliance; do not author a broad policy baseline.
- Replace manual comparison of compliance rows, assignment parameters, and resource settings.
- A compliance row is an evaluation result, not sufficient proof of its current cause.
- Never disable an assignment or weaken a definition to obtain a green dashboard.

## Inputs and access

- Obtain tenant, subscription, exact resource IDs, assignment IDs, and evaluation window.
- Request read access to policy states, definitions, assignments, initiatives, and resources.
- Record exclusions, exemptions, enforcement mode, definition versions, and parameter values.
- Separate read permissions from remediation creation, resource writes, and identity role grants.
- Ask for the approved desired configuration, IaC repository, owner, and change window.
- Read only first; redact sensitive parameter values and never display credentials.

## Evidence workflow

1. Read policy compliance details and timestamp for each resource/assignment/reference ID.
2. Resolve initiative references to the actual definition and effective assignment parameters.
3. Compare evaluated expressions, aliases, existence conditions, and actual resource properties.
4. Check whether evaluation lag, an exemption, or unsupported resource behavior explains the row.
5. Classify the effective effect: audit, deny, auditIfNotExists, deployIfNotExists, or modify.
6. For deployIfNotExists, identify the missing related resource and deployment template behavior.
7. For modify, inspect supported operations and conflict behavior for the resource/API version.
8. Check the assignment managed identity, scope, and required role definitions.
9. Do not grant roles merely because remediation failed; identify the denied operation first.
10. For existing resources eligible for remediation, propose a bounded remediation task.
11. For audit/deny or unsupported modifications, propose a manual or authoritative IaC correction.
12. Treat exemptions as separately justified, time-bounded governance decisions with approvers.

## Execution and verification

- Use current [Azure Policy remediation documentation](https://learn.microsoft.com/azure/governance/policy/how-to/remediate-resources).
- Discover supported portal/API/CLI operations for the effect; do not invent a remediation verb.
- Approval must identify exact resources, assignment, identity grants, and expected deployments.
- Preview resulting template/configuration changes and retain an approved rollback or recovery path.
- Execute only the approved task or pipeline; stop on scope expansion or unexpected writes.
- Capture per-resource task status, deployment errors, denied actions, and correlation identifiers.
- Re-read actual properties, then request or await a supported compliance reevaluation.
- Verify the exact predicate is satisfied; a completed deployment alone is not compliance proof.
- Report stale evaluations, missing permissions, and unsupported effects as unresolved, not compliant.

## Output contract

Produce a table with resource ID, assignment/reference ID, evaluation time, predicate,
observed cause, effect, proposed action, identity requirements, approver, and verification.
Include evidence references, excluded resources, unresolved causes, and task/deployment IDs.
Separate approved actions from proposals and never include secret property values.

## Worked example — hypothetical fixture

- Input: `rg-payments` has a storage account missing a diagnostic setting.
- Fixture evidence: initiative reference `logs` uses deployIfNotExists; evaluation is 09:00 UTC.
- Its existence condition requires a specific workspace; that setting is currently absent.
- The assignment identity lacks the required write at the target scope.
- Output: propose the narrowly scoped grant and remediation for that account, pending approval.
- Do not alter the workspace parameter or exempt the account to suppress the failure.
- After approved execution, verify the destination and enabled categories, then reevaluate.
- Expected result: a new compliant evaluation for `logs`, or an explicit unresolved failure.
