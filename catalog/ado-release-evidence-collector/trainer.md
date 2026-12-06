---
learningObjectives:
  - "Connect release controls to candidate-specific evidence."
  - "Distinguish completeness gaps from control failures and approved exceptions."
  - "Avoid confusing audit evidence with deployed-runtime provenance."
prerequisites:
  - "Azure DevOps evidence readers or redacted commit, test, approval, and artifact fixtures."
  - "A candidate ID set, audit checklist, and approved output location if files are required."
demoScriptMinutes: 20
exercises:
  - title: "Assemble a release evidence index"
    durationMinutes: 25
    summary: "Link each supplied control to candidate-specific records and mark missing evidence."
  - title: "Resolve a conflicting association"
    durationMinutes: 15
    summary: "Identify an artifact or test record from another run and retain a completeness gap."
discussionQuestions:
  - "Why is missing test publication different from a zero-failure report?"
  - "What can an audit pack establish without inspecting the production runtime?"
commonPitfalls:
  - "Substituting evidence from a nearby successful run."
  - "Inventing digests or approvals to complete a checklist."
slideTalkingPoints:
  - "Evidence completeness is a traceability property."
  - "Stable IDs and collection timestamps make an audit pack reviewable."
---

## Demo sequence

1. Freeze the candidate and checklist version.
2. Gather commit and work-item associations at the recorded revision.
3. Summarize tests, including skipped and failed cases.
4. Link approval and artifact metadata while preserving unknown digests.
5. Verify cross-links and present the completeness verdict with gap owners.

## Exercise facilitation

Give a pack with one test export from the wrong run and one expired artifact.
Require learners to retain both issues rather than silently replace the evidence.
The index must state collection time and candidate ID in every relevant row.
Assess whether the final verdict avoids compliance or production-state claims.

## Safe delivery

Use fixtures or a sandbox with read access to the selected evidence categories.
Do not download executable artifacts or publish an audit pack to an external service.
If learners create an index file, use a specifically approved project location.
Redact log snippets and minimize reviewer personal data.
