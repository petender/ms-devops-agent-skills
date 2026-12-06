---
learningObjectives:
  - "Compare effective branch policy settings with a versioned baseline."
  - "Audit bypass permissions separately from policy configuration."
  - "Classify weakening drift and documented exceptions with evidence."
prerequisites:
  - "Azure DevOps repository and policy reader plus optional security ACL visibility."
  - "An approved baseline and supported read tools or sanitized policy fixtures."
demoScriptMinutes: 20
exercises:
  - title: "Audit a protected release branch"
    durationMinutes: 25
    summary: "Compare review and build-validation scopes with a baseline and classify differences."
  - title: "Trace a bypass exception"
    durationMinutes: 15
    summary: "Use inherited permission evidence and an exception record to decide what remains unknown."
discussionQuestions:
  - "When is stricter behavior drift rather than a security defect?"
  - "Why is a green PR insufficient evidence of required validation?"
commonPitfalls:
  - "Counting configured policies without checking scope and blocking status."
  - "Ignoring inherited bypass permissions."
slideTalkingPoints:
  - "Baseline clauses make findings reproducible."
  - "Enforcement includes policies, actors, scopes, and exceptions."
---

## Demo sequence

1. Establish exact branch refs and the baseline version.
2. Resolve matching policy scopes and inspect enabled/blocking settings.
3. Show a build definition that exists but is optional.
4. Trace a bypass permission and document unavailable group visibility.
5. Produce an evidence-linked drift table and a sandbox verification case.

## Exercise facilitation

Provide overlapping exact/prefix policy fixtures and a dated exception record.
Require separate rows for review count, build validation, and bypass access.
Learners must retain unknown effective permissions when membership evidence is absent.
Score the proposed correction's scope and verification, not the number of findings.

## Safe delivery

Fixtures allow the session to run without administrative permissions.
A live session needs policy/repository read access; ACL reads may need an administrator.
Do not merge, bypass, or change permissions in a production repository.
Any enforcement demonstration uses an instructor-approved sandbox PR.
