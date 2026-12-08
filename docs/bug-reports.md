# Bug Reports — E-commerce Website QA Automation Testing

## Current Defect Status
**No confirmed defects were discovered** during execution of the standard user flows on SauceDemo (`standard_user`) and documented endpoints on DummyJSON.

> **Accuracy Note:** SauceDemo intentionally includes defective demo accounts (such as `problem_user` and `error_user`) for exploratory practice. Because those behaviors are deliberate training fixtures rather than unexpected defects in `standard_user` flows, no defects are fabricated or inflated in this log.

---

## Standard Bug Report Template

Use the following structure whenever a genuine defect is reproduced during manual or automated execution:

| Field | Description |
|---|---|
| **Bug ID** | `BUG-XXX` |
| **Title** | `[Module] Concise summary of observed failure` |
| **Environment** | OS, Browser & Version, Viewport, Target URL, Test Account |
| **Preconditions** | Required system/user state before reproducing |
| **Steps to Reproduce** | Numbered, deterministic steps |
| **Expected Result** | Documented or logical expected behavior |
| **Actual Result** | Exact behavior observed |
| **Severity** | Critical / High / Medium / Low |
| **Priority** | P1 / P2 / P3 / P4 |
| **Status** | New / Confirmed / Fixed / Closed |
| **Evidence** | Screenshot path (`evidence/...`), Playwright trace, or API response payload |
