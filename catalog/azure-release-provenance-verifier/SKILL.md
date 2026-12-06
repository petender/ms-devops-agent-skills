---
name: azure-release-provenance-verifier
description: "Use this skill when the user asks to verify which source, build, tests, and approvals produced the artifact currently deployed to Azure."
---

# Azure Release Provenance Verifier

## When and scope

- Verify one deployed release's identity chain; do not assemble a generic audit evidence pack.
- Replace manual tracing from running artifact to registry/build/source and approval records.
- Matching names, tags, branch names, and timestamps are weak evidence, not identity proof.
- This verifies available provenance; it does not imply the artifact is vulnerability-free.

## Inputs and access

- Obtain Azure deployment target, environment, workload, observation time, and release/run IDs.
- Request runtime/deployment, registry/artifact, repository, pipeline, tests, and approval reads.
- Identify expected repository, workflow/pipeline, environment policy, and trust requirements.
- Ask whether signed attestations exist and which issuer/identity policy is trusted.
- Access, artifact retention, and attestation features may depend on product plan and configuration.
- Read only first; redact logs and never expose tokens, signing keys, secrets, or customer data.

## Evidence workflow

1. Read the actually deployed digest or immutable package identity from the target platform.
2. For containers, compare declared reference with runtime-resolved image identity where available.
3. Resolve multi-platform index/child relationships instead of treating differing digests as automatically wrong.
4. For noncontainer releases, require documented package hash/version evidence; do not invent a digest.
5. Link the observed digest/hash to the exact registry manifest or build artifact.
6. Trace artifact publication to a producing Azure DevOps build or GitHub Actions run.
7. Compare run repository, immutable commit SHA, workflow/pipeline revision, and source ref.
8. Check whether rebuilds or artifact substitution occurred between build and deployment.
9. Link test results to that commit and artifact-producing run, not a similarly named green run.
10. Verify required approval records apply to this environment and exact deployment/run.
11. Inspect bypasses, reruns, manual deployments, and changes after approval.
12. If attestations exist, verify subject digest, signature, issuer, and identity under approved trust policy.
13. Missing attestations are missing proof, not proof of malicious content.
14. Mark each chain edge verified, contradicted, weakly correlated, or missing with evidence/time.

## Decision and verification

- Use current [GitHub artifact attestation guidance](https://docs.github.com/en/actions/security-for-github-actions/using-artifact-attestations) and [Azure Pipelines documentation](https://learn.microsoft.com/azure/devops/pipelines/).
- Discover supported artifact, approval, and deployment APIs; do not fabricate provenance endpoints.
- Do not rebuild, redeploy, retag, sign retrospectively, or alter approval records during verification.
- Remediation requires separate exact-artifact and environment approval through the owning pipeline.
- Verify the chain again after any approved redeployment; a new run needs its own evidence.
- Treat expired artifacts, inaccessible approval logs, and missing runtime identity as explicit limitations.
- State trust assumptions and coverage gaps rather than giving unconditional provenance assurance.
- Re-read the deployed identity at completion to detect a concurrent rollout.
- Report mismatches as actionable blockers without claiming an unsupported root cause.

## Output contract

Return a chain ledger: deployed identity -> artifact -> build/run -> commit -> tests -> approval.
For each edge include source link, immutable identifiers, observation time, status, and trust basis.
Add a verdict of verified under stated policy, incomplete, or contradicted, plus precise missing proof.
Keep artifact integrity, approval compliance, and security posture as separate conclusions.

## Worked example — hypothetical fixture

- Input: production runs digest `sha256:fixture-a`; release notes name build 218.
- Registry publication links that digest to build 217 and commit `fixture-commit`.
- Tests match build 217, but the available approval record applies only to build 218.
- Output: artifact/build/source edges verified; production approval edge missing or contradicted.
- Do not infer approval from release-note naming or attach build 218's approval to build 217.
- A verified result requires the actual matching deployment approval or an approved corrective release.
