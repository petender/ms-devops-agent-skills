---
learningObjectives:
  - "Diagnose resolution using evidence from the failing client network."
  - "Separate endpoint approval, DNS forwarding, transport, and authorization failures."
prerequisites:
  - "A fabricated split-horizon DNS fixture with endpoint and zone-link details."
  - "Optional sandbox read access and an operator on each demonstrated client network."
demoScriptMinutes: 20
exercises:
  - title: "Find the missing forwarding path"
    durationMinutes: 25
    summary: "Compare on-premises and VNet answers and draft a minimal DNS-owner correction with same-client verification."
  - title: "Avoid a false DNS diagnosis"
    durationMinutes: 15
    summary: "Analyze a private answer with a service authorization failure and explain why public access must remain unchanged."
discussionQuestions:
  - "Why does a successful workstation lookup not validate a pod or VPN client?"
  - "Which evidence distinguishes a stale record from a pending endpoint approval?"
commonPitfalls:
  - "Assuming a private DNS VNet link propagates through all peered networks."
  - "Enabling public service access to make a failing test pass."
slideTalkingPoints:
  - "The resolver path belongs to the client, not the troubleshooter."
  - "DNS, transport, and authorization are separate checkpoints."
---

## Demo sequence

1. Introduce two resolver transcripts for the same FQDN over five minutes.
2. Correlate the private record, NIC, subresource, and approval state for five minutes.
3. Trace the missing conditional forwarding hop for five minutes.
4. Compare the proposed correction with a same-client success fixture for five minutes.

## Fixture or sandbox

Use sanitized resolver outputs and private placeholder addresses, clearly labelled hypothetical.
A sandbox should keep public access disabled and use a preapproved endpoint.
DNS changes are optional; role-play approval and use post-change evidence instead.
Assessment: reject conclusions based solely on the VNet VM answer.
