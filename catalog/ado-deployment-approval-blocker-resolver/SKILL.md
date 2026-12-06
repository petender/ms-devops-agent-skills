---
name: ado-deployment-approval-blocker-resolver
description: "Use this skill when an existing Azure DevOps deployment is blocked by resource approvals or checks and needs explanation and authorized-owner routing without bypass."
---

# Azure DevOps Deployment Approval Blocker Resolver

## When and scope

Explain pending, rejected, timed-out, or failed gates for a specific deployment run.
Replace manual navigation between stage status and resource-owner approval screens.
Do not redesign deployment strategy, edit YAML to evade checks, or approve on behalf of others.
Resource checks configured outside YAML are authoritative.

## Inputs and access

- Record organization, project, run ID, stage, environment, and requested deployment time.
- Obtain run/timeline and applicable resource/check metadata read permissions.
- Identify environments, service connections, pools, repositories, and groups consumed.
- Discover official Approvals and Checks read operations or available UI evidence.
- Check API version and feature availability before relying on check evaluation details.
- Request resource-owner contact metadata only within the stated scope.
- Do not request environment secrets or authentication payloads.

## Evidence-backed workflow

1. Confirm the exact stage state and distinguish checks from failed execution tasks.
   Capture run revision, target resources, and the time-stamped evaluation snapshot.
2. Enumerate checks on every resource consumed by the stage.
   YAML intent alone cannot establish the active approval/check configuration.
3. Classify blockers by check type and phase.
   Separate static checks, pre/post approvals, dynamic checks, and exclusive locks.
4. Read each evaluation's status, owner, timeout, and safe diagnostic message.
   Record missing evaluations rather than assuming they passed.
5. For approvals, identify required reviewers, eligibility rules, and pending decisions.
   Respect self-approval restrictions, deferred approval times, and owner delegation rules.
6. For automated checks, link the actual failing condition or external evaluation.
   Business hours, branch control, REST checks, and locks need different owner actions.
7. Explain dependencies: one satisfied approval may leave another resource blocked.
   For an exclusive lock, identify the holder where visible without cancelling it.
8. Draft an owner-routed request with run link, blocker, evidence, and requested decision.
   Request remediation or a legitimate approval, never gate removal or bypass.
9. After authorized owner action, re-read evaluations and stage status.
   Report resumed, still blocked, rejected, or timed out; verify execution separately.

## Output contract

Return a deployment blocker brief:

| Resource/check | Current state | Evidence/time | Authorized owner | Legitimate next step |
| --- | --- | --- | --- | --- |
| Stable IDs | Pending, failed, timed out, unknown | Evaluation link | Reviewer/resource owner | Decision or repair |

Include a short routing message, remaining blockers, timeout implications, and recheck time.
State whether a fresh evaluation/run would be required, without starting one automatically.

## Guardrails

- Start read-only; communications or remediation mutations require explicit approval.
- Never bypass, disable, weaken, auto-approve, or impersonate a reviewer.
- Do not change YAML to avoid a protected resource or silently select another environment.
- Never disclose secrets or raw external-check authentication data.
- Report unsupported APIs, unavailable features/licenses, and missing reviewer visibility.
- Verify the authoritative check state; notification delivery is not approval evidence.

## Worked example

Hypothetical evidence: production approval is complete, but the service connection's
business-hours check remains pending until 18:00 UTC and an environment lock is held.
Expected output: two remaining blockers with resource owners and timing; request an
owner review of the lock, wait for the allowed window, and recheck without bypassing.

## Reference

Use [Azure Pipelines approvals and checks](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals) and the official [Approvals and Checks REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/approvalsandchecks/).
