---
name: azure-cloud-change-impact-assessor
description: "Use this skill when the user asks to assess the operational blast radius of an Azure IaC pull request using plan or what-if and dependency evidence."
---

# Azure Cloud Change Impact Assessor

## When and scope

- Assess a concrete PR's operational consequences; do not perform a generic module code review.
- Replace manual translation of resource diffs into service, dependency, and deployment risks.
- A plan/what-if is scoped evidence, not an exhaustive simulation of application behavior.
- No destructive change is approved merely because its preview command succeeded.

## Inputs and access

- Obtain PR URL, immutable head/base commits, target environment, and intended outcome.
- Request repository/PR, pipeline/preview, live resource, dependency, and policy reads.
- Identify exact parameters/workspace/backend, provider/tool versions, and preview timestamp.
- Obtain service owners, SLOs, deployment identity, maintenance window, and recovery requirements.
- Plans and parameters may reveal secrets; handle in approved storage and redact output.
- Read only first; preview execution may need broader permissions and must be explicitly authorized.

## Evidence workflow

1. Confirm the preview corresponds to the current PR head, environment, scope, and parameter set.
2. Reject stale evidence after new commits, changed state, or changed parameters; request a fresh preview.
3. Read creates, updates, deletes, replacements, unknowns, and excluded/targeted resources separately.
4. For Terraform, identify replacement reasons and lifecycle ordering from the actual plan.
5. For Bicep, inspect deployment mode/scope, conditional resources, and what-if limitations.
6. Investigate deletes/replacements for data loss, identity changes, endpoint changes, and downtime.
7. Map inbound consumers and outbound dependencies beyond the preview's resource set.
8. Check DNS, networking, private endpoints, keys, backup, storage, and shared-service dependencies.
9. Evaluate permission additions/removals and the deployment identity's required operations.
10. Check policy, locks, quota, SKU restrictions, and peak old/new overlap.
11. Ask service owners about application contracts not expressed in IaC, including retry and cache behavior.
12. Identify migrations, irreversible changes, and recovery constraints before proposing approval.
13. Distinguish confirmed resource effects from inferred service impact and unsupported preview fields.
14. Rank risks using dependency evidence and business criticality, not only the number of changed resources.

## Approval and verification

- Use [Bicep what-if guidance](https://learn.microsoft.com/azure/azure-resource-manager/bicep/deploy-what-if) and [Terraform plan guidance](https://developer.hashicorp.com/terraform/cli/commands/plan).
- Inspect provider/data-source execution safety and discover current preview support before running it.
- Do not apply plans, broaden permissions, or remove locks as part of impact assessment.
- Approval names exact commit, preview, target scope, destructive effects, mitigation, and recovery.
- Recheck preview freshness and dependencies immediately before the approved deployment.
- Stop when the approved artifact/commit changes or newly discovered dependencies expand impact.
- After deployment, verify expected resource diffs plus owner-approved application and dependency tests.
- Compare SLO/error indicators with the baseline and confirm retained resources remain healthy.
- Surface unknown plan values, inaccessible consumers, denied reads, and incomplete service modeling.

## Output contract

Return an impact matrix: changed resource/property, preview action, evidence/commit/time,
consumer/dependency, service consequence, permission effect, reversibility, owner, and confidence.
Include blockers, mitigation gates, recovery, approval scope, and post-change acceptance criteria.
State which effects the preview cannot determine and what further evidence is required.

## Worked example — hypothetical fixture

- Input: a PR replaces a database private endpoint and changes a role assignment.
- What-if shows the replacement, but an external reporting consumer is outside the template.
- Owner evidence shows DNS caching could outlast the endpoint replacement window.
- Output: require a fresh preview, consumer/DNS transition test, and permission-impact approval.
- Do not conclude zero downtime from a small resource diff.
- Success requires expected endpoint/role state and reporting/application checks after the approved change.
