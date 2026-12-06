---
learningObjectives:
  - "Resolve effective token permissions across jobs and reusable calls."
  - "Trace secret metadata and action trust boundaries without reading values."
  - "Propose permission reductions with functional verification."
prerequisites:
  - "GitHub workflow/settings reader and secret-name metadata visibility or fixtures."
  - "GitHub CLI 2.x or supported tools and an approved non-production test repository."
demoScriptMinutes: 22
exercises:
  - title: "Minimize a build and release pair"
    durationMinutes: 25
    summary: "Map observed operations to job-specific scopes and preserve release gating."
  - title: "Trace an inherited secret boundary"
    durationMinutes: 15
    summary: "Inspect called workflows and propose scoped forwarding without exposing values."
discussionQuestions:
  - "Why does missing YAML permissions not necessarily imply read-only execution?"
  - "Which tests must cover a permission reduction before merging?"
commonPitfalls:
  - "Testing privileged workflows with untrusted fork code."
  - "Replacing a tag with an unverified commit SHA."
slideTalkingPoints:
  - "Permission minimization is an operation-to-scope mapping."
  - "Pinning and secret scope must include transitive execution paths."
---

## Demo sequence

1. Freeze workflow and reusable dependency revisions.
2. Resolve defaults, event restrictions, and job-specific permission maps.
3. Trace a package publish operation and a build-only operation.
4. Inspect secret names and verify an action commit pin without fetching credentials.
5. Draft a small diff and a trusted/untrusted-context regression plan.

## Exercise facilitation

Provide fixtures with write-all defaults and a called workflow using inherited secrets.
Require per-scope evidence and explicit unknowns for an inaccessible dependency.
The pinning exercise must use an owner-verified upstream commit mapping.
Assess preserved required checks as well as reduced exposure.

## Safe delivery

Prefer static fixtures with secret names only and sanitized logs.
A live sandbox requires source/settings readers; running changed workflows needs approval.
Do not run fork code in privileged events or reveal environment secret values.
Use instructor-provided results to demonstrate negative write tests when safe execution is absent.
