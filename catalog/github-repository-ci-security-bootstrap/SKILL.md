---
name: github-repository-ci-security-bootstrap
description: "Use this skill when an existing GitHub repository is being onboarded and needs a narrow CI, security-settings, team-access, and CODEOWNERS baseline check without workflow authoring."
---

# GitHub Repository CI and Security Baseline Check

## When and scope

Check operational onboarding readiness of an already created repository.
Replace a manual settings/team/CI onboarding checklist with evidence-linked findings.
Despite the bootstrap slug, do not scaffold repositories or generate security pipelines.
Use existing authoring skills for workflow YAML or new scan setup when requested.

## Inputs and access

- Obtain repository, default branch, approved onboarding baseline, and owning team.
- Define required CI checks, team roles, ownership paths, and supported security features.
- Request repository/source, Actions settings/runs, rules, team access, and security settings reads.
- Security and organization settings may require separate authorized administrators.
- Discover current GitHub read operations and actual plan/visibility feature support.
- Record baseline exceptions, due date, and repository classification.
- Do not request secrets, write tokens, or enterprise-wide administrative access.

## Evidence-backed workflow

1. Confirm repository identity, visibility, default branch, and baseline version.
   Do not create missing infrastructure or assume public/private feature parity.
2. Inventory existing workflows and whether Actions is enabled and constrained by policy.
   Record allowed actions, reusable workflow restrictions, and default token permissions.
3. Read recent default-branch CI results and required-check settings.
   A workflow file's existence is not proof it runs or protects merges.
4. Compare observed build/test check identities with the baseline.
   If YAML is missing, create an authoring handoff, not a generated workflow in this skill.
5. Inspect supported dependency/security settings and alert coverage metadata.
   Mark unavailable secret/code scanning or other features with plan and permission evidence.
6. Review owning-team access against the supplied role baseline.
   Distinguish direct and inherited access; do not grant broad administrator permissions.
7. Locate active CODEOWNERS, check errors, and confirm supplied sensitive-path owners.
   Route detailed pattern coverage to the CODEOWNERS auditor when necessary.
8. Separate readiness gaps into settings, ownership, CI operation, and authoring handoffs.
   Prioritize by explicit onboarding policy, not an invented universal security mandate.
9. Draft owner-approved settings corrections and acceptance evidence.
   After explicit approval, verify changed settings and a representative safe CI run.

## Output contract

Return an onboarding acceptance checklist:

| Baseline item | Observed evidence | Status | Owner | Proposed action/handoff | Acceptance check |
| --- | --- | --- | --- | --- | --- |
| Versioned clause | Setting, run, team, source | Ready/gap/unavailable/unknown | Named role | Scoped proposal | Evidence needed |

Include existing workflow results, token/action settings, security-feature support,
team/ownership findings, and documented exceptions.
Use `gha-workflow-author` for required YAML and `devsecops-preflight` for scan setup.
State which readiness items remain unverified; do not claim onboarding is complete prematurely.

## Guardrails

- Read-only first; settings, teams, PRs, and trial runs require explicit approval.
- Do not scaffold workflows, install scanners, or create OIDC trust under this narrow check.
- Never bypass required checks or silently downgrade a baseline to fit the plan.
- Do not expose secrets or unrelated team/member data.
- Report unavailable APIs, security features/licenses, inherited access, and permission gaps.
- Verify actual settings and check execution after owner actions, not merely file presence.

## Worked example

Hypothetical baseline: team `platform` has maintain access, CI is required, and
workflow changes have code owners. Snapshot: CI succeeds but is not required,
the team is read-only, and CODEOWNERS omits `.github/workflows`.
Expected output: three owner-routed onboarding gaps and acceptance checks.
No YAML or scanner is generated; missing workflow authoring would be a separate handoff.

## Reference

Use [GitHub repository settings documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features) and [GitHub Actions administration guidance](https://docs.github.com/en/actions/administering-github-actions).
