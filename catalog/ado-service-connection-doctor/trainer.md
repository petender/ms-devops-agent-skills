---
learningObjectives:
  - "Distinguish pipeline access, authentication, and target authorization failures."
  - "Trace the runtime principal without inspecting secret payloads."
  - "Recommend an owner-routed least-privilege correction."
prerequisites:
  - "Azure DevOps endpoint metadata reader and optional Azure role-assignment reader."
  - "Official read tools or sanitized connection, role, and task-error fixtures."
demoScriptMinutes: 20
exercises:
  - title: "Diagnose three authorization layers"
    durationMinutes: 20
    summary: "Classify endpoint access, expired identity metadata, and data-plane permission fixtures."
  - title: "Design a safe verification"
    durationMinutes: 15
    summary: "Specify the original operation to verify and distinguish passive inspection from an active probe."
discussionQuestions:
  - "Why does management-plane Reader not establish storage data access?"
  - "Who can approve a correction when project and identity owners differ?"
commonPitfalls:
  - "Opening the endpoint to every pipeline to hide an authorization problem."
  - "Dumping an endpoint authentication object into the report."
slideTalkingPoints:
  - "The connection owner and runtime identity are different concepts."
  - "A failure code narrows hypotheses but does not prove root cause alone."
---

## Demo sequence

1. Resolve a failing task's connection by stable ID.
2. Display safe endpoint metadata and the consuming pipeline's access status.
3. Contrast runtime principal and connection owner.
4. Compare an upload operation with resource-scoped role evidence.
5. Produce a three-layer diagnostic matrix and approval-gated verification plan.

## Exercise facilitation

Provide fixtures with a pipeline authorization denial, expiry metadata, and a 403.
Learners must request missing evidence rather than prescribe universal RBAC grants.
In the second exercise, label a validation probe as an approval-requiring action.
Evaluate whether the proposed check reproduces the original permission need.

## Safe delivery

Use sanitized metadata fixtures by default; omit authentication objects entirely.
A live demonstration requires endpoint metadata and resource read permissions only.
Directory metadata access is optional and must be granted separately.
Do not rotate credentials, create federated identities, or grant roles during class.
