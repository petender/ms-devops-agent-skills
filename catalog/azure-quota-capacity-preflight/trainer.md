---
learningObjectives:
  - "Calculate steady-state and peak quota demand across independent dimensions."
  - "Explain why quota headroom does not guarantee regional or zonal capacity."
prerequisites:
  - "A deployment-count fixture with regional and family quota values."
  - "Optional sandbox subscription read access to current quota and SKU information."
demoScriptMinutes: 15
exercises:
  - title: "Budget surge and replacement overlap"
    durationMinutes: 20
    summary: "Calculate peak vCPUs and identify a family-quota blocker despite available regional quota."
  - title: "Compare approved alternatives"
    durationMinutes: 15
    summary: "Evaluate serial replacement and alternate SKU proposals without violating availability constraints."
discussionQuestions:
  - "What concurrent pipeline could invalidate a passing preflight?"
  - "How would you communicate a quota grant followed by an allocation failure?"
commonPitfalls:
  - "Checking only total regional vCPU quota."
  - "Ignoring old resources retained during replacement."
slideTalkingPoints:
  - "Peak demand is the provisioning requirement."
  - "Quota and physical capacity are different constraints."
---

## Demo sequence

1. Read the node-count and SKU fixture for five minutes.
2. Compute steady-state, surge, and the blocking quota dimension for five minutes.
3. Show an approved quota-response fixture and repeat the immediate preflight check.

## Fixture or sandbox

Use the ten-to-twelve node example without provisioning nodes.
In a sandbox, inspect usage and SKU restrictions only; quota requests remain optional.
Introduce an extra concurrent job to demonstrate freshness and buffer assumptions.
Assessment: require separate regional and family rows and an explicit capacity caveat.
