---
learningObjectives:
  - "Inventory installation-specific permissions and repository selection."
  - "Confirm internal purpose and ownership without relying on activity alone."
  - "Propose access reduction with dependency verification and explicit approval."
prerequisites:
  - "Authorized GitHub App installation metadata reader or sanitized owner exports."
  - "GitHub CLI 2.x or supported tools and optional permitted audit-log visibility."
demoScriptMinutes: 20
exercises:
  - title: "Review a broad installation"
    durationMinutes: 25
    summary: "Compare all-repository grants with owner-confirmed integration needs and propose scope review."
  - title: "Assess an apparently inactive app"
    durationMinutes: 15
    summary: "Use periodic release dependencies and audit-retention limits to avoid unsupported revocation."
discussionQuestions:
  - "Why is an app publisher not necessarily the internal integration owner?"
  - "What can a missing event history establish about necessity?"
commonPitfalls:
  - "Revoking access based solely on old observed activity."
  - "Mixing OAuth grants with GitHub App installations."
slideTalkingPoints:
  - "Access necessity is owner- and dependency-confirmed."
  - "Installation scope is specific even when the app identity is shared."
---

## Demo sequence

1. Identify installation IDs, app identity, and current granted permissions.
2. Compare selected-repository access with a broad all-repository installation.
3. Separate publisher, administrator, and internal service owner.
4. Review audit-window limitations and a quarterly release dependency.
5. Produce a proposal-only access matrix and dependent-check verification plan.

## Exercise facilitation

Provide sanitized installations with one pending permission request and one missing owner.
Require learners to distinguish requested permissions from already granted permissions.
The inactivity exercise includes a periodic recovery or release use case.
Assess owner follow-up and impact analysis rather than aggressive revocation counts.

## Safe delivery

Use metadata exports with no private keys, tokens, or webhook secrets.
A live review requires installation visibility; audit-log access is separately authorized.
Do not mint installation tokens or accept permissions for the classroom inventory.
Any suspension/revocation demonstration uses pre-recorded sandbox owner actions.
