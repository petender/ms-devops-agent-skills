---
learningObjectives:
  - "Establish authoritative IaC ownership across Azure, repositories, pipelines, and state."
  - "Choose approved drift reconciliation without blind applies, imports, or state edits."
prerequisites:
  - "Fabricated Azure changes, Bicep what-if, Terraform plan, and repository/run mappings."
  - "For optional sandbox previews, use repository-pinned Bicep or Terraform versions and secure approved credentials."
demoScriptMinutes: 25
exercises:
  - title: "Codify an approved emergency change"
    durationMinutes: 30
    summary: "Link live drift to its owning deployment and propose a source correction instead of reverting owner-approved behavior."
  - title: "Handle unknown Terraform ownership"
    durationMinutes: 15
    summary: "Block reconciliation when backend or workspace identity is unverified rather than importing the resource blindly."
discussionQuestions:
  - "How do runtime-managed properties differ from configuration drift?"
  - "What makes a plan stale or unsafe to execute even before an apply?"
commonPitfalls:
  - "Inferring ownership from similar resource names."
  - "Editing state or applying a refresh-only change as diagnosis."
slideTalkingPoints:
  - "Desired state must be both authoritative and approved."
  - "Preview evidence is scoped, versioned, and time-bound."
---

## Demo sequence

1. Trace resource ownership through deployment and pipeline evidence for five minutes.
2. Compare live, source, and approved values for five minutes.
3. Explain Bicep scope versus Terraform workspace identity for five minutes.
4. Review redacted previews and their limitations for five minutes.
5. Present reconciliation approval and same-scope verification.

## Fixture or sandbox

Use redacted plan summaries rather than raw state files.
A sandbox preview must inspect providers and data sources before execution.
No apply, import, force-unlock, or state modification is needed for training.
Assessment: require an owner-approved desired value and an unresolved workspace blocker.
