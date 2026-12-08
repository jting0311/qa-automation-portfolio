# Test Summary Report — E-commerce Website QA Automation Testing

**Execution Date:** 2026-12-08  
**Environment:** Windows · Node.js · Playwright (`@playwright/test`) · Chromium  
**Targets:** SauceDemo (`https://www.saucedemo.com/`) & DummyJSON (`https://dummyjson.com/`)

---

## 1. Execution Metrics (Actual Run Data)

| Metric | Value | Definition / Notes |
|---|---|---|
| **Total Designed Test Cases** | **44** | Documented in `docs/test-cases.md` |
| **Manual-Only Test Cases** | **10** | Exploratory / UI polish checks not yet automated |
| **Automated Test Cases** | **34** | 21 UI (SauceDemo) + 13 API (DummyJSON) |
| **Passed** | **34** | Verified via `npm test` (12.5s total duration, 0 flaky) |
| **Failed** | **0** | 0 failures after stabilizing `UI-PROD-01` wait assertion |
| **Blocked** | **0** | All target services were reachable |
| **Not Run** | **10** | Manual-only test cases pending manual execution |
| **Pass Rate (Executed)** | **100.0%** | `34 Passed / 34 Executed` |
| **Execution Progress** | **77.3%** | `34 Executed / 44 Total Designed` |
| **Automation Coverage** | **77.3%** | `34 Automated / 44 Total Designed` |

---

## 2. Suite Breakdown

| Suite | File | Tests | Passed | Failed |
|---|---|---:|---:|---:|
| UI — Authentication | `tests/ui/login.spec.js` | 7 | 7 | 0 |
| UI — Products Catalog | `tests/ui/products.spec.js` | 5 | 5 | 0 |
| UI — Shopping Cart | `tests/ui/cart.spec.js` | 4 | 4 | 0 |
| UI — Checkout Flow | `tests/ui/checkout.spec.js` | 3 | 3 | 0 |
| UI — Navigation & Session | `tests/ui/navigation.spec.js` | 2 | 2 | 0 |
| API — Products (DummyJSON) | `tests/api/products-api.spec.js` | 7 | 7 | 0 |
| API — Users (DummyJSON) | `tests/api/users-api.spec.js` | 3 | 3 | 0 |
| API — Auth (DummyJSON) | `tests/api/auth-api.spec.js` | 3 | 3 | 0 |
| **Total Automated** | **8 Spec Files** | **34** | **34** | **0** |

---

## 3. Stability Observation (Real Fix Applied)
During the first test run, `UI-PROD-01` flaked once because `locator.count()` does not auto-wait in Playwright while product cards were still mounting after login redirect. Adding `await expect(productsPage.inventoryItems.first()).toBeVisible()` resolved the race condition; the re-run completed cleanly with **34 passed, 0 failed, 0 flaky** in 12.5s.

---

## 4. Defect Summary
- **Confirmed Defects Logged:** `0`
- No unexpected defects were observed in `standard_user` flows on SauceDemo or documented DummyJSON endpoints.

---

## 5. Limitations
- DummyJSON `POST`, `PUT`, and `DELETE` endpoints return simulated responses and do not persist data server-side.
- 10 manual-only test cases (e.g., visual image inspection, page-refresh cart persistence, banner close icon) remain `Not Run` until executed manually.
- Cross-browser runs (Firefox / WebKit) and mobile viewport runs are not yet enabled in the default CI project matrix.

---

## 6. Final Assessment
The core e-commerce user journeys (Authentication, Products, Cart, Checkout, Navigation) and REST API endpoints (Products, Users, Auth) are verified and passing with a clean Page Object Model architecture, real screenshot evidence, HTML/JSON reporting, and GitHub Actions CI.
