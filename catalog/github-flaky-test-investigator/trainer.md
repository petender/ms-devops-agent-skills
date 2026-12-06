---
learningObjectives:
  - "Build comparable test observations across revisions and run attempts."
  - "Distinguish intermittent behavior from consistent source regressions."
  - "Design mechanism-specific reproduction and verification without weakening tests."
prerequisites:
  - "GitHub Actions/source reader and sanitized test-level report fixtures."
  - "GitHub CLI 2.x or supported tools and documented project test-runner commands."
demoScriptMinutes: 20
exercises:
  - title: "Classify a test failure history"
    durationMinutes: 25
    summary: "Compare unchanged and changed revisions while accounting for rerun selection bias."
  - title: "Design a post-fix observation plan"
    durationMinutes: 15
    summary: "Specify repeated comparable CI runs and residual uncertainty without removing validation."
discussionQuestions:
  - "Why is a passing job not always evidence that a named test ran?"
  - "How do failed-job-only reruns bias a sample?"
commonPitfalls:
  - "Calling a consistent regression flaky after one green rerun."
  - "Suppressing assertions or required tests instead of fixing the mechanism."
slideTalkingPoints:
  - "The unit of evidence is test, variant, revision, and attempt."
  - "A hypothesis needs both supporting and disconfirming observations."
---

## Demo sequence

1. Select a named test and a bounded history window.
2. Preserve attempt IDs and identify failed-job-only reruns.
3. Compare structured assertions across matched revisions and runner variants.
4. Contrast a parallel-state hypothesis with a deterministic regression fixture.
5. Write a reproduction and repeated post-fix verification plan.

## Exercise facilitation

Provide test reports with one missing publication and one changed dependency version.
Require learners to keep these outside a falsely comparable cohort.
The verification exercise must retain required checks and normal matrix execution.
Assess honest sample uncertainty rather than a binary flaky/not-flaky guess.

## Safe delivery

Use sanitized structured reports and logs with no credentials.
A live sandbox needs Actions/source readers; running tests requires explicit approval.
Read actual project scripts before proposing commands.
Do not execute artifact-provided code or change required-check settings in class.
