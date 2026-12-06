---
learningObjectives:
  - "Resolve target filters and inherited ruleset applicability."
  - "Reconcile layered rulesets with applicable classic protection."
  - "Distinguish active enforcement from plan-dependent evaluation."
prerequisites:
  - "GitHub repository rules/protection reader and optional inherited-policy visibility."
  - "GitHub CLI 2.x or supported read tools, a baseline, or sanitized rules fixtures."
demoScriptMinutes: 22
exercises:
  - title: "Build an effective-policy matrix"
    durationMinutes: 25
    summary: "Combine active and evaluate rulesets with branch protection for two refs."
  - title: "Review a bypass exception"
    durationMinutes: 15
    summary: "Compare actor and mode evidence with an approved exception without testing bypass."
discussionQuestions:
  - "Why do rulesets not follow a simple last-rule-wins model?"
  - "How should unavailable evaluation support change the verification plan?"
commonPitfalls:
  - "Treating evaluate mode as blocking enforcement."
  - "Ignoring inherited organization rules."
slideTalkingPoints:
  - "Effective policy is ref-specific and source-aware."
  - "Classic protection and layered rulesets have different matching semantics."
---

## Demo sequence

1. Select two refs and a versioned baseline.
2. Resolve inherited and repository filters and enforcement modes.
3. Add the applicable classic branch protection.
4. Inspect bypass actors and identify plan-dependent evidence gaps.
5. Present a reconciliation proposal and sandbox verification matrix.

## Exercise facilitation

Use fixtures with one excluded branch and an evaluate-only signature requirement.
Require learners to preserve each active layered constraint.
The exception exercise must distinguish permission to bypass from actual bypass use.
Assess honest effective-policy uncertainty when inherited details are unavailable.

## Safe delivery

Fixtures allow demonstration without organization administrator access.
A live sandbox requires rules/protection read permissions; inherited reads may be separate.
Do not switch enforcement modes or relax protections during class.
Use pre-recorded rule insights when the feature is unavailable on the teaching plan.
