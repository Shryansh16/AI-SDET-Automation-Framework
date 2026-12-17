# Per-Project Test Plan (`TEST_PLAN.md`)

> **Location:** `projects/<app-name>/test-plan/TEST_PLAN.md`  
> **Owner:** QA Architect & Business Analyst Agents (requires **Human Approval** before test code generation)  
> **Governance:** Must comply with root `RULES.md` and `ARCHITECTURE.md`. Never hardcode secrets, production URLs, or unverified endpoints.

---

## 1. Application & Scope Overview

| Field | Value |
| :--- | :--- |
| **Application / Project Name** | `[<app-name>]` |
| **Target Environment Key (`.env`)** | `[BASE_URL_QA / STAGING]` *(Never production)* |
| **Requirements Source** | `projects/<app-name>/requirements/` |
| **API Contract Source** | `projects/<app-name>/api-contracts/` *(Swagger / OpenAPI / Postman / HAR)* |
| **Authentication Mechanism** | `[JWT / Cookie Session / OAuth2 / API Key]` |
| **Plan Status** | `Draft — Awaiting Human Approval` |
| **Date Created / Updated** | `[YYYY-MM-DD]` |

### In-Scope vs. Out-of-Scope
- **In Scope:** `[List core business workflows, APIs, and UI views]`
- **Out of Scope:** `[List excluded modules, third-party payment gateways, or performance/load testing]`

---

## 2. Actors, Roles & Permission Matrix

| Role / Actor | Allowed Operations | Restricted Operations (Negative Tests) | Auth Source |
| :--- | :--- | :--- | :--- |
| **Admin** | | | |
| **Standard User** | | | |
| **Unauthenticated / Guest** | | | |

---

## 3. Risk-Based Testing Matrix

| Risk ID | Business Flow / Feature | Business Impact (`High`/`Med`/`Low`) | Likelihood (`High`/`Med`/`Low`) | Priority (`P0`–`P3`) | Key Failure Mode to Guard |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **R-01** | | | | `P0` | |
| **R-02** | | | | `P1` | |
| **R-03** | | | | `P2` | |

---

## 4. API vs. UI vs. Hybrid Coverage Split

> **Rule:** Use API for setup, preconditions, and teardown. Use UI only where user interaction, layout, or browser behavior must be verified.

| Scenario ID | Business Scenario | Layer (`API` / `UI` / `Hybrid E2E` / `A11y`) | Priority | Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | User lifecycle (Create -> Auth -> Update -> Verify -> Delete) | `API` | `P0` | Fast CRUD + contract + isolation verification |
| **TC-02** | Core user journey (API seed user -> UI workflow -> API verify -> Cleanup) | `Hybrid E2E` | `P0` | Validates end-to-end state without slow UI setup |
| **TC-03** | Form validation, error states & navigation | `UI` | `P1` | Verifies client-side UX and accessible error messages |
| **TC-04** | WCAG 2.2 AA scan + keyboard navigation (`Tab`/`Enter`/`Esc`) | `A11y` | `P1` | Automated `@axe-core/playwright` + manual focus checks |

---

## 5. Test Data & Reverse-Dependency Cleanup Plan

| Resource Type | Creation Method | Dynamic ID Captured | Unique Data Pattern | Cleanup Order (Reverse) | Cleanup Endpoint |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Parent (e.g., User)** | `POST /api/...` | `userId` | `qa_${worker}_${ts}@example.test` | `Last (2)` | `DELETE /api/.../{userId}` |
| **2. Child (e.g., Order/Item)** | `POST /api/...` | `itemId` | `item_${worker}_${ts}` | `First (1)` | `DELETE /api/.../{itemId}` |

- **Teardown Guarantee:** All created IDs must be registered in `cleanupRegistry` and deleted inside `try/finally` or Playwright fixture teardown, with `DELETE` status verified.

---

## 6. Accessibility & Quality Gates

- **Automated A11y:** Run `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa`) on all key views and modal states.
- **Manual / Keyboard Checks:** Verify visible focus indicator, logical `Tab` order, modal focus trapping, and form label/error announcements.
- **Debugging Artifacts:** `trace: 'on-first-retry'`, `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`.

---

## 7. Entry, Exit & Sign-Off Criteria

### Entry Criteria
- [ ] API contracts or verified endpoints exist in `projects/<app-name>/api-contracts/`.
- [ ] Target environment URL is confirmed non-production in `.env`.
- [ ] Human Engineer has approved this `TEST_PLAN.md`.

### Exit Criteria
- [ ] All `P0` and `P1` tests pass with zero `waitForTimeout` or hardcoded IDs.
- [ ] Zero orphaned test records remain after cleanup verification.
- [ ] Independent `qa-reviewer` pass completed with zero open `High` defects.

### Sign-Off Log

| Role | Status (`Pending` / `Approved`) | Date (`YYYY-MM-DD`) | Notes |
| :--- | :--- | :--- | :--- |
| **Business Analyst Agent** | `Pending` | | |
| **QA Architect Agent** | `Pending` | | |
| **Human Approval Gate** | `Pending` | | Required before code generation |
| **Independent QA Reviewer** | `Pending` | | Required after test execution |
