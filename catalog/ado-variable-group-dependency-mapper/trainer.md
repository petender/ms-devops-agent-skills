---
learningObjectives:
  - "Trace literal and parameterized group references through nested templates."
  - "Separate actual consumers from authorized pipelines."
  - "Document unresolved runtime dependencies without fetching secrets."
prerequisites:
  - "Azure DevOps library metadata, pipeline definition, and repository read access."
  - "Sanitized metadata projection tools or fixtures with no variable values."
demoScriptMinutes: 20
exercises:
  - title: "Map nested template consumers"
    durationMinutes: 25
    summary: "Trace two literal groups and a parameterized group across repository fixtures."
  - title: "Decide whether retirement is safe"
    durationMinutes: 15
    summary: "Use unresolved and authorization-only edges to build an owner verification checklist."
discussionQuestions:
  - "What does an empty repository search actually prove?"
  - "Why are authorization and usage different graph edges?"
commonPitfalls:
  - "Resolving dynamic expressions by guessing production values."
  - "Dumping variable-group responses that include nonsecret but sensitive values."
slideTalkingPoints:
  - "A dependency map must declare its revision and coverage."
  - "Unknown edges are operationally meaningful, not parsing failures to hide."
---

## Demo sequence

1. Show group IDs and names using metadata-only fixtures.
2. Trace an entry-point YAML reference into a remote template at a recorded ref.
3. Resolve one supplied parameter and retain one runtime expression as unknown.
4. Contrast authorized pipelines with evidenced consumers.
5. Build the dependency table and retirement decision checklist.

## Exercise facilitation

Include a missing remote repository and a same-name variable override.
Require each edge to carry its revision, source location, and confidence.
The retirement exercise should remain blocked until the missing consumer is assessed.
Assess explicit coverage limits rather than rewarding a falsely complete graph.

## Safe delivery

Use fixtures stripped of all variable values, including nonsecret configuration.
A live sandbox needs metadata, definition, and repository readers only.
Do not grant vault secret access or expand expressions through a pipeline run.
No deletion or authorization change is part of the classroom demonstration.
