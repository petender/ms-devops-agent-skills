---
learningObjectives:
  - "Resolve tag conflicts using explicit authority and inheritance rules."
  - "Preserve unknown ownership and explain historical cost-tag limitations."
prerequisites:
  - "A fabricated resource-tag inventory, approved service catalog, and IaC tag fixture."
  - "Optional sandbox resource read access and an approved nonpersonal team-value vocabulary."
demoScriptMinutes: 20
exercises:
  - title: "Resolve app and resource-group disagreement"
    durationMinutes: 25
    summary: "Propose an authoritative IaC correction without assuming tag inheritance or overwriting unrelated values."
  - title: "Escalate a shared resource owner"
    durationMinutes: 15
    summary: "Keep ownership unknown and explain why a present-day tag cannot repair a prior billing export."
discussionQuestions:
  - "Which source wins when the service catalog and repository disagree?"
  - "How should shared-service cost allocation differ from a guessed single owner?"
commonPitfalls:
  - "Assuming resource-group tags automatically propagate."
  - "Using a plausible owner or promising retroactive billing correction."
slideTalkingPoints:
  - "Ownership is an approved source mapping, not a naming heuristic."
  - "Tags have resource-type and time boundaries."
---

## Demo sequence

1. Read the approved catalog and current resource tags for five minutes.
2. Identify missing inheritance and an IaC overwrite risk for five minutes.
3. Draft the exact merge proposal and unknown-owner queue for five minutes.
4. Verify next-deployment tags and discuss historical cost evidence for five minutes.

## Fixture or sandbox

Use team labels rather than names or email addresses.
A sandbox may demonstrate a separately approved merge on a disposable supported resource.
Do not modify shared production tags during the lesson.
Assessment: preserve unrelated keys and explicitly reject a guessed shared-resource owner.
