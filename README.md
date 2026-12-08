# QA Automation Portfolio — E-commerce UI & REST API Testing

An **independent QA Automation portfolio project** by **Eng Jing Ting**, built with **JavaScript**, **Node.js**, **Playwright**, **Page Object Model (POM)**, and **GitHub Actions CI**.

> **Transparency Note:** This is an independent QA practice project created to demonstrate manual test design and automated UI/API testing skills. It is separate from my software developer internship/part-time work experience.

---

## Tech Stack
- **Language & Runtime:** JavaScript (CommonJS), Node.js 20+
- **Test Framework:** Playwright Test (`@playwright/test`)
- **UI Target:** [SauceDemo](https://www.saucedemo.com/) (Public e-commerce testing site)
- **API Target:** [DummyJSON](https://dummyjson.com/) (Public REST API testing service)
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions (`.github/workflows/playwright.yml`)

---

## Project Structure

```text
qa-automation-portfolio/
├── .github/
│   └── workflows/
│       └── playwright.yml        # GitHub Actions CI workflow
├── docs/
│   ├── test-plan.md              # Scope, objectives, entry/exit criteria, risks
│   ├── test-scenarios.md         # Grouped UI & API test scenarios
│   ├── test-cases.md             # 44 manual test cases mapped to automation & status
│   ├── bug-reports.md            # Defect log & standard bug report template
│   └── test-summary.md           # Genuine execution metrics & assessment
├── evidence/                     # Real screenshots captured during Playwright runs
├── pages/
│   ├── LoginPage.js              # SauceDemo Login Page Object
│   ├── ProductsPage.js           # SauceDemo Inventory & Sorting Page Object
│   ├── CartPage.js               # SauceDemo Shopping Cart Page Object
│   └── CheckoutPage.js           # SauceDemo Checkout Page Object
├── test-data/
│   └── users.js                  # Public demo credentials & customer inputs
├── tests/
│   ├── ui/
│   │   ├── login.spec.js         # 7 authentication tests
│   │   ├── products.spec.js      # 5 catalog & sorting tests
│   │   ├── cart.spec.js          # 4 shopping cart tests
│   │   ├── checkout.spec.js      # 3 checkout validation & E2E tests
│   │   └── navigation.spec.js    # 2 menu, logout & route-guard tests
│   └── api/
│       ├── products-api.spec.js  # 7 Products GET/Search/POST/PUT/DELETE tests
│       ├── users-api.spec.js     # 3 Users GET & 404 tests
│       └── auth-api.spec.js      # 3 Auth login & /auth/me bearer token tests
├── package.json
├── playwright.config.js
├── .gitignore
└── README.md
```

---

## Quick Start (Beginner-Friendly)

### 1. Prerequisites
- Install [Node.js LTS](https://nodejs.org/) (v18 or v20+)

### 2. Install Dependencies & Browser
```bash
npm install
npx playwright install chromium
```

### 3. Run Tests
```bash
# Run all UI + API tests (headless)
npm test

# Run UI tests only (SauceDemo)
npm run test:ui

# Run API tests only (DummyJSON)
npm run test:api

# Run tests with visible browser window
npm run test:headed

# Open interactive HTML test report
npm run report
```

---

## Important API Note (DummyJSON)
Per DummyJSON documentation, write requests (`POST /products/add`, `PUT /products/1`, `DELETE /products/1`) return **simulated** JSON responses and do not persist changes to DummyJSON's server database. The API tests validate status codes and documented response payloads accurately without claiming permanent server-side mutation.

## Continuous Integration (GitHub Actions)
The workflow in `.github/workflows/playwright.yml` automatically runs on `push` and `pull_request`:
1. Installs Node.js 20 and npm dependencies (`npm ci`)
2. Installs Playwright Chromium
3. Executes `npm test` (UI + API)
4. Uploads `playwright-report/`, `test-results/`, and `evidence/` as downloadable artifacts
