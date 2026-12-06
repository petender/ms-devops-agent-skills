---
name: azure-iac-drift-investigator
description: "Use this skill when Azure resources differ from expected IaC and the user needs authoritative ownership, drift evidence, and an approved reconciliation plan."
---

# Azure IaC Drift Investigator

## When and scope

- Investigate named resource drift; do not generate or broadly review IaC modules.
- Replace manual correlation of live Azure properties, state, repository commits, and deployments.
- A repository with similar resource names is not proof it owns the resource.
- Do not edit state, import resources, or apply a plan blindly to make differences disappear.

## Inputs and access

- Obtain exact Azure IDs, suspected changes, observation time, and approved desired state.
- Request resource/deployment/activity reads and Azure DevOps or GitHub repository/run reads.
- Identify repository path, commit, parameters, workspace/backend, provider versions, and pipeline.
- State and plan files may contain secrets; use approved secure handling and redact outputs.
- Request required preview permissions separately from deployment/write permissions.
- Read only first; do not persist or print backend credentials, state secrets, or sensitive parameters.

## Evidence workflow

1. Map each resource to a deployment record, pipeline run, IaC address/module, and owner.
2. Confirm the exact subscription, region, environment, parameter set, and repository commit.
3. For Terraform, verify backend/workspace identity and state ownership through authorized access.
4. For Bicep, map deployment scope and parameters; Bicep has no Terraform-style state ownership.
5. Compare live values with the last approved desired configuration and deployment evidence.
6. Read activity logs for relevant changes, recording actor/type/time without attributing intent.
7. Classify differences as configuration drift, provider normalization, runtime-managed state, or unknown.
8. Check lifecycle ignore rules, service-generated values, policy effects, and external controllers.
9. Run a Bicep what-if through the documented scoped workflow with approved parameters.
10. For Terraform, use an authorized plan with the correct backend and read-refresh permissions.
11. Plans can acquire locks, expose secrets, or invoke provider/data-source logic; inspect execution safety first.
12. Do not apply refresh-only changes or modify state as part of diagnosis.
13. Record preview creation time, versions, commit, variables, and any unknown/incomplete results.
14. Ask owners whether observed differences are approved operational changes or unwanted drift.

## Reconciliation and verification

- Consult [Bicep what-if guidance](https://learn.microsoft.com/azure/azure-resource-manager/bicep/deploy-what-if) and [Terraform plan documentation](https://developer.hashicorp.com/terraform/cli/commands/plan).
- Discover current tooling capabilities; previews are not exhaustive guarantees of behavior.
- Choose explicitly: restore approved desired state, codify an approved live change, or defer investigation.
- Approval names exact resources/properties, authoritative source changes, plan, and deployment scope.
- Do not use import, state removal, force-unlock, or direct state edits to conceal ownership uncertainty.
- Apply approved source changes through the owning Azure DevOps/GitHub pipeline.
- Re-read live properties and rerun the same scoped preview after the approved reconciliation.
- Verify the intended diff is resolved without overwriting runtime-managed or shared properties.
- Surface denied reads, stale state, ambiguous ownership, and preview limitations as blockers.

## Output contract

Return a drift ledger: resource ID, IaC address/path, repository/commit/run, backend or scope,
approved desired value, redacted observed difference, change evidence, classification, and confidence.
Include chosen reconciliation, owner approval, preview time, unresolved fields, and verification.
Keep desired-state approval separate from merely observed live configuration.

## Worked example — hypothetical fixture

- Input: an app service setting differs from a Bicep deployment linked to an Azure DevOps run.
- Activity evidence shows an emergency change; the owner confirms it is now desired.
- What-if proposes reverting it because the repository was never updated.
- Output: propose an approved source correction, then pipeline deployment and fresh what-if.
- A separate Terraform-managed resource has an unknown workspace and remains blocked.
- Success means the app's approved desired state matches live evidence, not all diffs forcibly erased.
