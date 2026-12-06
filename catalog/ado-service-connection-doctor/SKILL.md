---
name: ado-service-connection-doctor
description: "Use this skill when an existing Azure DevOps service connection fails and identity, target RBAC, or pipeline authorization needs diagnosis."
---

# Azure DevOps Service Connection Doctor

## When and scope

Diagnose an already configured connection and the operation it failed to perform.
Replace manual tracing through endpoint settings, task errors, and target permissions.
This is not new OIDC federation setup or credential creation.
Cover Azure connections deeply; use the relevant product's official checks for other types.

## Inputs and access

- Capture organization, project, connection ID, failed run/task, and target resource scope.
- Record connection type, authentication scheme, and expected operation.
- Request endpoint metadata and pipeline authorization read access.
- Request Azure resource and role-assignment read access separately when applicable.
- Identity-directory visibility may require a different reader and consent.
- Discover endpoint and authorization APIs; inspect a metadata-only projection.
- Do not request authentication payloads, client secrets, tokens, or certificates.

## Evidence-backed workflow

1. Resolve the connection ID from the task input and recorded pipeline revision.
   Similar names across projects do not identify the same endpoint.
2. Capture the redacted failure code, timestamp, target, and operation.
   Separate endpoint-not-found, pipeline-not-authorized, authentication, and authorization.
3. Inspect endpoint readiness, project sharing, and pipeline-specific access metadata.
   Confirm the consuming pipeline has permission without proposing open access to all.
4. Identify the principal, tenant, subscription, and authentication scheme from safe metadata.
   An Azure DevOps user owning the connection is not necessarily its runtime principal.
5. For credential-based auth, have an authorized identity owner check expiry metadata.
   For federation, compare issuer/subject/audience metadata without issuing a token.
6. Inspect target role assignments at resource, parent, and inherited scopes.
   Compare actual operation with role permissions; include deny assignments where visible.
7. Check environmental causes such as tenant mismatch, resource movement, or network rules.
   A generic 403 does not uniquely prove missing RBAC.
8. Recommend the narrowest correction with the responsible owner and evidence.
   Credential rotation, federation changes, RBAC grants, and endpoint edits are mutations.
9. After explicit approval and owner execution, verify the original operation.
   A connection validation button may invoke a probe; obtain approval before using it.

## Output contract

Return a diagnostic matrix:

| Layer | Evidence | Result | Owner | Next check |
| --- | --- | --- | --- | --- |
| Pipeline authorization | Pipeline/endpoint IDs | Pass, fail, unknown | Project admin | Scoped access |
| Identity | Principal and safe expiry metadata | Pass, fail, unknown | Identity owner | Scheme-specific check |
| Target access | Operation and role scope | Pass, fail, unknown | Resource owner | Least-privilege correction |

Include approval-required actions, verification target, and unavailable evidence.
Do not attach raw endpoint responses or identity credentials.

## Guardrails

- Read-only first; do not grant broad Contributor/Owner access as a diagnostic shortcut.
- Require explicit approval for connection edits, role grants, rotation, and validation probes.
- Never disclose secrets or fetch them to test whether a credential is valid.
- Report unavailable directory/API access and licensing or permission constraints.
- Do not silently switch identities, subscriptions, endpoints, or authentication schemes.
- Verify the failing task operation, not merely the existence of a role assignment.

## Worked example

Hypothetical evidence: pipeline 31 is authorized to endpoint 8; authentication succeeds,
but storage upload returns 403 and the principal has management-plane Reader only.
Expected output: supported data-plane permission gap at the storage scope, routed to
the resource owner for least-privilege review; no automatic role grant or new OIDC setup.

## Reference

Use the official [Service Endpoint REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/serviceendpoint/) and [Azure RBAC troubleshooting](https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting).
