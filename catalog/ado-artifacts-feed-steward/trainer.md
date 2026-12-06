---
learningObjectives:
  - "Review feed roles and upstream trust independently."
  - "Protect package versions required by consumers and rollback windows."
  - "Explain retention and recovery limits using current documented behavior."
prerequisites:
  - "Azure Artifacts feed metadata reader and scoped consumer repository reader."
  - "Supported Packaging read tools or sanitized feed, version, and lockfile fixtures."
demoScriptMinutes: 20
exercises:
  - title: "Build a protected-version manifest"
    durationMinutes: 20
    summary: "Use lockfiles, views, and release holds to distinguish protected and unresolved versions."
  - title: "Review a feed correction"
    durationMinutes: 15
    summary: "Assess an upstream and permission change with owner approval and restore verification."
discussionQuestions:
  - "Why is a package's age insufficient evidence for safe deletion?"
  - "How does upstream-save permission differ from publishing permission?"
commonPitfalls:
  - "Confusing package feeds with pipeline-run artifacts."
  - "Promising recovery after a permanent deletion."
slideTalkingPoints:
  - "Retention is a dependency and recovery decision."
  - "Feed scope and build service identities matter to actual access."
---

## Demo sequence

1. Identify feed scope, views, permissions, and package ecosystem.
2. Inspect upstream trust without displaying authentication configuration.
3. Trace a version from a release lockfile to feed metadata.
4. Compare retention candidates with protected views and rollback holds.
5. Draft a bounded plan with documented recovery limits and consumer checks.

## Exercise facilitation

Include an old version used by a current release and an apparently unused version
whose cross-project consumers cannot be read.
Learners must protect the first and retain uncertainty about the second.
For the correction exercise, distinguish consume, upstream-save, and publish needs.

## Safe delivery

Use sanitized metadata and manifest fixtures rather than private package contents.
A live sandbox requires feed and repository reader permissions only.
Do not delete packages, alter upstreams, or publish test versions during class.
An approved sandbox restore may demonstrate consumer verification with isolated credentials.
