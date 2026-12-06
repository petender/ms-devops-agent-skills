---
learningObjectives:
  - "Separate runner health, routing eligibility, and trust isolation."
  - "Assess public and fork workflow exposure on persistent hosts."
  - "Plan maintenance without interrupting active jobs."
prerequisites:
  - "GitHub runner/group and Actions reader permissions or sanitized fleet fixtures."
  - "GitHub CLI 2.x or supported tools and optional approved host telemetry."
demoScriptMinutes: 22
exercises:
  - title: "Audit runner routing and trust"
    durationMinutes: 25
    summary: "Map workflow labels and events to group access and host isolation evidence."
  - title: "Drain a busy runner safely"
    durationMinutes: 15
    summary: "Write admission, active-job, timeout, maintenance, and verification steps."
discussionQuestions:
  - "Why are runner labels insufficient as a security boundary?"
  - "What isolation evidence is still needed for ephemeral runners?"
commonPitfalls:
  - "Removing a busy runner to make the inventory appear healthy."
  - "Assuming workspace cleanup eliminates persistent compromise."
slideTalkingPoints:
  - "Availability and trust are separate fleet dimensions."
  - "Maintenance begins with admission control and observed idle state."
---

## Demo sequence

1. Show runner and group snapshots at a fixed time.
2. Resolve labels to queued jobs and distinguish incompatible from busy hosts.
3. Trace a fork event into a persistent self-hosted trust boundary.
4. Compare version evidence with current documented update requirements.
5. Present a safe drain plan and post-maintenance sandbox verification.

## Exercise facilitation

Use fixtures with a public repository and a group restriction unavailable on the plan.
Require a documented feature limit rather than an imaginary access control.
Inject an active job that exceeds the maintenance window.
Learners must delay/escalate maintenance, never stop the job.

## Safe delivery

Use fixtures with no runner registration or machine credentials.
Live observation needs runner/group and job readers; host reads need separate authorization.
Do not execute untrusted code or change group access during the demonstration.
An instructor-owned sandbox can show a benign verification job after approved maintenance.
