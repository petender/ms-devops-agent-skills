---
learningObjectives:
  - "Reconstruct wall-clock critical paths from timeline and dependency evidence."
  - "Assess existing cache behavior without compromising correctness or trust."
  - "Design a comparable before-and-after performance experiment."
prerequisites:
  - "Azure DevOps timeline, log, and repository reader or timing fixtures."
  - "A baseline cohort with workload, agent, and parameter metadata."
demoScriptMinutes: 22
exercises:
  - title: "Calculate a critical path"
    durationMinutes: 20
    summary: "Use parallel-job timestamps and dependencies to separate elapsed time from total work."
  - title: "Evaluate a cache experiment"
    durationMinutes: 20
    summary: "Compare matched run cohorts and decide whether a key change improved duration safely."
discussionQuestions:
  - "When can faster execution increase total cost?"
  - "How would workload drift invalidate a before-and-after claim?"
commonPitfalls:
  - "Summing overlapping job durations as pipeline elapsed time."
  - "Removing required validation instead of addressing the bottleneck."
slideTalkingPoints:
  - "Optimize the measured feedback path, not the visually largest task."
  - "Cache hits have overhead and must preserve trust boundaries."
---

## Demo sequence

1. Define a metric and select comparable runs.
2. Separate queue wait, execution, and gate delay.
3. Trace a dependency graph and identify its longest path.
4. Correlate restore duration with existing cache hit evidence.
5. Propose one experiment and evaluate a matched post-change fixture cohort.

## Exercise facilitation

Provide timelines with overlapping jobs and differing test workloads.
Learners must exclude non-comparable runs and explain exclusions.
Include a cache improvement that is fast but crosses an untrusted-PR boundary.
Require rejection of the unsafe option despite its apparent savings.

## Safe delivery

Fixtures allow timing analysis without live execution or cache access.
A sandbox needs read permissions; edits and experiment runs require instructor approval.
Do not download cache payloads or disable validation during the demonstration.
Use recorded post-change results if reliable matching workloads are unavailable live.
