---
name: ado-failed-pipeline-investigator
description: "Use this skill when an existing Azure DevOps pipeline fails and the user needs run, log, and commit evidence before fixing or retrying it."
---

# Azure DevOps Failed Pipeline Investigator

## When and scope

Investigate a specific failed build or YAML run, not a new pipeline design.
Replace manual hopping between run summaries, task logs, and commit comparisons.
Treat cancellation, missing approval, and application test failures as separate outcomes.
Route resource-check blockers to the deployment approval skill.

## Inputs and access

- Record organization, project, pipeline ID, failed run ID, branch, and time zone.
- Request the intended outcome and a recent successful comparable run.
- Use run/build, timeline, log, repository, and test-result read permissions only.
- Discover available Azure DevOps tools or official REST operations before calling them.
- Use Build Get, Get Build Timeline, and Get Build Logs as applicable.
- Read source at each run's recorded revision, including referenced template revisions.
- Redact log excerpts locally; never include credentials, tokens, or variable values.

## Evidence-backed workflow

1. Confirm the run ID, result, trigger, source revision, and definition revision.
   Record whether this was a rerun and whether dependencies or inputs differed.
2. Read the timeline to find the first causally failing task.
   Separate upstream failures from skipped jobs and cascading cleanup errors.
3. Collect a short redacted excerpt around that failure with task and log IDs.
   Record exit status, error code, timestamps, and the last successful operation.
4. Compare the same task in a successful run on the same pipeline and agent class.
   Flag differences in parameters, tool versions, dependencies, and queue conditions.
5. Compare commits and template changes between the recorded revisions.
   Link plausible changes to the failing behavior; temporal proximity is not proof.
6. For test failures, inspect published results and assertion details.
   Missing test publication is an evidence gap, not confirmation of a pass.
7. Rank hypotheses as confirmed, supported, or unproven.
   Distinguish deterministic code/configuration faults from network or service transients.
8. Recommend the smallest owner-routed action with a verification condition.
   Suggest a retry only when transient evidence exists and side effects are understood.
9. After explicit retry or repair approval, verify the new run and the original symptom.
   A green retry alone does not establish the root cause.

## Output contract

Return a compact incident brief:

| Field | Required content |
| --- | --- |
| Run | ID, URL, revision, result, comparison run |
| Failure | First causal task, redacted excerpt, evidence links |
| Hypotheses | Confidence, supporting evidence, disconfirming evidence |
| Action | Owner, proposed fix or justified retry, approval needed |
| Verification | Run/result to inspect and unresolved evidence gaps |

## Guardrails

- Start read-only; reruns, cancellations, edits, and deployments require explicit approval.
- Never retry a deterministic test failure merely to obtain a green result.
- Check deployment, publishing, and other non-idempotent effects before any rerun.
- Report unavailable APIs, expired logs, missing permissions, or feature/license limits.
- Do not silently substitute another run, branch, credential, or guessed revision.
- Verify results against the same symptom and retain uncertainty when evidence conflicts.

## Worked example

Hypothetical evidence: run 842 fails package restore with HTTP 503; run 839 on
the same revision and agent image succeeds, and the package service reports an outage.
Expected output: supported transient dependency-service failure; propose one approved
retry after recovery, verify restore and downstream stages, and preserve the outage link.
If the log instead shows a compiler error introduced by a commit, recommend repair, not retry.

## Reference

Use the official [Azure DevOps Build REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/build/) for supported read operations and API versions.
