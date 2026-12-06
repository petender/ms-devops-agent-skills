---
name: github-dependency-update-campaign
description: "Use this skill when existing Dependabot pull requests need a compatibility-aware, security-prioritized update campaign with tests and normal review gates preserved."
---

# GitHub Dependency Update Campaign

## When and scope

Coordinate already open Dependabot PRs in named repositories.
Replace manual inspection of alerts, manifests, changelogs, conflicts, and checks.
Do not set up dependency scanning, reauthor CI, or grant automatic merge authority.
Treat vulnerability urgency and upgrade compatibility as separate decision dimensions.

## Inputs and access

- Obtain repositories, PR IDs or selection window, owners, and release constraints.
- Request PR/source/check read access and optional Dependabot alert visibility.
- Private alert access may require additional security permissions and supported features.
- Discover official PR, check, dependency-alert, and dependency graph read tools.
- Record supported runtimes, package managers, lockfile policy, and test requirements.
- Read actual manifests and project scripts; never invent install/test commands.
- Define a sandbox that will not expose privileged secrets to update branch code.

## Evidence-backed workflow

1. Inventory scoped PRs with ecosystem, manifest path, base revision, and proposed versions.
   Confirm actual changed files and author identity rather than relying on PR titles.
2. Link relevant alerts and patched-version information where accessible.
   Missing alert visibility means unknown security impact, not absence of risk.
3. Read authoritative changelogs, migration notes, and supported runtime ranges.
   Distinguish patch/minor/major labels from actual compatibility evidence.
4. Map direct/transitive constraints and shared lockfiles across candidate PRs.
   Identify ordering, mutually conflicting updates, and compatible update batches.
5. Review current check outcomes, merge conflicts, required reviews, and baseline failures.
   A failure pre-existing on the base branch differs from an update regression.
6. Prioritize by exposure evidence, severity, fix availability, compatibility risk, and release timing.
   Do not invent exploitability or numeric urgency from version age alone.
7. Produce an ordered campaign with owner, test matrix, rollback, and stop conditions.
   Group only when evidence supports compatibility; preserve traceable individual changes.
8. Propose approved refresh/rebase, compatibility edits, or reviewer requests.
   Use supported Dependabot/GitHub operations; do not silently write bot comments or merge.
9. After each authorized update, verify lockfile consistency, required checks, and alert state.
   Reassess dependent PRs; closing a PR or merging does not by itself prove remediation.

## Output contract

Return a campaign board:

| PR | Security evidence | Compatibility/order | Checks/review | Owner | Next approved step |
| --- | --- | --- | --- | --- | --- |
| Link and versions | Alert/advisory or unknown | Constraint and prerequisite | Current results | Maintainer | Test, refresh, review |

Include dependency ordering, safe batches, blocking conflicts, expected test commands
from repository documentation, rollback points, and post-merge alert verification.
Keep proposals separate from performed actions.

## Guardrails

- Read-only first; comments, rebases, edits, test execution, and merges require explicit approval.
- Never bypass required checks, enable blanket auto-merge, or merge solely on bot identity.
- Do not run dependency lifecycle scripts with production credentials.
- Never disclose registry tokens, secret CI output, or private alert details outside scope.
- Report unavailable APIs, dependency data, alert licenses, and permission gaps.
- Do not guess compatibility; verify tests and re-read alert status after authorized changes.

## Worked example

Hypothetical evidence: PR 41 updates a vulnerable HTTP library; PR 42 updates its
framework peer but requires a newer runtime; both touch one lockfile.
Expected output: prioritize the patched library, confirm constraints and runtime support,
then sequence or combine only with maintainer approval and documented tests.
No automatic merge occurs; verify the resolved dependency and alert state afterward.

## Reference

Use [Dependabot pull request guidance](https://docs.github.com/en/code-security/dependabot/working-with-dependabot) and [Dependabot alerts REST reference](https://docs.github.com/en/rest/dependabot/alerts).
