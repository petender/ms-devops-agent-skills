---
learningObjectives:
  - "Define exact isolation, ownership, TTL, and budget evidence for PR environments."
  - "Prevent stale teardown during reopen and concurrent pipeline events."
prerequisites:
  - "A fabricated PR event stream, resource ledger, environment generations, and pipeline-lock record."
  - "Optional isolated sandbox with approved lifecycle pipelines and no production data or shared deletion scope."
demoScriptMinutes: 25
exercises:
  - title: "Cancel a stale teardown"
    durationMinutes: 30
    summary: "Recheck a reopened PR under lifecycle coordination and prevent deletion from racing the new environment generation."
  - title: "Reconcile partial teardown"
    durationMinutes: 15
    summary: "Account for remaining exact IDs and retained shared dependencies without broad deletes or state removal."
discussionQuestions:
  - "Why does a PR label not establish deletion ownership?"
  - "What does pipeline cancellation fail to guarantee once deletion has begun?"
commonPitfalls:
  - "Deleting by prefix or assuming a closed PR means the Azure environment is gone."
  - "Treating a budget alert as a hard cap or state locking as complete lifecycle coordination."
slideTalkingPoints:
  - "Generation and exact resource ownership bind lifecycle actions."
  - "Recheck under coordination before destructive work."
---

## Demo sequence

1. Build the PR-to-generation ownership ledger for five minutes.
2. Review isolation, TTL, and budget for five minutes.
3. Queue a closed-PR teardown and acquire the lock for five minutes.
4. Inject a reopen event and cancel the stale transition for five minutes.
5. Reconcile partial state and explain exact-ID verification.

## Fixture or sandbox

Use an event fixture so learners can replay timing without real destructive races.
A sandbox must use approved pipelines and a dedicated disposable resource scope.
Keep shared DNS and identities outside teardown ownership.
Assessment: require the locked state recheck and a safe response to deletion already in progress.
