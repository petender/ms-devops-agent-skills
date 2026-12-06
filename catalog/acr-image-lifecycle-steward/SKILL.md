---
name: acr-image-lifecycle-steward
description: "Use this skill when the user asks to plan safe Azure Container Registry image retention or cleanup using digest-level consumer evidence."
---

# ACR Image Lifecycle Steward

## When and scope

- Propose retirement of specific registry manifests; do not harden Dockerfiles.
- Replace tag-age cleanup with digest-level reconciliation of deployments and rollback needs.
- Mutable tags are aliases, not immutable image identities.
- Unknown consumers outside the inspected clusters require retention, not inferred nonuse.

## Inputs and access

- Obtain registry/repository scope, inventory cutoff, retention policy, and application owners.
- Request registry manifest/tag metadata reads and deployment/pipeline history read access.
- Include AKS, other Kubernetes, App Service, Container Apps, jobs, external consumers, and DR.
- Obtain rollback windows, release holds, legal retention, and artifact dependency requirements.
- Deletion and policy changes need separate approval for exact repository/digest targets.
- Read only first; never output registry credentials, pull tokens, or sensitive manifest annotations.

## Evidence workflow

1. Inventory manifest digests, tags, creation/update metadata, media types, and repository attributes.
2. Resolve configured image tags to digests and compare actual running image identities where available.
3. Do not resolve today's mutable tag and assume it identifies a historical deployment.
4. Map digests to live consumers, rollout history, approved rollback artifacts, and release records.
5. Inspect multi-platform indexes and child manifests; preserve all referenced platform dependencies.
6. Account for signatures, attestations, SBOM/referrer artifacts, and service-supported relationships.
7. Identify shared repositories and consumers outside the current cluster inventory.
8. Have owners attest consumer coverage; mark unverified external use as a keep reason.
9. Inspect delete/write locks and repository retention settings; do not silently remove protections.
10. Separate untagged manifests from unused manifests; a digest-pinned workload may use an untagged image.
11. Read current retention and soft-delete support, feature state, tier, and recovery limitations.
12. Verify whether proposed operations preserve required artifacts and whether restoration is actually supported.
13. If restore is unsupported, require an approved tested archive/rebuild path or retain the digest.
14. Produce eligible candidates only after deployed, rollback, shared, dependency, and unknown checks pass.

## Approval and verification

- Use [ACR documentation](https://learn.microsoft.com/azure/container-registry/) for current retention and soft-delete behavior.
- Discover supported manifest/referrer and recovery APIs; do not invent purge or restore flags.
- This skill defaults to a cleanup proposal, not an unattended purge.
- Approval names exact registry, repository, digests, related artifacts, and recovery evidence.
- Recheck consumers and tag mappings immediately before any approved deletion to avoid races.
- Stop on new consumers, changed digests, locks, or incomplete external inventory.
- After an approved batch, verify protected digests remain pullable by authorized consumers.
- Verify deleted candidates and any recovery mechanism using only approved disposable test artifacts.
- Report byte savings as estimates when layers are shared; manifest count is not reclaimed storage.

## Output contract

Return a digest ledger: repository, digest, tags, consumer evidence, rollback expiry,
index/referrer dependencies, lock state, keep/delete-proposal reason, owner, and confidence.
Include unknown-consumer holds, feature limitations, exact approval list, and recovery plan.
Separate proposed deletion from executed outcomes and observed storage change.

## Worked example — hypothetical fixture

- Input: `api:old` and an untagged digest are older than the registry's proposed age threshold.
- A deployment pins the untagged digest; the tagged digest is a required rollback image.
- Another old digest has no cluster references, but an external partner's use is unverified.
- Output: retain all three; request partner confirmation before considering the third for cleanup.
- A fourth fully cleared digest may enter an exact-ID approval proposal with recovery support evidence.
- Success means protected images remain available, not simply that a purge command completed.
