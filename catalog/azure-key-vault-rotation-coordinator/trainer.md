---
learningObjectives:
  - "Map vault references to credential issuers and consumer reload behavior."
  - "Design supported staged rotation and recovery without exposing credential material."
prerequisites:
  - "A fabricated consumer map and issuer documentation describing overlap support."
  - "Optional isolated sandbox with preapproved secure automation and disposable credentials."
demoScriptMinutes: 25
exercises:
  - title: "Gate retirement on all consumers"
    durationMinutes: 30
    summary: "Plan a dual-key rotation for versionless and pinned consumers, then stop retirement after a failed authenticated test."
  - title: "Handle unsupported overlap"
    durationMinutes: 15
    summary: "Rewrite the rotation plan for an issuer that invalidates the prior credential immediately."
discussionQuestions:
  - "Why can a healthy process still be using an obsolete credential?"
  - "How does key-version retention differ from secret retirement?"
commonPitfalls:
  - "Assuming every issuer supports two simultaneously valid credentials."
  - "Printing a secret during discovery or verification."
slideTalkingPoints:
  - "Rotation is a consumer workflow, not only a vault version."
  - "Recovery depends on the issuer's actual validity rules."
---

## Demo sequence

1. Spend five minutes reading only identifier and expiration metadata.
2. Map pinned and versionless references for five minutes.
3. Explain issuer overlap support and stage gates for five minutes.
4. Introduce App B's failure and halt retirement for five minutes.
5. Finish with successful consumer evidence and a separate retirement approval.

## Fixture or sandbox

Keep all values absent from fixtures; fabricated version IDs are sufficient.
A sandbox must use approved secret delivery and output suppression.
Do not demonstrate rotation on real shared credentials.
Assessment: require a failed-consumer stop condition and a no-overlap alternative.
