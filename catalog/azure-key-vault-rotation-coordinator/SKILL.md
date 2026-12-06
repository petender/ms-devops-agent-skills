---
name: azure-key-vault-rotation-coordinator
description: "Use this skill when the user needs a staged Azure Key Vault credential rotation plan with consumer reload, service-specific overlap, and recovery checks."
---

# Azure Key Vault Rotation Coordinator

## When and scope

- Coordinate rotation for named credentials and consumers; do not inventory secret values.
- Replace manual tracking of credential issuers, vault versions, caches, and pipeline references.
- Key Vault version creation alone does not rotate the issuing service's credential.
- Keys, secrets, and certificates have different lifecycle and consumer behaviors.

## Inputs and access

- Obtain vault/object IDs, credential type, issuer, expiration metadata, and maintenance window.
- Identify every application, pipeline, job, integration, and emergency consumer with owners.
- Ask whether references are version-pinned or versionless and how each consumer refreshes.
- Request metadata/configuration read access only; no bulk secret reads for discovery.
- Read only first; defer every issuer, vault, and consumer mutation until its stage is approved.
- Distinguish issuer rotation permission, vault writes, consumer deployment, and version disablement.
- Require approved secure delivery paths; never print values, private keys, connection strings, or tokens.

## Evidence workflow

1. Map each consumer reference to its actual vault object and issuer credential slot.
2. Record polling/caching intervals, restart/reload support, and owner-approved health tests.
3. Confirm issuer-specific rotation support in current documentation, including dual-credential limits.
4. Do not assume overlapping old/new credentials, even when the vault retains both versions.
5. For certificates, include issuer renewal, chain/trust, binding, and private-key handling requirements.
6. For cryptographic keys, inspect key-version references and compatibility for existing encrypted data.
7. Identify unsupported consumers, unknown references, and dependencies outside the scanned repositories.
8. Decide whether staged overlap is supported or an approved outage/alternate mechanism is required.
9. Define secure generation and transfer through approved automation, not chat or command output.
10. Sequence issuer creation/rotation, vault update, consumer reload, and functional verification.
11. Define stage gates with exact owners and wait times covering consumer caches and scheduled jobs.
12. Establish recovery before rotation: old credential validity, retained versions, and consumer reversion.
13. If the issuer invalidates the old credential immediately, do not promise rollback to that value.

## Approval and verification

- Consult [Key Vault secrets guidance](https://learn.microsoft.com/azure/key-vault/secrets/) and the issuer's rotation documentation.
- Discover supported SDK/API operations and platform secret-reference refresh behavior.
- Obtain approval for exact issuer slots, vault objects, deployments, downtime, and retirement.
- Execute only through secure approved automation; suppress secret-bearing responses and logs.
- Verify each consumer performs its actual authenticated operation, not merely a healthy process check.
- Keep failed/unknown consumers on the exception list; stop retirement when the acceptance gate fails.
- Retire old credentials only when supported and separately approved after the observation window.
- Preserve older key versions needed for decryption; do not apply secret retirement rules blindly.
- Record permission errors and unsupported overlap as blockers without exposing response secrets.

## Output contract

Return a consumer matrix: object ID/version metadata, issuer slot, consumer, owner,
reference mode, reload mechanism, verification result, and remaining uncertainty.
Add a staged change plan with approvals, secure automation references, recovery, and retirement gate.
Outputs contain identifiers and status only, never credential material.

## Worked example — hypothetical fixture

- Input: two applications use a vault secret backed by a service documented to support two keys.
- App A refreshes versionless references; App B pins a version and requires a deployment.
- Output: rotate the inactive issuer slot, securely publish its new vault version, then update both.
- App B's authenticated test fails; retain the still-valid prior slot and halt retirement.
- After correction, verify both apps and the scheduled job during an agreed observation window.
- If dual-key support were absent, replace this sequence with an approved outage/recovery plan.
