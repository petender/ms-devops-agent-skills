---
name: azure-backup-coverage-auditor
description: "Use this skill when the user asks whether Azure workloads have adequate backup coverage, recent recovery points, and retention aligned to recovery goals."
---

# Azure Backup Coverage Auditor

## When and scope

- Audit protection evidence for a defined workload inventory, not just a vault dashboard.
- Replace manual joins of resource inventories, protected items, jobs, and recovery policies.
- Include Azure Backup and documented native service backup mechanisms where applicable.
- Successful backup jobs do not prove a usable restore or achievable RTO.

## Inputs and access

- Obtain subscriptions, workload owners, inventory cutoff, audit period, and exclusions.
- Request owner-approved RPO, RTO, retention, residency, and recovery dependency requirements.
- Request resource inventory and relevant vault/protection/job/policy read access.
- Native database or service backup settings may require separate service-specific read access.
- Distinguish inaccessible resources from confirmed unprotected resources.
- Read only first; retain metadata and evidence links, never backup contents or credentials.

## Evidence workflow

1. Build an inventory of in-scope workload IDs, types, regions, and business owners.
2. Match supported workloads to Recovery Services vaults, Backup vaults, or native mechanisms.
3. Confirm protection item identity, source resource ID, policy binding, and protection state.
4. Detect stopped protection, deleted sources with retained data, and failed initial protection.
5. Inspect completed, failed, cancelled, and ongoing jobs across the audit period.
6. Read actual recovery point times and consistency types, not only scheduled frequency.
7. Calculate the age of the latest usable listed point and compare it with the stated RPO.
8. Compare effective daily/weekly/monthly retention and expiry with required retention.
9. Record immutability, soft delete, redundancy, and cross-region recovery settings where supported.
10. Do not assume these features exist for every workload, vault type, region, or backup tier.
11. Check recovery prerequisites: encryption-key access, network paths, target compatibility, and owners.
12. Locate prior drill evidence; distinguish tested recovery from untested protection coverage.
13. Mark unknown recovery goals or hidden job history as unresolved instead of compliant.
14. Prioritize gaps by workload criticality, point age, failure recurrence, and retention shortfall.

## Approval and verification

- Use [Azure Backup documentation](https://learn.microsoft.com/azure/backup/) and native-service recovery guidance.
- Discover the current supported inventory and recovery-point APIs for each workload.
- Do not enable backup, alter retention, delete points, or trigger restores during an audit.
- Proposals must name exact workloads, costs, owners, policy changes, and approval requirements.
- Recovery testing belongs to a separately approved isolated restore drill.
- Verify audit completeness by reconciling inventory counts with protected, exempt, gap, and unknown rows.
- Re-read failed-job resources after approved fixes and capture new point timestamps.
- Report inaccessible vaults, stale exports, and service limitations explicitly.
- Preserve compliance retention and retained backup data while resolving findings.

## Output contract

Return one row per workload: protection mechanism, policy, state, latest point/time,
job failures, retention, RPO/RTO requirement, last drill evidence, owner, and finding.
Include denominator counts, exclusions, unknowns, evidence times, and prioritized approved follow-ups.
Label coverage status separately from restore-readiness status.

## Worked example — hypothetical fixture

- Input: twelve critical VMs require a 24-hour RPO and 30-day retention.
- Ten match protected items; one has no matching item; one is hidden by vault permissions.
- One protected VM's latest point is 49 hours old after two failed jobs.
- Output: nine coverage passes, two gaps, one unknown; all twelve lack current drill evidence.
- Propose protection/job investigation and a separate restore drill, not production restoration.
- Expected verification: complete inventory accounting and refreshed point evidence after approved fixes.
