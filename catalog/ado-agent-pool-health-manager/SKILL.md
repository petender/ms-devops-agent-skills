---
name: ado-agent-pool-health-manager
description: "Use this skill when an existing Azure DevOps agent pool has offline agents, unmet job demands, growing queues, or a planned maintenance window."
---

# Azure DevOps Agent Pool Health Manager

## When and scope

Operate an existing self-hosted pool or diagnose hosted-capacity constraints.
Replace manual reconciliation of agents, capabilities, queued requests, and job history.
Do not provision a fleet, install agents, or change pipeline architecture by default.
Distinguish an organization pool from its project queues and authorizations.

## Inputs and access

- Obtain organization, pool IDs, project queues, observation window, and maintenance scope.
- Record expected OS/tool capabilities, peak demand, and service-level targets.
- Request pool/agent/job-request read access and relevant build read permissions.
- For host diagnostics, obtain separately authorized read-only host telemetry.
- Discover supported Distributed Task pool, agent, and job-request read operations.
- Collect capability names only; redact values that could expose host configuration secrets.
- Read purchased parallel-job entitlement from authoritative organization settings.

## Evidence-backed workflow

1. Inventory agents by ID, enabled status, online status, version, and assigned request.
   Timestamp the snapshot; offline does not establish why a machine is unavailable.
2. Map project queues to pool IDs and inspect pipeline access restrictions.
   A pipeline authorization error is not a capacity shortage.
3. Compare queued job demands with eligible online agents.
   Separate OS/capability mismatch from all eligible agents being busy.
4. Sample queue wait, execution time, arrival rate, and concurrent jobs across peak periods.
   Explain sample size and distinguish pool capacity from parallel-job entitlement.
5. Correlate offline intervals with agent diagnostics and approved host telemetry.
   Classify update failures, network reachability, host shutdown, or unknown causes.
6. Build a maintenance plan for one agent or a bounded batch.
   Require approval before disabling new assignment; do not stop assigned work.
7. Drain: prevent new assignments using supported controls, then confirm idle state.
   Recheck requests immediately before maintenance; define timeout and escalation.
8. Recommend a supported update or host repair with an owner and rollback path.
   Installation and administrative actions are separate approved operations.
9. Verify online status, required capabilities, and an approved non-production job.
   Re-enable scheduling only after health evidence and maintenance-owner confirmation.

## Output contract

Produce a pool health table and maintenance decision:

| Agent or queue | Observation | Evidence | Diagnosis | Owner/action |
| --- | --- | --- | --- | --- |
| Stable ID | Time-stamped status | Request or telemetry link | Confirmed or unknown | Approval boundary |

Include eligible capacity, entitlement, queue-wait sample, and mismatched demands.
For maintenance, list drain control, active-job check, timeout, rollback, and verification.
Keep hosted-agent service issues separate from self-hosted repair recommendations.

## Guardrails

- Read-only first; enable/disable, update, scaling, and host operations need explicit approval.
- Never kill active jobs or assume disabling an agent has stopped its assigned job.
- Do not blindly add capabilities to conceal missing software or change job eligibility.
- Never disclose tokens, registration credentials, or sensitive capability values.
- Report missing pool visibility, host access, API support, or entitlement information.
- Do not silently switch pools or guess capacity from agent count alone.

## Worked example

Hypothetical evidence: pool 7 has six agents; two are offline and two lack demand
`java`, while two eligible agents are busy under a two-job entitlement.
Expected output: separate host recovery, capability eligibility, and concurrency limits.
For approved maintenance of agent 14, stop new assignment, wait for request 911 to
finish, confirm idle, repair, then verify capabilities before returning it to service.

## Reference

Consult the official [Distributed Task REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/distributedtask/) and the organization's current parallel-job settings.
