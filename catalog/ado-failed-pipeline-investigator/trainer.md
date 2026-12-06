---
learningObjectives:
  - "Locate the first causal failure using run timelines and task logs."
  - "Correlate source revisions without treating correlation as proof."
  - "Decide whether evidence justifies a safe retry."
prerequisites:
  - "Azure DevOps build, log, repository, and test-result read access or redacted fixtures."
  - "Available Azure DevOps read tools or an authenticated official REST client."
demoScriptMinutes: 18
exercises:
  - title: "Separate a transient outage from a regression"
    durationMinutes: 20
    summary: "Compare two fixture failures and produce distinct owner-routed actions with evidence."
  - title: "Find the first causal task"
    durationMinutes: 15
    summary: "Use a timeline with skipped jobs and cleanup errors to identify the upstream cause."
discussionQuestions:
  - "What evidence would falsify a transient-failure hypothesis?"
  - "Why can a successful retry still leave root cause unresolved?"
commonPitfalls:
  - "Choosing the final red task rather than the first causal failure."
  - "Retrying deployment side effects without approval."
slideTalkingPoints:
  - "A timeline supplies causal order; logs supply failure detail."
  - "A comparable run must match more than the branch name."
---

## Demo sequence

1. Establish a failed run and a comparison run at recorded revisions.
2. Walk the timeline before opening individual log excerpts.
3. Show a restore outage fixture and a compiler regression fixture.
4. Compare commit and agent evidence, then label hypothesis confidence.
5. Write a retry decision with an approval boundary and verification target.

## Exercise facilitation

Give pairs redacted timeline, log, commit, and test-result exports.
The first exercise must reject a retry for a deterministic compiler failure.
The second must explain why a cleanup exception is not the initiating incident.
Assess evidence links, uncertainty, and whether the proposed action is reversible.

## Safe delivery

Use fixtures when live logs contain sensitive output or have expired.
A live sandbox requires read access only; no participant queues a rerun.
Demonstrate an approved rerun only with an instructor-owned idempotent test pipeline.
Discuss missing API access explicitly rather than inventing unseen log content.
