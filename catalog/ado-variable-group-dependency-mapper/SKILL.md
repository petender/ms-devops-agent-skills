---
name: ado-variable-group-dependency-mapper
description: "Use this skill when an existing Azure DevOps variable group needs a consumer and change-impact map across pipelines, templates, and unresolved runtime expressions."
---

# Azure DevOps Variable Group Dependency Mapper

## When and scope

Map dependencies before renaming, restricting, retiring, or changing a variable group.
Replace manual repository searches and library-to-pipeline reconciliation.
Do not edit groups, rotate secrets, or claim a static search proves no consumers exist.
Distinguish group references, variable-name use, and pipeline authorization.

## Inputs and access

- Obtain organization, projects, group IDs, pipeline scope, repositories, and revisions.
- Define whether classic definitions and cross-project templates are in scope.
- Request library metadata, pipeline definition, and repository read permissions.
- Use metadata-only access to group IDs, names, secret flags, and authorization.
- Never fetch secret values or query a linked vault's secret endpoints.
- Discover official variable-group and pipeline-definition read operations.
- If a tool returns mixed values, use a safe projection or owner-supplied sanitized export.

## Evidence-backed workflow

1. Inventory scoped groups by stable ID, name, provider type, and project reference.
   Keep names distinct from IDs; group renaming can affect textual consumers.
2. List pipeline definitions and their YAML paths or classic variable-group references.
   Record the repositories and revisions actually inspected.
3. Read entry-point YAML and trace local and remote template references.
   Resolve template repository aliases and pinned refs; record inaccessible templates.
4. Identify literal group inclusions and attach file, line, and revision evidence.
   Trace parameter substitutions only when the supplied values determine the group.
5. Mark conditional template branches and runtime/dynamic expressions explicitly.
   Do not evaluate secrets or guess which branch an unseen run will choose.
6. Map variable-name consumers where names are safely available.
   Account for scope, overrides, and expression timing; identical names are not proof.
7. Compare definition references with pipeline authorization and run evidence.
   Authorized does not mean used; historical use does not prove current dependency.
8. Build a graph of group -> definition -> template -> job or stage.
   Classify edges as confirmed literal, resolved parameter, historical, or unresolved.
9. Produce a change-impact checklist with owners, evidence gaps, and verification runs.
   Before approved retirement, resolve unknowns and preserve recovery/version information.

## Output contract

Return a dependency table:

| Group ID/name | Pipeline | Source/revision | Edge type | Scope | Confidence |
| --- | --- | --- | --- | --- | --- |
| Metadata only | Definition ID | File/line or run | Literal, resolved, historical, unknown | Stage/job | Evidence basis |

Include inaccessible repositories, dynamic references, authorization-only relationships,
and owner checks required before any removal. Never include variable values.
List the exact scan scope so an empty result cannot be mistaken for organization-wide proof.

## Guardrails

- Read-only first; group edits, deletions, and authorization changes need explicit approval.
- Secret values are never fetched, expanded, printed, or used to resolve a dependency.
- Do not inspect linked vault secrets or treat masked output as safe to publish.
- Report missing API/permission access, unsupported definition types, and licensing limits.
- Never silently omit nested templates, cross-project sources, or runtime unknowns.
- Verify an approved change with representative consumers and rollback readiness.

## Worked example

Hypothetical input: group 17 `shared-prod` appears literally in `deploy.yml`, but
`templates/job.yml` selects another group using an unresolved parameter.
Expected output: one confirmed consumer edge to pipeline 6 at commit `abc123`,
one unresolved edge with its file location, and no recommendation to delete group 17.
Pipeline 9 authorized for the group is listed separately, not as proven consumption.

## Reference

Use the official [Variable Groups REST reference](https://learn.microsoft.com/en-us/rest/api/azure/devops/distributedtask/variablegroups/) and [variable syntax guidance](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/variables).
