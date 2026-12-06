---
name: azure-incident-engineering-handoff
description: "Use this skill when the user asks to turn an Azure incident into actionable Azure DevOps work items or GitHub issues with evidence and confirmed engineering ownership."
---

# Azure Incident Engineering Handoff

## When and scope

- Convert a named incident into engineering follow-up, not a generic runbook or live mitigation.
- Replace manual copying of timelines, evidence, repro steps, and action ownership into trackers.
- A plausible root cause remains a hypothesis until supported and confirmed.
- Do not create noisy duplicate issues or imply an owner accepted work without confirmation.

## Inputs and access

- Obtain incident ID, affected service/environment, timeframe, severity, and incident owner.
- Request sanitized incident records, telemetry/change evidence, and tracker/repository reads.
- Identify Azure DevOps organization/project or GitHub repository and team triage conventions.
- Obtain confirmed engineering owner, priority policy, acceptance criteria, and disclosure boundaries.
- Creating/updating items, comments, links, labels, or attachments requires separate approval.
- Read only first; never include credentials, tokens, connection strings, customer PII, or raw sensitive logs.

## Evidence workflow

1. Establish a UTC timeline from alert, symptom, deployment, mitigation, and recovery timestamps.
2. Preserve source links, observation times, and confidence rather than copying unrestricted evidence.
3. Separate confirmed observations, owner-confirmed conclusions, hypotheses, and open questions.
4. State customer/service impact using approved aggregates, without individual identifiers.
5. Describe the mitigation actually taken and its observed result; do not rewrite it as proven root cause.
6. Build safe reproduction steps in a sandbox, with prerequisites and expected/observed behavior.
7. If reproduction is unsafe or unavailable, document the limitation and substitute evidence-based tests.
8. Split follow-ups by independently verifiable engineering outcome, not by every timeline event.
9. Confirm each item's owner/team and acceptance criteria with the incident/engineering authority.
10. Search existing items using incident ID, service, proposed outcome, and approved deduplication key.
11. Compare semantic overlap; do not create a duplicate simply because the title differs.
12. Draft new items or updates with links to existing incident/problem records and dependency edges.
13. Discover tracker schema, supported work-item types/fields, labels, and permissions before writing.
14. Store the proposed idempotency key in a supported field/body convention, not an invented API property.

## Approval and verification

- Use [Azure DevOps work item documentation](https://learn.microsoft.com/azure/devops/boards/work-items/) or [GitHub Issues documentation](https://docs.github.com/en/issues).
- Approval names destination, sanitized payload, owner, item count, and new-versus-update actions.
- Re-search before creation to handle concurrent triage and retry after uncertain write responses.
- If a write times out, verify whether it succeeded before retrying; do not blindly duplicate.
- Link restricted evidence only where recipients are authorized; never upload raw incident archives by default.
- Read back created/updated items and verify body, owner, links, criteria, and duplicate key.
- If owner assignment is unsupported or denied, retain the confirmed team in text and flag the gap.
- Report missing permissions, unsafe repro, disputed cause, and incomplete evidence explicitly.
- Do not close the incident or declare engineering work complete merely because a ticket was created.

## Output contract

Return a handoff summary with impact, UTC timeline, confirmed findings, hypotheses, and evidence.
For each action include outcome, safe repro, acceptance criteria, confirmed owner,
destination, dedupe key, existing/new item decision, approval, URL/ID, and read-back status.
Include unresolved questions, dependencies, redaction notes, and any write failures.

## Worked example — hypothetical fixture

- Input: incident `INC-fixture-42` recovered after reverting a deployment; the precise failure is unproven.
- Evidence shows error rate and config changes align in time, but no safe production repro exists.
- A GitHub issue already tracks the config-validation gap with the incident's dedupe key.
- Output: propose updating that issue with sanitized timeline and a sandbox regression test.
- A second item covers an owner-confirmed detection delay with separate acceptance criteria.
- After approval, read back both changes; retain root cause as a hypothesis and never attach raw logs.
