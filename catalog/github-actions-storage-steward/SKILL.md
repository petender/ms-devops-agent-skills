---
name: github-actions-storage-steward
description: "Use this skill when existing GitHub Actions artifact and cache storage needs an evidence-based retention or cleanup plan tied to actual plan usage and audit holds."
---

# GitHub Actions Storage Steward

## When and scope

Review existing Actions artifacts and caches for named repositories and billing owners.
Replace manual storage inventory and age-only cleanup decisions.
Do not confuse Actions storage with release assets, packages, or source repository size.
Distinguish artifact retention from cache eviction and current plan billing treatment.

## Inputs and access

- Obtain repositories, billing owner, usage window, plan, and cleanup goals.
- Request artifact/cache/run metadata and retention-setting read permissions.
- Billing usage, budgets, and plan limits require a separately authorized billing reader.
- Discover official Actions artifact/cache APIs and current billing usage views.
- Require release holds, audit retention, rollback needs, and consumer expectations.
- Record byte units and usage timestamps; storage snapshots differ from billed time-based usage.
- Do not download artifacts or cache payloads merely to measure their metadata size.

## Evidence-backed workflow

1. Inventory artifacts with ID, run, size in bytes, creation/expiry, and expired status.
   Paginate completely and record inaccessible or already expired records.
2. Inventory caches with ID/key metadata, ref, size, creation, and last-access time.
   Redact sensitive key fragments; cache keys can expose internal configuration.
3. Aggregate artifacts and caches separately by repository, workflow/ref, and age.
   Keep current bytes distinct from historical metered usage and shared allowances.
4. Read repository/organization retention constraints and workflow artifact settings.
   Explain that shortening defaults may not retroactively change existing artifact expiry.
5. Map artifacts to release audit packs, deployment inputs, and rollback holds.
   Identify dependencies by stable run/artifact IDs, not filename age alone.
6. Assess cache access recency and regeneration cost without assuming unused means valueless.
   Preserve trust boundaries and expected restore behavior.
7. Read current plan usage, included allowances, and billing terms from authoritative sources.
   Quantify cost only when actual usage/rates are available; otherwise report bytes only.
8. Draft an exact-ID cleanup manifest and future retention proposal with owner approvals.
   Protect audit/release records; describe deletion irreversibility and cache rebuild impact.
9. After approved supported actions, re-read inventories and verify downstream consumers.
   Compare later metered usage when available; inventory reduction is not instant billed savings.

## Output contract

Return a storage decision table:

| Type/ID | Bytes and age | Consumer/hold | Action proposal | Recovery/rebuild impact | Owner |
| --- | --- | --- | --- | --- | --- |
| Artifact or cache | Metadata snapshot | Proven or unknown | Keep, investigate, delete | Documented limit | Approver |

Include totals by type, collection time, actual billing source/period, and feature limits.
If rates are unavailable, explicitly omit monetary savings rather than inventing prices.
Provide exact deletion candidates, protected IDs, approval boundary, and verification plan.

## Guardrails

- Read-only first; deletions and retention changes require explicit approval.
- Never delete release evidence, held artifacts, or deployment inputs based on age alone.
- Do not assume deleted artifacts are restorable or shared billing equals repository size.
- Never disclose secrets, cache contents, or private artifact payloads.
- Report missing APIs, billing access, plan details, licenses, and incomplete pagination.
- Do not silently replace missing cost data with public example rates; verify actual results.

## Worked example

Hypothetical inventory: artifacts total 12 GiB and caches 8 GiB; 3 GiB of artifacts
are held for release audit and billing usage is unavailable to the current reader.
Expected output: protect held IDs, propose a reviewed candidate list, report bytes only,
and request billing-owner evidence before estimating savings. Cache removal may cause
slower subsequent builds even if current storage falls.

## Reference

Use [GitHub Actions artifact REST reference](https://docs.github.com/en/rest/actions/artifacts), [cache REST reference](https://docs.github.com/en/rest/actions/cache), and current [GitHub billing documentation](https://docs.github.com/en/billing).
