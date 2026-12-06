---
learningObjectives:
  - "Find authoritative checks on every resource consumed by a deployment stage."
  - "Separate human approval, automated checks, and lock blockers."
  - "Route evidence without bypassing or impersonating an approver."
prerequisites:
  - "Azure DevOps run and resource-check reader or sanitized evaluation fixtures."
  - "Supported approvals/checks read tools and an authorized owner directory."
demoScriptMinutes: 18
exercises:
  - title: "Explain a multi-resource blocker"
    durationMinutes: 20
    summary: "Identify why a stage remains waiting after its environment approval completes."
  - title: "Write an owner routing message"
    durationMinutes: 10
    summary: "Draft a request carrying evaluation evidence, timeout, and a legitimate next step."
discussionQuestions:
  - "Why can changing YAML not prove that a resource check is removed?"
  - "What evidence distinguishes a delivered notification from an approval?"
commonPitfalls:
  - "Inspecting only the environment and missing service-connection checks."
  - "Recommending bypass to recover deployment speed."
slideTalkingPoints:
  - "Checks belong to protected resources, not merely to pipeline files."
  - "Resolution means an authorized decision or remediation, never circumvention."
---

## Demo sequence

1. Establish a waiting stage and list its consumed resources.
2. Contrast a completed environment approval with pending business-hours and lock checks.
3. Read owner, evaluation time, and timeout metadata.
4. Draft separate legitimate actions for the two blockers.
5. Recheck a fixture snapshot after owner action and retain any remaining blocker.

## Exercise facilitation

Provide fixtures with approval, branch-control failure, and exclusive-lock states.
Require learners to use evaluation IDs and avoid suggesting YAML workarounds.
The routing message must identify the decision owner rather than claiming authority.
Assess completeness across resources and careful interpretation of time zones.

## Safe delivery

Use fixtures or a non-production environment with check reader access.
No participant receives production approver authority for the demonstration.
Do not execute external checks, cancel lock holders, or remove gates in class.
An instructor may show pre-recorded owner action and the resulting evaluation state.
