---
name: github-runner-fleet-steward
description: "Use this skill when an existing GitHub self-hosted runner fleet needs health, group, label, update, or untrusted-job isolation review and safe maintenance planning."
---

# GitHub Runner Fleet Steward

## When and scope

Operate a named self-hosted fleet at repository, organization, or enterprise scope.
Replace manual reconciliation of runner status, routing labels, group access, and host health.
Do not provision infrastructure or treat GitHub-hosted runners as customer-managed hosts.
Treat execution of untrusted fork code on persistent runners as a distinct isolation risk.

## Inputs and access

- Obtain runner scope, IDs/groups, repositories, observation window, and maintenance goals.
- Request runner/group metadata and Actions run/job read permissions appropriate to scope.
- Separate approved host telemetry access from GitHub administrative access.
- Discover supported runner/group REST reads and actual plan-dependent group features.
- Record expected labels, platform, update policy, and isolation/rebuild procedure.
- Identify workflows and events allowed to target the fleet.
- Never request registration tokens, removal tokens, host credentials, or environment secrets.

## Evidence-backed workflow

1. Inventory runner IDs, labels, OS, online/offline status, and busy state.
   Timestamp the snapshot and distinguish ephemeral from persistent hosts where evidenced.
2. Map groups to repository/workflow access restrictions that are actually available.
   Repository visibility alone does not prove an untrusted workflow cannot reach the fleet.
3. Match existing `runs-on` requirements to eligible runners and queue observations.
   Label mismatch, busy capacity, and offline status require different remedies.
4. Inspect host/agent version evidence through approved telemetry.
   Check current GitHub update requirements rather than inventing a supported version cutoff.
5. Trace event and code trust boundaries for workflows using self-hosted runners.
   Flag public/fork PR execution, shared privileged networks, and persistent workspace exposure.
6. Review separation by group, host lifecycle, credentials, and network reachability.
   Ephemeral registration helps cleanup but does not by itself prove safe isolation.
7. Draft health, routing, update, or isolation improvements with owners.
   Do not change labels to route jobs onto incompatible or differently trusted hosts.
8. Plan approved maintenance using supported admission controls.
   Prevent new work, then recheck busy state and active jobs before any host change.
9. After owner execution, verify runner status, labels, version, and an approved sandbox job.
   Confirm isolation expectations and rollback; never kill active jobs to meet the window.

## Output contract

Return a fleet table:

| Runner/group | Health/routing evidence | Trust boundary | Finding | Owner/action | Verification |
| --- | --- | --- | --- | --- | --- |
| Stable ID | Time-stamped status and labels | Allowed repo/event | Confirmed or unknown | Approved plan | Expected job/host state |

Include blocked queue examples, update evidence gaps, group-feature limits,
maintenance drain procedure, active-job checks, timeout, and rollback.
Prioritize isolation findings separately from availability findings.

## Guardrails

- Start read-only; group access, label edits, updates, deletion, and host actions need approval.
- Never stop an active job, remove a busy runner, or test with malicious fork code.
- Do not claim labels are security boundaries or assume workspace cleanup removes all compromise.
- Never expose runner tokens, machine credentials, or sensitive host telemetry.
- Report missing APIs, host access, group features/licenses, and uncertain isolation.
- Do not silently move jobs to another trust tier; verify scheduling and health after changes.

## Worked example

Hypothetical evidence: runner 22 is busy in a group accessible to a public repository;
its persistent host can reach a production network, and fork PRs target its label.
Expected output: urgent isolation review plus an owner-approved admission/drain plan.
Wait for the active job to finish; do not kill it or assume changing a label secures the host.

## Reference

Use [GitHub self-hosted runner guidance](https://docs.github.com/en/actions/hosting-your-own-runners/managing-self-hosted-runners/about-self-hosted-runners) and the [self-hosted runners REST reference](https://docs.github.com/en/rest/actions/self-hosted-runners).
