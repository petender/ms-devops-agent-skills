---
name: azure-monitor-alert-noise-reducer
description: "Use this skill when the user asks to reduce Azure Monitor alert noise while preserving incident detection and measurable response quality."
---

# Azure Monitor Alert Noise Reducer

## When and scope

- Tune existing alert behavior for a defined service; do not add application instrumentation.
- Replace manual sorting of repeated firings, resolutions, notifications, and incident records.
- Fewer notifications are not automatically better detection.
- Never suppress confirmed incidents or disable monitoring to meet a noise target.

## Inputs and access

- Obtain service scope, rule IDs, comparison window, incident records, and on-call owner.
- Request rule configuration, alert history, action-group, and relevant telemetry read access.
- Obtain detection objectives, response expectations, maintenance windows, and required critical alerts.
- Identify alert type, stateful/stateless behavior, evaluation frequency, and resolution semantics.
- Rule edits, action-group changes, and processing rules require separate explicit approval.
- Read only first; redact webhook secrets, contact details, payload PII, and access tokens.

## Evidence workflow

1. Snapshot rule configuration, dimensions, aggregation, threshold, lookback, frequency, and actions.
2. Count fired/resolved events and notifications separately; repeated notifications may share an alert.
3. Correlate alert windows with confirmed incidents, deployments, maintenance, and telemetry gaps.
4. Classify actionable detections, duplicates, flapping, expected transients, and unresolved cases.
5. Require incident-owner confirmation before calling a firing false positive.
6. Inspect resolution behavior and time to resolve; unresolved state can distort notification counts.
7. Check query errors, missing data, dimension cardinality, and duplicated rules or action routes.
8. Determine whether thresholds, window duration, aggregation, or routing explain the noise.
9. Evaluate supported multi-condition or dynamic-threshold behavior for the actual rule type.
10. Do not assume every metric/log alert supports the same settings or historical evaluation.
11. Replay candidate logic on retained telemetry where valid, documenting gaps and sampling limitations.
12. Test against known incident windows and representative normal periods, not only quiet days.
13. Compare detection delay, missed known incidents, actionable rate, and notification volume.
14. Propose one bounded change with an owner-approved detection guardrail and observation period.

## Approval and verification

- Consult [Azure Monitor alerts documentation](https://learn.microsoft.com/azure/azure-monitor/alerts/alerts-overview).
- Discover supported rule APIs and feature limits; do not invent historical replay capabilities.
- Approval names rule IDs, old/new settings, critical coverage, observation period, and recovery.
- Maintenance suppression must be narrow, time-bounded, approved, and visible to incident owners.
- Do not route alerts to an unmonitored destination to claim a volume improvement.
- Apply through the authoritative configuration pipeline where available and preserve the baseline.
- Verify rule health and routing with approved tests, then compare matched before/after windows.
- Stop or revert the approved setting if detection guardrails fail or a known incident is missed.
- Report incomplete incident labels, missing history, and incomparable windows as uncertainty.

## Output contract

Return a rule scorecard: firings, resolutions, notifications, incident matches,
actionable rate, detection delay, unknown cases, and configuration/evidence timestamps.
Add a tuning proposal with guardrails, approval, baseline, and measured before/after results.
Clearly label simulations and forecasts versus observed production outcomes.

## Worked example — hypothetical fixture

- Input: 120 notifications in seven days correspond to 20 fired alerts and two confirmed incidents.
- Duplicate action routes account for 80 notifications; six alert states lack resolution evidence.
- Output: propose deduplicating the route while retaining the critical rule and incident detection.
- The fixture simulation predicts fewer notifications but does not prove production improvement.
- After approval, compare equivalent windows and confirm both incident patterns still reach on-call.
- If a known incident fails detection, record failure and restore the approved baseline.
