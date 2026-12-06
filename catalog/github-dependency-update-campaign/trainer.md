---
learningObjectives:
  - "Prioritize existing update PRs using security and compatibility evidence."
  - "Sequence shared dependency and lockfile changes safely."
  - "Verify remediation while preserving normal review and check gates."
prerequisites:
  - "GitHub PR/source/check reader and optional authorized Dependabot alert reader."
  - "GitHub CLI 2.x or supported tools, manifests, changelogs, and documented test scripts."
demoScriptMinutes: 22
exercises:
  - title: "Sequence a dependency campaign"
    durationMinutes: 25
    summary: "Order three fixture PRs with peer constraints, a shared lockfile, and one security fix."
  - title: "Review a failed update check"
    durationMinutes: 15
    summary: "Compare base and PR failures to separate an upgrade regression from existing instability."
discussionQuestions:
  - "Why can a minor update still be operationally incompatible?"
  - "What must be verified after merge before calling an alert remediated?"
commonPitfalls:
  - "Treating passing checks as permission to bypass required reviews."
  - "Installing update branches with privileged registry credentials."
slideTalkingPoints:
  - "Security priority and compatibility ordering are independent axes."
  - "Campaigns preserve traceability and stop on unexplained regression."
---

## Demo sequence

1. Inventory existing PR files and exact proposed versions.
2. Link an alert to patched-version evidence without assuming exploitability.
3. Read runtime and peer constraints from authoritative notes.
4. Map lockfile conflicts and compare base versus PR checks.
5. Produce an ordered board with tests, owner approvals, and post-merge verification.

## Exercise facilitation

Provide manifests and sanitized check/alert exports for three related PRs.
Include one unavailable alert record; learners must retain unknown security impact.
The failed-check exercise must not dismiss a true regression as a baseline fault.
Assess ordering rationale and preservation of merge gates.

## Safe delivery

Fixtures avoid dependency installation and private alert exposure.
A live sandbox needs read permissions; branch execution and comments need approval.
Use isolated credentials and read actual package scripts before any approved test.
Do not enable auto-merge or bypass protections as part of the demo.
