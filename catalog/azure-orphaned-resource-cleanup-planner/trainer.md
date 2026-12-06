---
learningObjectives:
  - "Qualify retirement candidates with dependency and owner evidence rather than missing usage."
  - "Create exact-ID approval and verification plans that preserve shared, DR, and retention resources."
prerequisites:
  - "A fabricated candidate ledger with attachment, DNS, DR, lock, and retention evidence."
  - "Optional read-only Azure sandbox; deletion exercises use disposable preapproved resources only."
demoScriptMinutes: 25
exercises:
  - title: "Reject unsafe cleanup candidates"
    durationMinutes: 30
    summary: "Hold a DR disk, partner-linked IP, and retention snapshot while identifying one owner-cleared retirement candidate."
  - title: "Plan the final dependency recheck"
    durationMinutes: 15
    summary: "Introduce a late attachment and stop an approved deletion before execution."
discussionQuestions:
  - "What evidence distinguishes an orphan from a quiet standby resource?"
  - "Why does a resource lock require its own approval path?"
commonPitfalls:
  - "Treating missing metrics or unattached disks as safe deletion evidence."
  - "Deleting by resource-group membership or bypassing locks."
slideTalkingPoints:
  - "Retirement is an engineering change, not a utilization threshold."
  - "Exact IDs and final dependency checks prevent scope drift."
---

## Demo sequence

1. Read candidate reasons and owners for five minutes.
2. Build dependency edges and exclusions for five minutes.
3. Explain recovery limits and irreversible steps for five minutes.
4. Draft exact-ID approval and inject a late attachment for five minutes.
5. Walk through retained-consumer health and recreation checks.

## Fixture or sandbox

Use fixtures for destructive scenarios and retain all outputs as simulated evidence.
An optional sandbox deletion needs an exact disposable ID and separate approval.
Do not remove a real lock or delete a whole resource group for convenience.
Assessment: reject all held candidates and stop when a final recheck changes eligibility.
