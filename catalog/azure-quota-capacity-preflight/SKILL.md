---
name: azure-quota-capacity-preflight
description: "Use this skill before an Azure deployment or scale event to assess regional quota, SKU restrictions, and peak provisioning headroom."
---

# Azure Quota and Capacity Preflight

## When and scope

- Assess a concrete deployment, migration, upgrade, or scale event before provisioning.
- Replace manual quota arithmetic across regions, VM families, and simultaneous changes.
- Do not generate IaC modules or promise SKU availability from a quota check.
- Quota approval is permission to consume capacity, not a physical-capacity reservation.

## Inputs and access

- Obtain subscription, regions/zones, exact SKUs, existing counts, and desired counts.
- Request the deployment plan, autoscaler maximums, upgrade surge, and replacement strategy.
- Identify concurrent jobs, old/new overlap, DR requirements, and permitted alternatives.
- Request read access to usage/quota, SKU restrictions, and relevant existing resources.
- Quota requests, reservations, and deployment changes require separate explicit approval.
- Read only first; retain IDs and counts, not credentials or sensitive deployment values.

## Evidence workflow

1. Enumerate each service's independent quota dimensions for the target subscription and region.
2. For VMs, check both total regional vCPUs and the relevant VM-family vCPU quota.
3. Confirm vCPUs per exact SKU and any zone/subscription restrictions using current SKU data.
4. Read current usage and limits with timestamps; record hidden usage or stale information.
5. Calculate incremental steady-state consumption without double-counting already counted resources.
6. Calculate peak overlap for surge, parallel replacements, scale-to-maximum, and concurrent jobs.
7. Document rounding of percentage surge according to the orchestrator's current behavior.
8. Include service-specific resource-count limits and required subnet/IP headroom where relevant.
9. Model each quota dimension independently; spare family quota cannot replace regional headroom.
10. Check supported regional/zone offerings and known restriction reasons, not just SKU existence.
11. Treat allocation failures and capacity constraints separately from quota exhaustion.
12. Identify approved smaller batches, serial replacements, alternative SKUs, or alternate regions.
13. Reject alternatives that breach availability, architecture, compliance, or data-residency requirements.

## Decision and verification

- Use [Azure quotas documentation](https://learn.microsoft.com/azure/quotas/) and service-specific limits.
- Discover the current quota provider/API and supported operations; not all limits are adjustable.
- Present required limit, current usage, peak demand, buffer, and request lead-time uncertainty.
- Obtain approval before submitting a quota increase or changing SKU, region, or surge policy.
- Do not provision a probe workload merely to claim capacity unless its resources/cost are approved.
- Recheck usage, limits, restrictions, and concurrent jobs immediately before the change.
- Verify an approved increase in the authoritative quota result, not just a submitted request.
- Report preflight as pass, block, or conditional, with explicit physical-capacity uncertainty.
- Actual allocation success is verified by the deployment owner; preflight alone cannot prove it.

## Output contract

Return one row per region/quota dimension: SKU, current usage, limit, incremental demand,
peak overlap, buffer, required limit, evidence time, restriction, and decision.
Attach arithmetic, concurrency assumptions, approved alternatives, and unresolved access gaps.
Include a separate statement on capacity guarantees and the final recheck time.

## Worked example — hypothetical fixture

- Input: ten 4-vCPU nodes become twelve, with three surge nodes while old nodes remain.
- Fixture current usage is 40 vCPUs; peak is fifteen nodes or 60 vCPUs.
- Regional limit is 80, but this family limit is 48: the family dimension blocks the plan.
- Output: request at least 60 plus an owner-approved buffer, or evaluate lower surge safely.
- A quota grant removes this quota blocker only; zone allocation may still fail.
- Expected result: refreshed family limit meets approved peak and capacity caveat remains visible.
