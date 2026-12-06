---
learningObjectives:
  - "Map personalized Service Health scope to actual workload dependencies."
  - "Separate exposure, confirmed symptoms, and provider-attribution hypotheses."
prerequisites:
  - "A fabricated Service Health event, subscription inventory, and workload-check fixture."
  - "Optional Service Health, Resource Health, and inventory read permissions for the chosen scope."
demoScriptMinutes: 15
exercises:
  - title: "Map a regional database event"
    durationMinutes: 20
    summary: "Identify two exposed databases and distinguish a symptomatic application from a healthy or out-of-scope workload."
  - title: "Validate recovery after provider resolution"
    durationMinutes: 15
    summary: "Keep workload impact open until owner checks succeed despite a resolved provider event."
discussionQuestions:
  - "What is the difference between Resource Health evidence and application availability?"
  - "How can a simultaneous customer deployment complicate attribution?"
commonPitfalls:
  - "Treating an advisory as a confirmed outage."
  - "Extending one subscription's event scope to every subscription."
slideTalkingPoints:
  - "Event applicability and workload symptoms are separate joins."
  - "Provider resolution does not replace application recovery checks."
---

## Demo sequence

1. Read event type and actual scope for five minutes.
2. Join resource and workload evidence for five minutes.
3. Present exposure versus symptoms and the recovery-validation gate for five minutes.

## Fixture or sandbox

Use fabricated event text and links labelled as fixture references.
Live demos may read current events but must avoid unnecessary support-content disclosure.
If no event is available, use the fixture rather than claiming a simulated event is real.
Assessment: include one exposed-only row and one attribution hypothesis.
