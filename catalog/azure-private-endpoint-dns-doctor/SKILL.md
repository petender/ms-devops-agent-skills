---
name: azure-private-endpoint-dns-doctor
description: "Use this skill when an Azure private endpoint client cannot resolve or reach its service through the intended private network."
---

# Azure Private Endpoint DNS Doctor

## When and scope

- Diagnose an existing private endpoint path, not a new network architecture.
- Replace disconnected checks of DNS records, endpoint state, and connectivity.
- An answer from the agent workstation cannot prove resolution for a different client network.
- Never enable public access or bypass a firewall as a troubleshooting fallback.

## Inputs and access

- Obtain service FQDN, subresource, endpoint ID, expected private IP, and failing timestamp.
- Identify the exact client host/pod, VNet/subnet, DNS servers, and on-premises forwarding path.
- Request read access to endpoint connections, NICs, private DNS zones, links, and networking.
- Ask a permitted operator to run DNS and connection tests from the actual client network.
- Identify authorized DNS/network owners and the approved maintenance window.
- Read only first; do not collect application credentials or sensitive payloads.

## Evidence workflow

1. Record the client's full DNS chain and answer, including resolver and observation time.
2. Compare application FQDN, public CNAME chain, expected private zone, and final private A record.
3. Verify the endpoint targets the right resource and service subresource, not just a similar name.
4. Check provider connection approval and provisioning state; distinguish pending from rejected.
5. Compare the endpoint NIC IP with the private-zone record and any manually maintained records.
6. Inspect DNS zone groups and VNet links; a zone link is not automatically inherited by peering.
7. Trace custom DNS forwarding, Azure DNS Private Resolver rules, and on-premises conditional zones.
8. Check whether the actual client resolver can reach the forwarder and the correct linked network.
9. Consider stale caches and split-horizon answers; capture evidence before changing TTL or cache.
10. If DNS is correct, inspect routes, peering, VPN/ExpressRoute, NSGs, and applicable endpoint policies.
11. Test only the required service port from the client with an approved non-destructive probe.
12. Separate DNS failure, TCP failure, TLS name mismatch, and service authorization failure.
13. Do not prescribe every private zone from memory; confirm service-specific zone/subresource guidance.

## Approval and verification

- Start with [Private Endpoint DNS guidance](https://learn.microsoft.com/azure/private-link/private-endpoint-dns).
- Discover service-specific DNS and networking support before proposing a change.
- Propose the smallest approved record/link/forwarder/route correction with exact target IDs.
- Obtain approval for connection approval, DNS edits, link changes, or routing mutations separately.
- Preserve previous configuration and a scoped recovery step; avoid broad resolver changes.
- Requery from the same client network after propagation and record resolver, chain, and IP.
- Retest the intended private service operation without exposing authentication material.
- Report denied network reads, inaccessible clients, or unsupported tests as uncertainty.
- Do not claim success from a portal green state or a query made on another network.

## Output contract

Return a path table: client network, resolver, FQDN chain, answer, endpoint/IP,
approval state, zone links, forwarding route, transport test, and evidence timestamp.
Provide cause/hypothesis, smallest correction, approver, recovery, and same-client verification.
Explicitly state public access remained unchanged.

## Worked example — hypothetical fixture

- Input: an on-premises client resolves a storage FQDN publicly; a VM in the VNet resolves privately.
- Endpoint connection is approved and its private A record matches the NIC.
- Fixture evidence: the on-premises resolver has no conditional path for the private zone.
- Output: propose the network owner's scoped forwarding correction, not a new endpoint.
- After approval, the same on-premises client resolves the private IP and reaches the intended port.
- A remaining authorization error is recorded separately; DNS success does not prove data access.
