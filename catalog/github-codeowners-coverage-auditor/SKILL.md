---
name: github-codeowners-coverage-auditor
description: "Use this skill when existing GitHub CODEOWNERS needs coverage, precedence, owner-validity, and sensitive-path review with ownership enforcement checked separately."
---

# GitHub CODEOWNERS Coverage Auditor

## When and scope

Audit a repository's active CODEOWNERS file on specified target/base branches.
Replace manual pattern inspection and ownership coverage spreadsheets.
Do not assume ownership assignment itself requires review before merge.
Include the CODEOWNERS file and CI/security configuration among sensitive paths.

## Inputs and access

- Obtain repository, target/base branch, revision, and an owner-supplied sensitive-path list.
- Request source/tree, CODEOWNERS error, rules/protection, and permitted owner/team reads.
- Team visibility and repository access may require an organization-authorized reader.
- Discover official contents, CODEOWNERS errors, teams, and protection read operations.
- Use current GitHub CODEOWNERS syntax, not full gitignore syntax or guessed glob semantics.
- Record intentional unowned paths and approved exceptions.
- Do not collect unrelated membership details or authentication data.

## Evidence-backed workflow

1. Locate the active file using GitHub's search order: `.github`, root, then `docs`.
   Evaluate the base branch version for PR behavior; another file may be ignored.
2. Read the file at a recorded revision and inspect GitHub-reported syntax errors.
   Check current supported size limits and unavailable error-endpoint evidence.
3. Enumerate tracked scoped paths from the repository tree at the same revision.
   Include workflow files, deployment settings, security configuration, and CODEOWNERS itself.
4. Evaluate matching lines in order using supported CODEOWNERS semantics.
   The last matching pattern supplies ownership; owners are not unioned across lines.
5. Identify explicit empty-owner overrides and unexpected broad late patterns.
   Track line numbers so missing ownership can be traced to its effective match.
6. Validate referenced users/teams and required repository write access where visible.
   A team must be visible and eligible; inaccessible team metadata remains unknown.
7. Compare sensitive-path coverage with expected owning teams and documented exceptions.
   Do not invent owners from commit frequency or directory naming.
8. Read branch protection/rulesets requiring code-owner reviews separately.
   Report coverage and enforcement as independent findings, including bypass exceptions.
9. Draft a minimal owner-approved correction and representative PR verification cases.
   After explicit approval, recheck errors, last-match coverage, and expected review requests.

## Output contract

Return a coverage and enforcement report:

| Path | Effective pattern/line | Owners | Validity/access | Expected owner | Finding |
| --- | --- | --- | --- | --- | --- |
| Tracked file | Last matching rule | User/team or none | Verified or unknown | Supplied baseline | Gap/exception |

Include active file location/revision, syntax errors, shadowed rules, team visibility gaps,
CODEOWNERS self-coverage, and separate code-owner-review enforcement evidence.
Propose representative path tests rather than claiming a glob implementation is authoritative.

## Guardrails

- Read-only first; file edits, team access changes, PR creation, and rule changes need approval.
- Never add unknown teams or grant write access solely to silence an invalid-owner warning.
- Do not assume all listed owners must approve; check actual review-enforcement semantics.
- Never disclose tokens or unnecessary organization membership data.
- Report missing errors/API access, team visibility, plan limits, and unsupported patterns.
- Do not silently substitute gitignore behavior; verify with GitHub errors and sandbox PRs.

## Worked example

Hypothetical file: an early `/payments/ @org/payments` rule is followed by
`* @org/general`; the later rule owns payment files under last-match semantics.
Expected output: a sensitive-path ownership mismatch, plus a check that the active
CODEOWNERS file is itself owned. Even correct owners do not prove required review
unless the applicable branch rule explicitly enforces code-owner approval.

## Reference

Use [GitHub CODEOWNERS documentation](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners) and the [CODEOWNERS errors REST operation](https://docs.github.com/en/rest/repos/repos#list-codeowners-errors).
