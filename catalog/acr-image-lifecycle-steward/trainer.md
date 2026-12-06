---
learningObjectives:
  - "Build a digest-level retention ledger including runtime, rollback, and external consumers."
  - "Evaluate supported deletion recovery without assuming soft delete is universally available."
prerequisites:
  - "A fabricated registry manifest inventory and deployment/rollback consumer map."
  - "Optional read-only sandbox registry access with current feature documentation."
demoScriptMinutes: 20
exercises:
  - title: "Protect an untagged running image"
    durationMinutes: 25
    summary: "Identify deployed and rollback digests, index dependencies, and an unknown partner consumer before proposing cleanup."
  - title: "Qualify a recovery plan"
    durationMinutes: 15
    summary: "Determine whether the selected registry operation supports recovery or needs a tested archive/rebuild path."
discussionQuestions:
  - "Why can tag age be unrelated to whether an image is safe to retire?"
  - "How do shared layers affect a promised storage saving?"
commonPitfalls:
  - "Deleting untagged digests still pinned by workloads."
  - "Treating one cluster's inventory as proof of no external consumers."
slideTalkingPoints:
  - "Digest identity is the lifecycle boundary."
  - "Unknown use is a retention hold."
---

## Demo sequence

1. Resolve tag aliases and running digest evidence for five minutes.
2. Mark rollback and multi-platform dependencies for five minutes.
3. Introduce the unknown external partner and retain the candidate for five minutes.
4. Present the exact approval list and qualified recovery procedure for five minutes.

## Fixture or sandbox

Use fabricated digests and sanitized release records.
Live access should inspect metadata only; any recovery demo needs disposable approved artifacts.
Do not demonstrate an age-only purge against a shared registry.
Assessment: learners must retain the untagged deployed image and unknown external candidate.
