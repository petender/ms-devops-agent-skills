---
learningObjectives:
  - "Separate agent availability, capability eligibility, and parallel-job entitlement."
  - "Measure queue pressure using time-bounded evidence."
  - "Plan maintenance that drains rather than interrupts active work."
prerequisites:
  - "Azure DevOps pool and build read access or agent/request snapshot fixtures."
  - "Supported Azure DevOps tools and separate host telemetry access when needed."
demoScriptMinutes: 20
exercises:
  - title: "Classify a congested pool"
    durationMinutes: 20
    summary: "Map queued demands to eligible agents and identify the actual capacity constraint."
  - title: "Write a drain checklist"
    durationMinutes: 15
    summary: "Prepare a bounded maintenance plan with active-job checks and rollback."
discussionQuestions:
  - "Why does adding an agent not always increase concurrency?"
  - "What happens if a maintenance timeout expires with a job still running?"
commonPitfalls:
  - "Treating every online agent as eligible for every request."
  - "Stopping the agent service before its assigned job finishes."
slideTalkingPoints:
  - "Capacity is eligible availability constrained by entitlement."
  - "Drain is a state transition with evidence, not a sleep timer."
---

## Demo sequence

1. Show pool and project-queue identities and the access boundary.
2. Compare agent capabilities with queued demands using a redacted snapshot.
3. Plot queue wait and contrast it with the parallel-job entitlement.
4. Explain an offline-agent interval without claiming a cause from status alone.
5. Build a drain, maintenance, verification, and rollback decision record.

## Exercise facilitation

Use one fixture with spare but ineligible agents and one with entitlement saturation.
Require learners to name the blocked demand and eligible agent count.
For the maintenance exercise, inject a job that outlives the planned window.
The correct response escalates the delay rather than killing work.

## Safe delivery

Prefer fixtures containing request IDs, timestamps, and sanitized capability names.
A sandbox demonstration needs pool reader and build reader permissions only.
Administrative controls and host maintenance remain instructor-approved operations.
Never display registration tokens or environment-derived capability values.
