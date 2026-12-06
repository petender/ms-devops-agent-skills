---
name: github-repository-ruleset-reconciler
description: "Use this skill when existing GitHub repository rulesets and branch protections need an effective-policy reconciliation against an approved baseline."
---

# GitHub Repository Ruleset Reconciler

## When and scope

Audit named branches or tags in existing repositories against supplied expectations.
Replace manual comparison of inherited rulesets, repository rulesets, and branch protection.
Do not create a universal policy baseline or replace existing authoring workflows.
Ruleset enforcement and evaluation capabilities vary by repository type and plan.

## Inputs and access

- Obtain owner/repository, target refs, organization scope, and baseline version.
- Request repository rules and branch-protection read access.
- Inherited organization/enterprise details may require additional authorized readers.
- Discover available GitHub tools or documented REST ruleset/protection operations.
- Record active, disabled, and evaluate modes only where the current feature is available.
- Capture ruleset IDs, source level, target filters, bypass actors, and exception records.
- Do not request tokens or organization-wide private data outside the scoped audit.

## Evidence-backed workflow

1. Freeze repository, refs, baseline, and snapshot time.
   Distinguish branch rules, tag rules, and push rulesets; do not conflate their targets.
2. Enumerate applicable repository and inherited rulesets with inclusion/exclusion filters.
   If inherited visibility is incomplete, flag effective policy as partially known.
3. Read enforcement mode and exact rule parameters.
   A disabled or evaluate-only rule is not an active blocking control.
4. Read classic branch-protection configuration for each selected branch.
   Only one classic branch-protection rule applies; its matching behavior differs from rulesets.
5. Reconcile all applicable active rulesets with the applicable branch protection.
   Multiple rulesets layer rather than simply overriding one another; preserve each constraint.
6. Compare required reviews, status checks, push restrictions, signatures, and other baseline rules.
   Record status-check identities and app bindings where configured, not just names.
7. Review ruleset bypass actors and classic protection exceptions separately.
   Explain bypass mode and accepted exceptions without exercising bypass.
8. Classify conflicts, weakening gaps, redundancies, and approved deviations.
   Where available, use rule insights/evaluation evidence to assess proposed corrections.
9. Draft a minimal scoped change and verification matrix.
   After explicit approval, re-read rules and verify in a sandbox; do not assume evaluate exists.

## Output contract

Return a ref-specific policy matrix:

| Ref | Rule source/ID | Enforcement | Effective constraint | Baseline delta | Evidence |
| --- | --- | --- | --- | --- | --- |
| Full target | Repository/inherited/classic | Active/evaluate/disabled | Layered requirement | Classification | Snapshot |

Include bypass actors, feature/plan limits, unresolved inheritance, and proposed changes.
State whether evaluation or rule insights are actually available, with evidence.
Provide owner approval and verification cases rather than automatic reconciliation.

## Guardrails

- Read-only first; ruleset edits, protection changes, and bypass changes need explicit approval.
- Never weaken enforcement or exercise bypass to resolve a conflict.
- Do not assume the most recently created rule overrides all others.
- Never disclose credentials or unrelated actor information.
- Report missing APIs, administrative visibility, plan restrictions, and unsupported evaluation.
- Do not silently substitute classic protection for unavailable rulesets; verify observed behavior.

## Worked example

Hypothetical evidence: an inherited active ruleset requires two reviews, a repository
ruleset requiring signatures is in evaluate mode, and classic protection requires CI.
Expected output: reviews and CI are blocking; signatures are not confirmed blocking.
If the baseline requires signatures, propose an approved mode correction only after
checking plan support and sandbox impact, not claiming evaluate already enforces it.

## Reference

Use [GitHub rulesets documentation](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets) and the [rules REST reference](https://docs.github.com/en/rest/repos/rules).
