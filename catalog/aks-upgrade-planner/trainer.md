---
learningObjectives:
  - "Build an upgrade path from live AKS support evidence and compatibility checks."
  - "Evaluate disruption and surge constraints and define recovery without promising downgrade."
prerequisites:
  - "A fabricated cluster upgrade-options response, workload inventory, PDBs, and quota fixture."
  - "Optional nonproduction AKS read access and Kubernetes read permissions; never share kubeconfig secrets."
demoScriptMinutes: 25
exercises:
  - title: "Build a gated two-step upgrade"
    durationMinutes: 30
    summary: "Resolve an unsupported webhook, blocking PDB, and family-quota shortage before drafting the staged upgrade."
  - title: "Replace a false rollback plan"
    durationMinutes: 15
    summary: "Design tested workload and data recovery or traffic failover instead of an unsupported AKS downgrade."
discussionQuestions:
  - "Why can live API inventory miss a removed API used by a future deployment?"
  - "What makes a PDB a legitimate upgrade blocker rather than an obstacle to bypass?"
commonPitfalls:
  - "Hard-coding a currently supported version in a reusable plan."
  - "Calling in-place Kubernetes downgrade the rollback."
slideTalkingPoints:
  - "Version support, compatibility, and capacity are independent gates."
  - "Recovery must be viable before the irreversible stage."
---

## Demo sequence

1. Resolve the current support path for five minutes.
2. Compare repository and live API evidence for five minutes.
3. Explain the PDB and webhook blockers for five minutes.
4. Compute surge vCPU and IP demand for five minutes.
5. Present stage gates, application tests, and a separate recovery environment.

## Fixture or sandbox

Use symbolic version labels in fixtures and fetch actual support only for live planning.
A sandbox demo can remain read-only and show rehearsal results as a fixture.
Never force-drain a real workload for training.
Assessment: require explicit unknown compatibility and a nondowngrade recovery plan.
