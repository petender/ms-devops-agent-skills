---
name: azure-orphaned-resource-cleanup-planner
description: "Use this skill when the user has Azure cleanup candidates and needs a dependency-safe retirement change plan with exact resource approvals."
---

# Azure Orphaned Resource Cleanup Planner

## When and scope

- Turn suspected unused resources into reviewed retirement plans, not generic savings advice.
- Complement rightsizing recommendations by proving dependencies, approvals, and safe sequencing.
- Replace manual validation of attachment state, owners, shared use, retention, and recovery.
- Missing utilization or an unattached state is not proof a resource is orphaned.

## Inputs and access

- Obtain exact candidate IDs, candidate reason, inventory timestamp, and proposing owner.
- Request resource/dependency, activity, metrics, lock, backup, and IaC read access.
- Obtain workload owners, DR design, retention obligations, and approved decommission record.
- Identify shared services, snapshots, reservations, licenses, and external consumers.
- Deletion, detachment, lock changes, and backup operations require distinct explicit approval.
- Read only first; do not export data, access keys, connection strings, or private disk content.

## Evidence workflow

1. Re-read candidate identity, type, provisioning state, attachment, tags, and managing IaC.
2. Build both inbound consumer and outbound dependency edges with evidence and observation time.
3. Check service-specific references: NIC/IP bindings, disk attachments, DNS, pipelines, and identities.
4. Include dependencies outside the candidate resource group and outside Azure where evidenced.
5. Inspect recent usage and activity with telemetry coverage; no data remains unknown.
6. Ask owners about scheduled, seasonal, emergency, standby, and DR use.
7. Preserve snapshots and backup retention that support recovery, legal hold, or audit requirements.
8. Inspect locks and policy protections; a lock signals review, not permission to remove it.
9. Identify shared networks, monitoring, encryption, and identity dependencies that must be excluded.
10. Confirm source IaC/pipeline retirement prevents recreation and does not affect retained consumers.
11. Require owner-confirmed decommission evidence before classifying a resource as eligible.
12. Design reversible quarantine or disablement only where the service supports it and it is approved.
13. Define backup/export recovery capability, dependencies, deadlines, and irreversible steps.
14. Order exact resource retirement by dependencies; do not assume resource-group deletion is safe.

## Approval and verification

- Use [Azure resource management guidance](https://learn.microsoft.com/azure/azure-resource-manager/management/overview) and service-specific deletion documentation.
- Discover actual delete/restore semantics; soft delete and snapshots are not universal recovery.
- Approval enumerates exact IDs, operation order, retained resources, lock handling, and recovery.
- Recheck every candidate's dependencies, owner status, and identity immediately before execution.
- Stop on a new attachment, missing owner, shared use, policy conflict, or changed candidate set.
- Never remove locks implicitly or delete by name prefix, low utilization, or broad group selection.
- After an approved batch, verify target absence and retained consumer/application health.
- Check that IaC does not recreate retired resources and that monitoring/DR still function.
- Preserve change evidence and report residual costs, denied operations, and unverified dependencies.

## Output contract

Return a candidate ledger: exact ID, reason, owner proof, dependency edges, usage coverage,
shared/DR/retention exclusions, locks, recovery limits, eligibility, and confidence.
Provide an ordered exact-ID change proposal with approval, stop conditions, and post-change checks.
Separate rejected/unknown candidates from eligible retirement; savings estimates are secondary.

## Worked example — hypothetical fixture

- Input: an unattached disk, a quiet public IP, and a snapshot are proposed for deletion.
- The disk is retained for DR; DNS and an external partner reference the IP.
- The snapshot has an unresolved legal-retention owner, so all three are held.
- A fourth disk has owner-approved decommission proof and no verified dependencies.
- Output: propose only that exact disk after documented recovery and final attachment recheck.
- Success requires retained consumers healthy and the retired disk absent, not just lower spend.
