---
learningObjectives:
  - "Diagnose pending pods by joining scheduler reasons with eligible-pool capacity."
  - "Distinguish requests from utilization and preserve workload placement safety."
prerequisites:
  - "Fabricated pod events, node allocations, pool limits, and missing-memory telemetry evidence."
  - "Optional Kubernetes read access and Azure node-pool read access in a sandbox."
demoScriptMinutes: 20
exercises:
  - title: "Find the eligible-pool bottleneck"
    durationMinutes: 25
    summary: "Explain why spare capacity in another pool cannot satisfy a constrained workload and propose approved growth."
  - title: "Preserve unknown memory"
    durationMinutes: 15
    summary: "Reject a CPU-only memory reduction and define the telemetry and test evidence needed for a request change."
discussionQuestions:
  - "When would adding a node fail to resolve the scheduler's decision?"
  - "How do storage topology and taints differ from a resource shortage?"
commonPitfalls:
  - "Using utilization instead of requested allocations to explain scheduling."
  - "Removing safety constraints or assuming missing memory telemetry means low usage."
slideTalkingPoints:
  - "Capacity only matters on nodes eligible for the pod."
  - "Unknown telemetry is a limitation, not permission to reduce requests."
---

## Demo sequence

1. Separate unscheduled pods from assigned but unready pods for five minutes.
2. Read scheduler reasons and placement constraints for five minutes.
3. Compare requested capacity and autoscaler maximums for five minutes.
4. Present an approved correction and application-level verification for five minutes.

## Fixture or sandbox

Use the GPU-pool fixture without provisioning expensive hardware.
A sandbox may show read-only pod/event output with sensitive fields excluded.
Simulate post-change events instead of weakening a real taint or admission policy.
Assessment: require an eligible-pool explanation and an explicit unknown-memory statement.
