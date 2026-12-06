---
name: azure-ephemeral-environment-lifecycle
description: "Use this skill when the user asks to manage Azure pull-request environment creation, expiry, reopen behavior, and safe teardown through approved pipelines."
---

# Azure Ephemeral Environment Lifecycle

## When and scope

- Coordinate lifecycle for a named repository/PR environment, not general resource cleanup.
- Replace manual tracking of PR state, deployments, ownership, expiry, and teardown races.
- A PR label or resource name is a selector hint, not sufficient deletion authority.
- Never delete broadly by prefix, subscription, or unverified resource-group membership.

## Inputs and access

- Obtain repository/PR ID, immutable commit, environment ID/generation, and owning team.
- Request PR/event, pipeline/run, Azure inventory, state/deployment record, and cost reads.
- Define dedicated scope, exact resource ledger, isolation rules, TTL timezone, and budget.
- Identify approved create/update/destroy pipelines and their locking/concurrency mechanism.
- Separate read-only planning from apply/destroy, PR labels, comments, and TTL mutations.
- Read only first; every lifecycle mutation must pass the approved pipeline and scope gate.
- Never accept untrusted PR code with privileged deployment credentials without the approved trust gate.

## Evidence workflow

1. Read PR state, labels, head commit, reopen history, and current environment generation.
2. Reconcile the authoritative deployment/state ledger with live Azure IDs and owner/TTL tags.
3. Verify dedicated subscription/group boundaries and absence of shared production resources.
4. Check isolation of network, identities, data, DNS, and outbound side effects.
5. Use sanitized test data; never copy production credentials or personal data into previews.
6. Confirm TTL, expected cost, budget alerts, and owner escalation; budget alerts are not a hard spend cap.
7. Model transitions: requested, provisioning, ready, updating, expired, teardown-pending, and removed.
8. Define retry/idempotency keys using repository, PR, environment generation, and pipeline run.
9. Route approved create/update through the authoritative IaC pipeline, not ad hoc agent writes.
10. Capture created IDs, state/workspace or deployment scope, generation, and readiness checks.
11. For close/expiry, propose teardown only after reconciling the exact resource ledger.
12. Acquire the approved lifecycle lock; re-read PR state/head, generation, TTL, and active runs.
13. On reopen, renewal, or concurrent update, cancel stale teardown and reconcile the new generation.
14. Keep the lock/coordination boundary through destructive work so a late reopen cannot race creation.

## Approval and verification

- Use current [Azure Pipelines documentation](https://learn.microsoft.com/azure/devops/pipelines/) or [GitHub Actions concurrency guidance](https://docs.github.com/en/actions/using-jobs/using-concurrency).
- Discover actual lock/cancellation guarantees; cancellation alone may not stop an in-progress delete.
- Approval must bind the pipeline, generation, exact IDs, retained dependencies, TTL, and cost.
- Recheck ownership/dependencies immediately before each approved destructive stage.
- Stop on ledger mismatch, shared resources, missing lock support, active provisioning, or reopened PR.
- Terraform state locking alone does not serialize all PR lifecycle events; add approved coordination.
- Never remove state records or force-unlock to make a failed teardown appear complete.
- Verify exact resources removed, shared dependencies preserved, ledger updated, and PR state still consistent.
- Report partial deletion, lingering billable resources, missing permissions, and unresolved race conditions.

## Output contract

Return a lifecycle record: repo/PR/head, environment/generation, owner, exact IDs,
isolation, TTL, budget, current state, active runs, lock evidence, and proposed transition.
Include approval, pipeline/run links, readiness or teardown checks, and retained-resource list.
Separate desired lifecycle state from verified Azure state; never declare removal from PR closure alone.

## Worked example — hypothetical fixture

- Input: PR 84 closes while generation 3 is ready; teardown is queued with an exact resource ledger.
- Before deletion, the locked recheck sees PR 84 reopened and a generation 4 update request.
- Output: cancel generation 3's stale teardown and reconcile update ownership under the same coordination.
- If deletion has started, stop new provisioning until its state is reconciled; do not race a recreate.
- A shared DNS zone is excluded even if it carries the PR label.
- Success means one consistent approved generation or verified exact teardown, not an empty prefix search.
