---
name: ado-artifacts-feed-steward
description: "Use this skill when an existing Azure Artifacts feed needs permission, upstream, retention, or package-version dependency review before safe maintenance."
---

# Azure DevOps Artifacts Feed Steward

## When and scope

Steward scoped existing feeds and their package versions.
Replace manual permission, upstream, lockfile, and retention reconciliation.
This is package-feed maintenance, not pipeline-run artifact cleanup.
Do not assume old package versions are unused or recreatable.

## Inputs and access

- Obtain organization, project scope, feed IDs, package ecosystems, and owners.
- Define retention expectations, release holds, rollback windows, and restore requirements.
- Request feed/settings/permission/package metadata read access and consumer repository reads.
- Discover official Azure Artifacts Packaging APIs for the feed scope and package type.
- Use current documented recycle-bin and restore behavior; do not assume universal windows.
- Record feed views, upstream sources, storage evidence, and billing visibility if available.
- Do not retrieve credentials from package configuration or download package payloads by default.

## Evidence-backed workflow

1. Inventory feeds by ID and organization/project scope.
   Capture views, permissions, retention settings, and upstream-source configuration.
2. Resolve readers, collaborators, contributors, owners, and build service identities.
   Separate package consumption from publish and upstream-save capabilities.
3. Review upstream trust, order, health, and saved-version behavior.
   Flag unexpected public/private sources and unresolved package-source ambiguity.
4. Inventory candidate package versions with creation date, view membership, and status.
   Use official storage evidence where available; do not invent per-version byte counts.
5. Map pinned versions in scoped manifests, lockfiles, release records, and restore logs.
   Identify transitive dependencies and historical rollback consumers where evidenced.
6. Compare candidates with retention exemptions, promoted views, holds, and recovery windows.
   Missing consumer visibility prevents a claim that deletion is safe.
7. Explain soft deletion, recycle-bin availability, restoration limits, and permanence.
   Verify the current ecosystem-specific policy and time window before proposing action.
8. Draft a bounded permissions/upstream/retention correction or version cleanup manifest.
   Include owner approval, dependency check, rollback limits, and expected impact.
9. After explicit approval and supported owner execution, verify settings and consumption.
   Test restore of retained dependencies in a sandbox without publishing new versions.

## Output contract

Return a stewardship report:

| Feed/version | Issue | Consumer/hold evidence | Proposed action | Recovery limit | Owner |
| --- | --- | --- | --- | --- | --- |
| Stable ID and package type | Access, upstream, retention | Revision/run/view | Bounded change | Documented window | Approver |

Include unresolved transitive or cross-project consumers and protected versions.
For cleanup, list exact versions rather than a broad age-based deletion instruction.
State permission and source findings separately from storage opportunities.

## Guardrails

- Read-only first; permissions, upstream changes, retention edits, and deletion need approval.
- Never delete a version needed by a release hold or evidenced rollback dependency.
- Do not promise recreation or immediate restore after permanent removal.
- Never reveal feed tokens, authentication configuration, or private package contents.
- Report missing APIs, ecosystem support, licenses, storage data, and consumer visibility.
- Do not silently switch sources; verify retained restore behavior after approved changes.

## Worked example

Hypothetical evidence: package `Contoso.Core` 2.4.1 is old but pinned in the current
release lockfile; 2.1.0 has no known scoped consumers but cross-project access is unknown.
Expected output: protect 2.4.1 and mark 2.1.0 undecided pending owner checks.
A broad age-only retention proposal is rejected; document the actual recovery policy.

## Reference

Use [Azure Artifacts retention guidance](https://learn.microsoft.com/en-us/azure/devops/artifacts/how-to/delete-and-recover-packages) and the official [Packaging REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/artifacts/).
