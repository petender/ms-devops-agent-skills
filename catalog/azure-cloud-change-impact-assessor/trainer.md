---
learningObjectives:
  - "Translate fresh PR preview evidence into dependency and service-impact risks."
  - "Define scoped approvals and validation beyond the resources listed in a plan."
prerequisites:
  - "A fabricated PR, redacted plan or what-if, dependency map, and application-owner statements."
  - "Optional sandbox previews use repository-pinned tools and explicitly authorized execution."
demoScriptMinutes: 20
exercises:
  - title: "Assess private endpoint replacement"
    durationMinutes: 25
    summary: "Map DNS caching and an external consumer to a replacement diff and define operational approval gates."
  - title: "Reject stale preview assurance"
    durationMinutes: 15
    summary: "Invalidate a preview after a new commit or scope change and list the evidence needed for reassessment."
discussionQuestions:
  - "Which application effects cannot a resource plan determine?"
  - "How can a one-resource replacement have a larger blast radius than many additions?"
commonPitfalls:
  - "Treating preview success as complete application-impact proof."
  - "Approving a plan tied to an outdated commit or different environment."
slideTalkingPoints:
  - "Freshness and scope are part of the evidence."
  - "Dependency consequences matter more than diff size."
---

## Demo sequence

1. Check commit, scope, parameters, and preview age for five minutes.
2. Read destructive and permission effects for five minutes.
3. Add external consumers and service-owner evidence for five minutes.
4. Present exact approval and post-change application checks for five minutes.

## Fixture or sandbox

Use redacted diff summaries rather than raw secret-bearing plan files.
No apply is needed; introduce a changed PR head as a fixture freshness failure.
A sandbox preview must not invoke unreviewed providers or data sources.
Assessment: require one effect outside the preview and one explicit uncertainty.
