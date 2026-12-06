---
learningObjectives:
  - "Distinguish direct, inherited, group-mediated, and PIM access from effective permission claims."
  - "Build an owner-confirmed least-privilege proposal with explicit visibility gaps."
prerequisites:
  - "Redacted assignments, role definitions, group evidence, and an owner-purpose fixture."
  - "Optional sandbox RBAC Reader access; directory reads require separately approved consent."
demoScriptMinutes: 20
exercises:
  - title: "Review an inherited deployment identity"
    durationMinutes: 25
    summary: "Build an access matrix and stage a narrower scope proposal while retaining an unreviewed DR dependency."
  - title: "Explain a misleading inactivity finding"
    durationMinutes: 15
    summary: "Identify logging and PIM gaps and replace an automatic-removal recommendation with an owner question."
discussionQuestions:
  - "How do conditions and deny assignments change a role-name-only review?"
  - "What evidence permits withdrawal of a grant used only during disaster recovery?"
commonPitfalls:
  - "Treating notActions as a deny across all roles."
  - "Assuming missing group or PIM results mean no access."
slideTalkingPoints:
  - "Access paths and visibility must accompany every recommendation."
  - "Inactivity is a question for the owner, not a removal rule."
---

## Demo sequence

1. Map a direct assignment and an ancestor assignment for five minutes.
2. Expand a custom role and show a condition for five minutes.
3. Introduce denied group/PIM reads and the DR owner statement for five minutes.
4. Present the staged proposal and owner-operated verification for five minutes.

## Fixture or sandbox

Use fabricated principal IDs and assignment exports; no real employee identities are needed.
A sandbox may demonstrate read-only scope inspection without requesting tenant-wide consent.
Do not remove an assignment in class; simulate the post-change matrix.
Assessment: require an unknown-access row and a reason to retain the inherited grant.
