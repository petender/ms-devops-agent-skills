---
name: aks-upgrade-planner
description: "Use this skill when the user asks to plan an existing AKS cluster upgrade with compatibility, disruption, and capacity checks."
---

# AKS Upgrade Planner

## When and scope

- Plan a named cluster's upgrade; do not bootstrap clusters or generate manifests.
- Replace manual coordination of supported versions, workloads, add-ons, and surge constraints.
- Fetch currently supported upgrade paths for the region and cluster; do not hard-code versions.
- AKS upgrades generally cannot be downgraded; recovery is not an in-place version rollback.

## Inputs and access

- Obtain cluster ID, region, control-plane and pool versions, maintenance window, and owners.
- Request cluster/resource read access and Kubernetes read access for workloads and events.
- Identify IaC/pipeline authority, upgrade channels, node-image settings, and support tier.
- Obtain availability objectives, workload acceptance tests, backups, and recovery environment.
- Approve upgrade execution and any capacity/network changes separately from planning.
- Read only first; never expose kubeconfig credentials, tokens, or Secret contents.

## Evidence workflow

1. Read live cluster upgrade options and version support dates from current AKS guidance.
2. Identify required intermediate versions, pool/control-plane ordering, and supported version skew.
3. Inventory workload APIs in repositories, Helm releases, live objects, and available audit evidence.
4. Compare deprecated/removed APIs for each planned version; runtime inventory alone is incomplete.
5. Check CRDs, admission webhooks, operators, CSI/CNI, ingress, and add-on compatibility.
6. Confirm chart/operator vendor support and licensing; unknown compatibility blocks assurance.
7. Inspect PDBs, replica availability, unhealthy pods, topology constraints, and drain blockers.
8. Identify local storage, long termination times, and workloads with no disruption tolerance.
9. Model pool surge counts using current rounding behavior and actual pool upgrade settings.
10. Calculate peak VM-family/regional vCPUs and subnet/IP usage for the configured network mode.
11. Include concurrent pools, autoscaler headroom, replacements, and zone/SKU restrictions.
12. Check drain timeouts and soak options supported by the current cluster/API.
13. Rehearse the path on a representative nonproduction cluster and run owner acceptance tests.
14. Define go/no-go gates after control-plane and pool stages with explicit stop conditions.

## Approval and recovery

- Use [AKS upgrade documentation](https://learn.microsoft.com/azure/aks/upgrade-aks-cluster) and current Kubernetes deprecation guides.
- Discover supported management operations; do not invent rollback or unsupported version flags.
- Approve target versions, pool sequence, surge settings, disruption allowance, and change owner.
- Do not bypass PDBs or force unsafe drains to meet a schedule without separate risk approval.
- Define recovery through tested workload/data restoration, traffic failover, or cluster replacement.
- Verify recovery prerequisites and cost before the upgrade; retain known-good application artifacts.
- After each stage, check versions, node readiness, scheduling, add-ons, and application operations.
- Compare availability/error indicators with the pre-upgrade baseline during the observation window.
- Surface denied reads, incomplete API scans, unsupported add-ons, and capacity uncertainty.

## Output contract

Produce a version-path plan with source evidence/time, compatibility matrix, disruption findings,
surge/IP/quota arithmetic, staged gates, approvers, and tested recovery strategy.
Separate blockers from mitigations and include exact post-stage verification criteria.
State explicitly that downgrading the cluster is not the recovery plan.

## Worked example — hypothetical fixture

- Input: a cluster's live upgrade response permits one intermediate step before the desired target.
- A webhook vendor has not certified the target; a single-replica service has a blocking PDB.
- Surge requires twelve additional vCPUs but only eight are available in the family quota.
- Output: hold the upgrade pending compatibility proof, owner-approved availability repair, and quota.
- Rehearse both supported steps; plan recovery to a tested separate environment, not downgrade.
- Success requires healthy workloads and application checks, not only the new version string.
