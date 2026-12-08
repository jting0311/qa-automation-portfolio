# Test Plan — E-commerce Website QA Automation Testing

## 1. Project Overview
This is an **independent QA Automation portfolio project** created by Eng Jing Ting to demonstrate practical manual test design, UI automation, API testing, and CI execution using JavaScript and Playwright.

- **UI System Under Test:** SauceDemo (`https://www.saucedemo.com/`)
- **API System Under Test:** DummyJSON (`https://dummyjson.com/`)
- **Role:** Independent QA Automation Tester

## 2. Objectives
- Verify core e-commerce user journeys: authentication, product catalog browsing/sorting, shopping cart management, checkout calculation/completion, and session logout protection.
- Validate REST API responses, status codes, search queries, token authentication, and simulated CRUD payloads.
- Build a clean, maintainable Playwright test suite using the Page Object Model (POM) and GitHub Actions CI.
- Maintain transparent, factual reporting with real execution data only.

## 3. Scope

### In-Scope Features
- **UI (SauceDemo):**
  - Login with valid, invalid, empty, and locked-out credentials
  - Product listing visibility, sorting (A–Z, Z–A, Price Low–High, Price High–Low), and product detail navigation
  - Shopping cart add/remove, cart badge count, cart contents verification, and Continue Shopping
  - Checkout field validation, order overview subtotal/tax/total verification, and order confirmation
  - Sidebar navigation menu, logout flow, and post-logout route protection
- **API (DummyJSON):**
  - Products: `GET /products`, `GET /products/:id`, invalid ID (`404`), `/products/search`, simulated `POST`, `PUT`, `DELETE`
  - Users: `GET /users`, `GET /users/:id`, invalid ID (`404`)
  - Auth: `POST /auth/login` (valid & invalid), `GET /auth/me` with Bearer token

### Out-of-Scope Features
- Performance, load, and stress testing
- Security penetration testing
- Cross-browser visual pixel-diffing across legacy browsers
- Persistent database state verification on DummyJSON (write endpoints are documented as simulated)

## 4. Testing Approach & Test Types
- **Manual Test Design:** Structured test scenarios and 44 manual test cases documented in `docs/test-cases.md`.
- **Automated UI Testing:** Playwright Test Runner + Page Object Model (`pages/`) against Chromium.
- **Automated API Testing:** Playwright `request` fixture (`APIRequestContext`) validating HTTP status codes, JSON schemas, and business payloads.
- **Smoke & Regression Execution:** Automated via `npm test` locally and on push/PR via GitHub Actions.

## 5. Test Environment
- **Runtime:** Node.js 20+
- **Framework:** Playwright Test (`@playwright/test`)
- **Browser:** Desktop Chrome (Chromium via Playwright)
- **CI Runner:** GitHub Actions (`ubuntu-latest`)
- **Reporters:** List, HTML Report (`playwright-report/`), JSON (`test-results/results.json`)

## 6. Entry Criteria
- Target practice sites (`saucedemo.com` and `dummyjson.com`) are reachable.
- Dependencies installed (`npm install` / `npm ci`) and Playwright Chromium browser available.
- Test cases and test data reviewed.

## 7. Exit Criteria
- All planned automated UI and API tests executed with genuine results captured.
- Any real defects discovered are documented with reproducible steps and evidence.
- Test summary reflects exact execution statistics without fabricated numbers.

## 8. Risks and Limitations
- **External Service Availability:** Both SauceDemo and DummyJSON are public third-party demo sites; network outages or rate limiting can cause CI failures.
- **Simulated API Persistence:** DummyJSON `POST`/`PUT`/`DELETE` endpoints simulate responses without persisting changes to a backend database.
- **Practice Account Behavior:** Special SauceDemo accounts (e.g., `problem_user`, `error_user`) intentionally exhibit defective behavior and should not be assumed identical to `standard_user`.
