---
learningObjectives:
  - "Limit hygiene analysis to an explicitly chosen release backlog."
  - "Distinguish evidence-backed findings from product questions."
  - "Suggest owner-confirmed actions without inventing criteria or closing items."
prerequisites:
  - "Azure DevOps work-item reader and a selected release query or fixture ID list."
  - "Process state/field definitions and a release-owner supplied stale threshold."
demoScriptMinutes: 18
exercises:
  - title: "Triage a release backlog"
    durationMinutes: 20
    summary: "Identify missing owners, hierarchy gaps, and stale items in a bounded release fixture."
  - title: "Review a possible duplicate"
    durationMinutes: 15
    summary: "Compare similar work items and ask product questions instead of merging requirements."
discussionQuestions:
  - "When is an unchanged work item intentionally stable rather than stale?"
  - "How can missing acceptance criteria be reported without inventing requirements?"
commonPitfalls:
  - "Treating custom states as standard states without checking the process."
  - "Automatically closing similar-looking work items."
slideTalkingPoints:
  - "Hygiene supports readiness but is not deployment approval."
  - "Product owners supply requirements; the agent supplies traceable questions."
---

## Demo sequence

1. Freeze a release query and explain its included IDs.
2. Read process-aware state, ownership, hierarchy, and criteria fields.
3. Apply a supplied stale threshold and identify a deliberate exception.
4. Compare two similar items that address different platforms.
5. Produce a proposal-only table and release-lead questions.

## Exercise facilitation

Give learners a small selected backlog with one out-of-scope parent.
Require evidence from field values and revisions, not assumptions about employee activity.
The duplicate exercise must preserve both items until a product owner confirms overlap.
Assess whether release-blocking claims cite an actual supplied policy.

## Safe delivery

Use sanitized fixture items with fictional owners and no sensitive descriptions.
A live sandbox requires work-item reader access and owner-approved release scope.
Do not grant edit or closure permissions for the classroom review.
Show proposed revisions only; demonstrate verification using a pre-recorded owner update.
