---
name: aks-scheduling-capacity-doctor
description: "Use this skill when AKS pods remain Pending and the user needs an evidence-backed diagnosis of scheduler constraints or capacity limits."
---

# AKS Scheduling Capacity Doctor

## When and scope

- Diagnose named pending pods and eligible node pools; do not rewrite all manifests.
- Replace manual correlation of scheduling events, allocatable resources, and autoscaler decisions.
- Pending does not always mean insufficient CPU; distinguish scheduling from image/volume startup.
- Never bypass safety policies, admission controls, or isolation constraints to make pods run.

## Inputs and access

- Obtain cluster ID, namespace, pod names, failure window, and workload owner.
- Request Kubernetes reads for pods, events, nodes, controllers, PVCs, and relevant policies.
- Request Azure reads for node pools, autoscaler configuration, quota, and network capacity.
- Obtain desired replicas, workload SLO, intended placement, and approved resource requests.
- Read only first; avoid full environment dumps, Secret objects, and credential-bearing pod fields.
- Changes to requests, replicas, pools, tolerations, affinity, or policy require owner approval.

## Evidence workflow

1. Confirm pod phase and scheduling condition; identify whether a node has already been assigned.
2. Read recent scheduler events and controller history with timestamps and recurrence counts.
3. Summarize failure reasons per candidate node group rather than reporting one generic shortage.
4. Compare pod requests with node allocatable resources and currently requested allocations.
5. Account for init containers, pod overhead, extended resources, and version-specific request rules.
6. Scheduler admission uses requests and constraints, not an average utilization graph.
7. Inspect selectors, required affinity/anti-affinity, topology spread, taints, and tolerations.
8. Check node readiness, cordons, pod-count limits, and compatible system/user pool roles.
9. Examine PVC binding, storage topology, and zone constraints for volume-related placement failures.
10. Read autoscaler decisions where available; distinguish no matching pool from maximum-size limits.
11. Inspect quota, SKU allocation failures, subnet/IP headroom, and failed scale operations.
12. Check whether adding the same node type would actually satisfy the pod's constraints.
13. Compare observed CPU/memory with requests only when telemetry is available and representative.
14. If memory telemetry is absent, label it unknown; do not lower memory requests from CPU evidence.

## Approval and verification

- Use [AKS cluster autoscaler guidance](https://learn.microsoft.com/azure/aks/cluster-autoscaler) and scheduler documentation.
- Discover available autoscaler diagnostics; log visibility and collection vary by configuration.
- Propose the smallest owner-approved capacity or workload correction with exact scope.
- Do not remove taints, weaken affinity, disable admission, or overcommit resources without approval.
- For pool growth, include quota/IP checks and costs; spare quota does not guarantee allocation.
- For request changes, require workload testing and memory evidence before suggesting a reduction.
- After approved execution, verify new scheduler events, assigned nodes, readiness, and replica health.
- Run owner-approved application checks and observe restarts/OOMs during the agreed window.
- Surface denied reads, expired events, unavailable memory, and ambiguous autoscaler evidence.

## Output contract

Return a diagnosis table: pod, scheduling condition, event reason/time, eligible pools,
requests, allocatable/requested capacity, constraints, autoscaler decision, and confidence.
Include the proposed correction, approval boundary, capacity arithmetic, and verification.
Keep confirmed causes separate from hypotheses and unavailable telemetry.

## Worked example — hypothetical fixture

- Input: three Pending pods request 4 GiB each and require a tainted GPU pool they tolerate.
- Events show insufficient memory; that eligible pool is already at its autoscaler maximum.
- CPU is low, but no historical memory measurements are available.
- Output: propose approved eligible-pool growth after quota/IP checks; do not reduce memory blindly.
- Removing the GPU selector would violate the intended workload contract and is not a fix.
- Success requires scheduled Ready replicas and a passing workload test, without OOM regressions.
