---
name: ado-release-evidence-collector
description: "Use this skill when an Azure DevOps release needs a completeness-checked audit pack of commits, work items, tests, approvals, and artifacts rather than deployed-runtime provenance."
---

# Azure DevOps Release Evidence Collector

## When and scope

Collect documentary evidence for a selected release candidate and required controls.
Replace manual audit-pack assembly across run, repository, test, and approval views.
Do not certify compliance or prove what is currently running in an environment.
Deployed artifact/runtime provenance is a separate investigation.

## Inputs and access

- Obtain release identifier, candidate run IDs, repository refs, and audit period.
- Require the audit checklist, evidence retention needs, and accepted exceptions.
- Define YAML or classic release scope and available feature support.
- Request build/release, repository, work-item, test, artifact metadata, and approval readers.
- Discover official read operations for each evidence type; use UI exports when authorized.
- Identify evidence owners and permitted storage location before producing any pack.
- Do not download binaries, private attachments, or full logs unless explicitly in scope.

## Evidence-backed workflow

1. Fix candidate IDs and the audit checklist version.
   Record source systems, collection time, and evidence access limitations.
2. Link the candidate to recorded commits and repository/template revisions.
   Distinguish explicit run associations from an inferred branch comparison.
3. Collect associated work items and relevant review/PR links.
   Missing links remain gaps; do not invent associations from similar titles.
4. Read published test runs, counts, results, and test policy expectations.
   Include failed/skipped tests and distinguish absent publication from zero failures.
5. Collect approval/check evaluations relevant to the candidate.
   Preserve actual decision, actor metadata permitted by scope, and timestamp.
6. Inventory artifact names, IDs, versions, retention state, and available digests.
   An artifact label alone does not prove immutable content or runtime deployment.
7. Match each checklist control to evidence with a direct link or authorized snapshot.
   Classify complete, missing, inaccessible, conflicting, or exception-approved.
8. Assemble an index plus redacted supporting excerpts only as requested.
   Preserve stable IDs and timestamps; separate observed facts from reviewer interpretation.
9. Verify links, cross-reference candidate IDs, and review completeness with the owner.
   Record expired evidence and retention actions requiring approval; do not mark gaps passed.

## Output contract

Produce an audit-pack index:

| Control | Candidate | Evidence ID/link | Collected at | Status | Gap/owner |
| --- | --- | --- | --- | --- | --- |
| Checklist clause | Run/release ID | Commit, item, test, approval, artifact | UTC time | Completeness classification | Required follow-up |

Add source revision summary, test totals, approval decision summary, and artifact inventory.
State redactions, access gaps, retention risks, and an explicit completeness verdict.
If files are requested, write only to the approved location and include the index.

## Guardrails

- Read-only first; retention edits, downloads outside scope, and publication need approval.
- Never manufacture missing tests, approvals, commit associations, or audit signatures.
- Do not equate build evidence with deployed-runtime provenance or compliance certification.
- Never disclose tokens, secret log output, or unnecessary personal information.
- Report unavailable APIs, expired artifacts/logs, permissions, and license limitations.
- Do not silently substitute another candidate; verify every cross-link against the chosen IDs.

## Worked example

Hypothetical candidate: run 540 has commit and work-item links, 210 passing tests,
an approval record, and an artifact whose digest is not exposed by available metadata.
Expected output: four documented evidence categories plus an explicit digest gap.
The pack reports completeness against the supplied checklist, not a claim about
the production runtime or an invented hash.

## Reference

Use the official [Azure DevOps REST API overview](https://learn.microsoft.com/en-us/rest/api/azure/devops/) to select supported Build, Test, Release, and Approvals and Checks reads.
