---
learningObjectives:
  - "Trace immutable deployed identity to its producing build, source, tests, and approvals."
  - "Report missing or contradictory provenance without substituting names or timestamps for proof."
prerequisites:
  - "A fabricated runtime digest, registry publication, build, commit, test, and approval fixture."
  - "Optional read-only Azure and Azure DevOps or GitHub Actions access with retained run evidence."
demoScriptMinutes: 20
exercises:
  - title: "Expose a mismatched release approval"
    durationMinutes: 25
    summary: "Trace the running digest to build 217 and explain why build 218's approval does not complete the chain."
  - title: "Qualify attestation evidence"
    durationMinutes: 15
    summary: "Check subject and issuer evidence under a stated trust policy and label unavailable attestation support explicitly."
discussionQuestions:
  - "Why does a mutable deployment tag not prove the producing commit?"
  - "How do reruns and multi-platform indexes complicate identity comparison?"
commonPitfalls:
  - "Attaching a similarly named green build or approval to a different artifact."
  - "Treating missing attestations as proof of compromise or complete provenance as proof of safety."
slideTalkingPoints:
  - "Every identity-chain edge needs its own evidence."
  - "Provenance assurance is bounded by access and trust policy."
---

## Demo sequence

1. Read the deployed identity for five minutes.
2. Trace registry publication and producing run for five minutes.
3. Compare source/tests and expose the approval mismatch for five minutes.
4. Present the edge-status ledger and incomplete verdict for five minutes.

## Fixture or sandbox

Fixture digest labels are intentionally hypothetical and not usable registry identifiers.
A live sandbox should use immutable references and retained test/approval evidence.
Do not rebuild or retrospectively sign an artifact merely to repair the classroom chain.
Assessment: the unmatched approval must remain an explicit missing-proof edge.
