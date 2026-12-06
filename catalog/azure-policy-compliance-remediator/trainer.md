---
learningObjectives:
  - "Explain a policy failure using the effective definition, parameters, and evaluated predicate."
  - "Choose remediation tasks versus manual or IaC fixes without weakening governance."
prerequisites:
  - "A redacted policy-state fixture or sandbox subscription with policy and resource read access."
  - "An approved sandbox change owner for optional remediation; no production writes."
demoScriptMinutes: 20
exercises:
  - title: "Resolve a diagnostic-setting compliance failure"
    durationMinutes: 25
    summary: "Trace an initiative reference, diagnose an identity denial, and draft a bounded remediation and reevaluation checklist."
  - title: "Separate audit from remediation"
    durationMinutes: 15
    summary: "Compare audit and modify fixtures and explain which correction requires an approved IaC change."
discussionQuestions:
  - "What evidence distinguishes evaluation lag from a still-failing predicate?"
  - "Who approves an exemption versus a managed-identity role grant?"
commonPitfalls:
  - "Assuming every noncompliant resource supports a remediation task."
  - "Declaring compliance from deployment success without reevaluation."
slideTalkingPoints:
  - "The effective policy predicate is the source of the diagnosis."
  - "Remediation preserves governance rather than disabling it."
---

## Demo sequence

1. Spend five minutes resolving the fixture assignment and initiative reference.
2. Compare existence conditions and the resource properties for five minutes.
3. Show the identity-denial evidence and draft the approval boundary for five minutes.
4. Finish with a deployment-success fixture and a later compliance result.

## Fixture or sandbox

Use the labelled storage diagnostic-setting example in SKILL.md with fabricated IDs.
For a live demo, use an isolated account and an already approved policy assignment.
Keep the role grant and remediation optional; never demonstrate policy disabling.
Assessment: learners must preserve the predicate and explain one unresolved permission gap.
