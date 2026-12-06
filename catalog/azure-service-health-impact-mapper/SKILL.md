---
name: azure-service-health-impact-mapper
description: "Use this skill when the user asks which Azure workloads may be affected by a Service Health event and what impact is actually confirmed."
---

# Azure Service Health Impact Mapper

## When and scope

- Correlate a specific Azure event with the user's actual resource inventory and symptoms.
- Replace manual matching of event subscriptions, services, regions, and application owners.
- Service Health is personalized service-event information; Resource Health reports resource health.
- An advisory, maintenance notice, or regional service issue is not proof of a workload outage.

## Inputs and access

- Obtain event/tracking ID, affected tenant/subscriptions, incident window, and inventory scope.
- Request authorized Service Health event reads plus resource inventory and telemetry reads.
- Request Resource Health reads for relevant resources where the service supports them.
- Obtain workload dependencies, owners, criticality, and observed customer symptoms.
- Record inaccessible subscriptions and incomplete dependency inventories explicitly.
- Read only first; redact sensitive support content, credentials, and customer identifiers.

## Evidence workflow

1. Read the current event details, event type, status, publication time, and latest update.
2. Capture the actual subscription applicability, affected services, regions, and available resource links.
3. Distinguish public Azure status information from the personalized Service Health event.
4. Build a timestamped inventory of resources matching the event's subscriptions/services/regions.
5. Include global or cross-region dependencies only when their relationship is evidenced.
6. Map matched resources to applications, upstream/downstream dependencies, and owners.
7. Inspect Resource Health state/history for supported matched resources and the relevant time.
8. Do not interpret missing Resource Health coverage or a healthy state as complete application proof.
9. Compare service telemetry, synthetic checks, incident reports, and change history.
10. Label each workload as potentially exposed, confirmed symptomatic, unaffected by observed tests, or unknown.
11. Confirmed symptoms require workload evidence; provider attribution may remain a hypothesis.
12. Record alternative causes such as a simultaneous deployment or customer network issue.
13. Refresh event details and workload evidence together; later provider updates can narrow impact.
14. Prioritize owner contact and approved mitigations by confirmed impact and business criticality.

## Communication and verification

- Use [Azure Service Health documentation](https://learn.microsoft.com/azure/service-health/).
- Discover current event/resource-health APIs and access restrictions; do not invent event endpoints.
- Produce read-only mapping first; alert routing, support cases, or failover need separate approval.
- Do not trigger a failover solely from an advisory without testing scope and dependencies.
- Preserve event links and timestamps without copying confidential provider/support details unnecessarily.
- Verify updates against the same workload checks, not only the provider's resolved status.
- Close confirmed workload impact only when owners validate recovery.
- Surface denied event access, unsupported resource-health types, and stale inventories as unknown.
- Never claim all resources in a region are down or all subscriptions are affected without evidence.

## Output contract

Return event ID/type/status/update time and an impact matrix: subscription, region, service,
resource/workload, dependency link, Resource Health evidence, workload symptoms, owner, and confidence.
Separate provider statements, confirmed observations, and attribution hypotheses.
Include evidence URLs, refresh time, unknown scopes, and proposed approved actions.

## Worked example — hypothetical fixture

- Input: a Service Health issue names one subscription and a database service in one region.
- Two databases match; only the orders application shows connection failures in the event window.
- A third database in another subscription is not named and has healthy application checks.
- Output: orders has confirmed symptoms with possible provider attribution; the second is exposed only.
- Do not label the third impacted merely because it uses the same service.
- After the event resolves, retain orders as impacted until its connection tests and owner confirm recovery.
