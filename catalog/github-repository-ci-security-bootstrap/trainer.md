---
learningObjectives:
  - "Apply a supplied onboarding baseline to an existing repository."
  - "Distinguish CI operation and enforcement from workflow-file presence."
  - "Route authoring needs separately from settings and ownership corrections."
prerequisites:
  - "GitHub repository/Actions/rules reader with optional team/security settings visibility."
  - "GitHub CLI 2.x or supported tools, an onboarding baseline, and a sandbox or fixtures."
demoScriptMinutes: 20
exercises:
  - title: "Assess repository onboarding readiness"
    durationMinutes: 20
    summary: "Compare observed CI, token settings, team roles, and ownership with a fixture baseline."
  - title: "Prepare a bounded authoring handoff"
    durationMinutes: 15
    summary: "Describe missing workflow requirements for the existing author skill without generating YAML."
discussionQuestions:
  - "Why is a successful CI run not equivalent to enforced merge validation?"
  - "How should an unsupported security feature be represented in readiness?"
commonPitfalls:
  - "Expanding a settings review into new pipeline or scanner generation."
  - "Calling onboarding complete while inherited access remains unknown."
slideTalkingPoints:
  - "Readiness needs settings, execution, ownership, and policy evidence."
  - "Handoffs preserve scope instead of duplicating authoring skills."
---

## Demo sequence

1. Establish repository classification and approved baseline clauses.
2. Read Actions settings and a recent default-branch CI result.
3. Compare required checks with the actual observed check identities.
4. Inspect team roles, active CODEOWNERS, and supported security settings.
5. Produce acceptance gaps and one explicit authoring handoff.

## Exercise facilitation

Include a successful workflow with no required-check enforcement.
Provide one plan-unavailable security feature and one inaccessible inherited team role.
Learners must distinguish unavailable from unknown and avoid changing the baseline.
The handoff exercise describes inputs for existing author skills, not new YAML.

## Safe delivery

Use sanitized repository/settings fixtures or an existing sandbox.
Read permissions suffice; team/security metadata may require separate authorization.
Do not install scanners, create repositories, or grant roles during class.
An instructor-approved benign CI run can demonstrate final acceptance evidence.
