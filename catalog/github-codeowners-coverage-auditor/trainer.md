---
learningObjectives:
  - "Apply active-file selection and last-match CODEOWNERS precedence."
  - "Find sensitive-path gaps and invalid or unverified owners."
  - "Separate ownership coverage from enforced code-owner review."
prerequisites:
  - "GitHub source/error/protection reader and optional authorized team visibility."
  - "GitHub CLI 2.x or supported tools and a supplied sensitive-path ownership baseline."
demoScriptMinutes: 18
exercises:
  - title: "Find a shadowed sensitive rule"
    durationMinutes: 20
    summary: "Evaluate late patterns and empty-owner overrides across fixture paths."
  - title: "Audit ownership enforcement"
    durationMinutes: 15
    summary: "Combine coverage with team-access and protection evidence without conflating them."
discussionQuestions:
  - "Why can a correct-looking early pattern fail to assign ownership?"
  - "What is unknown when a referenced private team's access cannot be inspected?"
commonPitfalls:
  - "Unioning owners from every matching line."
  - "Assuming CODEOWNERS alone blocks merges."
slideTalkingPoints:
  - "The base branch's active file determines review behavior."
  - "CODEOWNERS itself is a sensitive path that needs ownership."
---

## Demo sequence

1. Locate the active CODEOWNERS file and target revision.
2. Read syntax-error evidence and enumerate sensitive tracked paths.
3. Trace a path through an early narrow rule and a later broad rule.
4. Validate team eligibility where visible and retain access unknowns.
5. Report coverage separately from review-enforcement settings.

## Exercise facilitation

Include two CODEOWNERS locations, a late wildcard, and an empty-owner override.
Require line-number evidence for each effective match.
The enforcement exercise includes valid ownership without required review.
Assess whether learners identify both self-coverage and independent enforcement gaps.

## Safe delivery

Use fictional teams and sanitized protection fixtures.
A live sandbox requires source and rules readers; team inspection may need separate access.
Do not grant team access or edit production protections during class.
An approved sandbox PR may demonstrate review requests for representative changed paths.
