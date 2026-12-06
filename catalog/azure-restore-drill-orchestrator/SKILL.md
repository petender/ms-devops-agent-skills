---
name: azure-restore-drill-orchestrator
description: "Use this skill when the user asks to plan or execute an approved Azure restore drill into an isolated target and measure usable recovery."
---

# Azure Restore Drill Orchestrator

## When and scope

- Test recovery of a named workload into a disposable, isolated approved environment.
- Replace manual coordination of recovery points, dependencies, timestamps, and acceptance evidence.
- Do not overwrite production, restore into live bindings, or run a real failover implicitly.
- A successful restore job is only one milestone, not the end of recovery.

## Inputs and access

- Obtain source IDs, backup mechanism, candidate point, drill scope, and recovery goals.
- Define the simulated failure time, RTO start event, and usable-application acceptance criteria.
- Obtain a named owner for application validation and data consistency checks.
- Request recovery metadata reads first; target creation/restore writes require approval.
- Read only first; do not launch a restore while gathering point and target evidence.
- Approve exact target subscription/group/network, budget, TTL, encryption access, and data handling.
- Keep restored sensitive data isolated; never export records, keys, tokens, or credentials to output.

## Evidence workflow

1. Verify the source protection mechanism and the selected point's time and consistency.
2. Read current service-specific restore support for target location, type, region, and backup tier.
3. Confirm whether alternate-location, cross-region, file-level, or point-in-time restore is supported.
4. Reject unsupported restore paths rather than inventing a universal restore command.
5. Inventory dependencies: identities, keys, DNS, networking, configuration, and application versions.
6. Design isolation preventing production writes, notifications, scheduled jobs, and external side effects.
7. Define sanitized validation data and owner-operated checks appropriate to confidentiality obligations.
8. Record the approval, exact resources to be created, estimated cost, and expected restore duration.
9. Record drill start and recovery-point timestamp; retain UTC timestamps for every milestone.
10. Use the documented service workflow to restore only into the approved isolated target.
11. Track request/job IDs, provisioning failures, data availability, and application readiness separately.
12. Validate startup, dependency access, transaction consistency, and a representative application operation.
13. Calculate observed data-loss interval from the simulated failure time and recovered usable data.
14. Calculate RTO from the agreed start event through usable-application acceptance, including delays.

## Completion and safety

- Begin with [Azure Backup recovery documentation](https://learn.microsoft.com/azure/backup/) or the native service's restore guide.
- Stop on source overwrite risk, unexpected target scope, isolation failure, or denied permissions.
- Never weaken production security to enable a drill; resolve target prerequisites through approval.
- Preserve evidence before cleanup, including sanitized validation results and milestone timestamps.
- Cleanup needs approval for the exact drill-created IDs after rechecking ownership and dependencies.
- Do not delete source points, shared networks, retained evidence, or resources merely sharing a name.
- Verify approved targets are removed and no production bindings changed; record cost residue.
- Report failed application checks as drill failures even when the restore job succeeded.
- Separate measured outcomes from estimates and unknown recovery support.

## Output contract

Return a drill record: source/point, support evidence, target isolation, approval,
created IDs, job IDs, milestone timeline, acceptance tests, observed RPO/RTO, and verdict.
Include blockers, engineering follow-ups, evidence location, and exact cleanup status.
State whether recovery goals were met; do not substitute job duration for application RTO.

## Worked example — hypothetical fixture

- Input: a 10:00 UTC simulated failure, a 09:40 usable database point, and a 60-minute RTO.
- Approved alternate database target has no production DNS binding or outbound notifications.
- Restore finishes at 10:25; dependency repair and application validation finish at 10:55.
- Output: observed data-loss interval 20 minutes, application RTO 55 minutes, with test evidence.
- If the transaction check fails, mark recovery unusable despite the completed restore job.
- After evidence preservation, approve and verify cleanup of only the recorded drill resources.
