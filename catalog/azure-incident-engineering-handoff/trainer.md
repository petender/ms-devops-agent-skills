---
learningObjectives:
  - "Convert incident evidence into owner-confirmed and independently testable engineering outcomes."
  - "Preserve hypotheses, redact sensitive data, and avoid duplicate tracker writes."
prerequisites:
  - "A sanitized incident timeline, evidence references, owner decisions, and existing-item fixture."
  - "Optional tracker read access; writes require a separately approved sandbox project or repository."
demoScriptMinutes: 20
exercises:
  - title: "Update rather than duplicate"
    durationMinutes: 25
    summary: "Find an existing config-validation issue and draft a sanitized incident update plus a distinct detection follow-up."
  - title: "Recover from an uncertain write"
    durationMinutes: 15
    summary: "Verify a timed-out tracker request by dedupe key before retrying and confirm the final item contents."
discussionQuestions:
  - "Why does mitigation success not establish root cause?"
  - "What should happen when the confirmed team cannot be assigned through the available API?"
commonPitfalls:
  - "Publishing raw logs or personal data in broadly visible issues."
  - "Creating duplicates after timeouts or assigning unconfirmed owners."
slideTalkingPoints:
  - "A handoff is evidence plus a testable engineering outcome."
  - "Read-back verification and deduplication make tracker writes reliable."
---

## Demo sequence

1. Build the UTC timeline and separate hypotheses for five minutes.
2. Draft sandbox repro and acceptance criteria for five minutes.
3. Search existing work and confirm engineering ownership for five minutes.
4. Simulate approval, a timed-out write, and read-back verification for five minutes.

## Fixture or sandbox

Use fabricated incident IDs and aggregate metrics without raw customer records.
A sandbox may demonstrate approved issue creation using its actual supported schema.
Keep confidential evidence references restricted to authorized recipients.
Assessment: learners must preserve the uncertain cause and avoid retry-created duplicates.
