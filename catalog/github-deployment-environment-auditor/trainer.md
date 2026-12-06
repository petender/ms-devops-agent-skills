---
learningObjectives:
  - "Connect actual workflow environment targets to release-control settings."
  - "Audit reviewer and ref restrictions using current plan capabilities."
  - "Review secret metadata without drawing unsupported credential conclusions."
prerequisites:
  - "GitHub environment/source reader and secret-name metadata visibility or fixtures."
  - "GitHub CLI 2.x or supported tools, plan details, and a release-control baseline."
demoScriptMinutes: 20
exercises:
  - title: "Compare production controls with a baseline"
    durationMinutes: 20
    summary: "Find reviewer and branch-restriction gaps and distinguish unavailable plan features."
  - title: "Trace an environment consumer"
    durationMinutes: 15
    summary: "Resolve one literal target and retain a dynamic target as unknown with verification questions."
discussionQuestions:
  - "Why is an environment secret timestamp not proof of credential validity?"
  - "What happens when a job name resembles production but targets no environment?"
commonPitfalls:
  - "Assuming all configured reviewers must approve."
  - "Treating unavailable plan features as silently enabled controls."
slideTalkingPoints:
  - "Protections apply to actual environment references."
  - "Metadata review and secret health testing are separate activities."
---

## Demo sequence

1. Inventory exact environment names and expected baseline controls.
2. Trace workflow targets at a recorded revision.
3. Inspect reviewers, self-review, ref restrictions, and available bypass settings.
4. Show secret-name metadata and explain its evidence limits.
5. Produce scoped findings with plan caveats and sandbox verification cases.

## Exercise facilitation

Provide one literal production target and one unresolved expression.
Include a repository plan where a requested protection is unavailable.
Require learners to distinguish configuration drift from a capability gap.
Assess verification of both allowed and disallowed refs without executing production deployment.

## Safe delivery

Use fixtures with secret names only and fictional reviewer identities.
A live sandbox requires environment/source readers and separate metadata visibility.
No participant receives production reviewer authority or secret access.
Any allowed/blocked-ref demonstration must use an approved non-production environment.
