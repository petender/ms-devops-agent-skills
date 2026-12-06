---
learningObjectives:
  - "Inventory artifact and cache bytes with complete pagination."
  - "Protect release/audit dependencies before cleanup."
  - "Separate storage snapshots from actual plan usage and monetary cost."
prerequisites:
  - "GitHub Actions metadata reader and optional authorized billing usage reader."
  - "GitHub CLI 2.x or supported tools, retention expectations, and hold fixtures."
demoScriptMinutes: 20
exercises:
  - title: "Build a safe cleanup manifest"
    durationMinutes: 20
    summary: "Classify exact artifact/cache IDs using age, consumers, and audit holds."
  - title: "Report usage without invented savings"
    durationMinutes: 15
    summary: "Reconcile byte snapshots with a metered usage export or explicitly missing billing data."
discussionQuestions:
  - "Why might deleting caches increase build cost or duration?"
  - "Why is a lower byte snapshot not proof of immediate billed savings?"
commonPitfalls:
  - "Using public example rates as the account's actual pricing."
  - "Deleting old release evidence without checking retention holds."
slideTalkingPoints:
  - "Artifacts and caches have different lifecycles and operational value."
  - "A cleanup proposal is an exact-ID decision with dependency evidence."
---

## Demo sequence

1. Inventory artifact and cache metadata with bytes and timestamps.
2. Aggregate by type while keeping billing units separate.
3. Match artifacts to release/audit holds and caches to access history.
4. Read a billing fixture or explicitly mark monetary impact unavailable.
5. Produce a protected list, cleanup manifest, and post-action verification plan.

## Exercise facilitation

Provide an expired artifact, a held release record, and a recently accessed cache.
Require explicit protection of held IDs and no recovery promise for deletion.
The usage exercise includes a different billing period from the inventory snapshot.
Assess clear units, period alignment, and honest cost uncertainty.

## Safe delivery

Use metadata fixtures without downloading payloads.
A live sandbox needs Actions reader permissions; billing access is separately authorized.
No deletion or retention edits occur during the demonstration.
Pre-recorded post-cleanup inventories can demonstrate verification without destructive actions.
