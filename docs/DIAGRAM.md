# Project Visual Flow & Living Diagram Registry (`DIAGRAM.md`)

> **Living Document:** Generated and maintained with the [`diagram-design`](../.agents/skills/diagram-design/SKILL.md) skill under [`RULES.md` Section 10](./RULES.md#10-visual-documentation--diagram-standards-diagram-design).  
> As new phases, architecture layers, API workflows, or Exam Platform features are added, new verified `.html` + `.svg` diagrams are generated and appended here so this file always reflects the live project flow.

---

## 1. End-to-End Automation Flow (`DIAG-FLOW-01`)

![How Our Automation Flow Works](./workflow-diagram.svg)

*Interactive / full-page view:* [workflow-diagram.html](./workflow-diagram.html) · *Standalone SVG:* [workflow-diagram.svg](./workflow-diagram.svg)

### How Each Stage Works in This Project

| Stage | Owner / Skill | Input & Gate | Output / Artifact |
| :--- | :--- | :--- | :--- |
| **1. Capture Business Flows** | `business-requirement-analysis` | Feature request, roles, edge cases, contradiction check (`BA-02`) | `Agreed` flows in `projects/<app>/requirements/` (`BUSINESS_KNOWLEDGE.md`, `ROLE_ACCESS_MATRIX.md`) |
| **2. Design Test Plan** | `senior-sdet` + `TEST_PLAN.md` | Only `Agreed` flows (`BA-01`); risk matrix + API/UI split + cleanup plan | `projects/<app>/test-plan/TEST_PLAN.md` |
| **Human Approval Gate** | Human Reviewer | Mandatory gate (`RULES.md` `CNF-*`) before any test code is generated; loops back to **Revise** if rejected | Explicit approval (`Approved`) |
| **3. Generate Hybrid Tests** | `playwright-hybrid-framework` + `accessibility-qa-testing-suite` + `playwright-cli` / `playwright-mcp` | Approved plan + API contracts (`Swagger` / `Postman`); API setup → UI flow → WCAG 2.2 AA (`@axe-core/playwright`, keyboard, reflow) → API verify → reverse cleanup | JS Page Objects (`*_Page.js`), API Services (`*Api.js`), `fixtures.js`, Faker `testData.js`, `*.spec.js`, `tests/accessibility/` |
| **4. Run, A11y & Review** | Playwright Test + `senior-sdet` + `accessibility-qa-testing-suite` | Local Playwright execution (`UI`, `API`, `A11y` `@sc-*` evidence) + independent diff audit against `RULES.md` (`VER-01`, `VER-02`, `A11Y-01`–`A11Y-06`) | Verified test pass, `test-results/results.json`, `P0`–`P3` + manual AT gates, trace/screenshots on failure |
| **Heal & Patch Loop** | `playwright-cli` (`--debug=cli`) | Triggered whenever tests or `RULES.md` audit fail; inspects trace & snapshot, patches locators/logic, retries | Green re-run |
| **CI/CD & Memory Sync** | GitHub Actions + `ExecutiveReport.js` | All local gates green; pushes & triggers CI pipeline (`playwright.yml`) | `Executive_Report.html`, Playwright HTML report, updated `docs/MEMORY.md` |

---

## 2. Living Diagram Registry *(Grows As Flow Expands)*

| Diagram ID | Title | Type | Interactive HTML | Markdown SVG | Scope / Trigger | Last Updated |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DIAG-FLOW-01** | How Our Automation Flow Works | Flowchart | [workflow-diagram.html](./workflow-diagram.html) | [workflow-diagram.svg](./workflow-diagram.svg) | End-to-end SDET delivery, WCAG 2.2 AA & governance flow | `2026-12-17` |
| **DIAG-ARCH-01** | 4-Layer Architecture & Framework Map | Architecture | *Pending (next on restructure)* | *Pending* | `.agents/` → `framework/` → `projects/` → `tests/` + CI | — |
| **DIAG-E2E-01** | Hybrid 6-Stage E2E Lifecycle | Sequence / Process | *Pending (on first app flow)* | *Pending* | API Setup → Auth → UI → API Verify → A11y → Reverse Cleanup | — |

---

## 3. How Diagrams Stay Updated With the Project

1. **Same Visual Language:** All project diagrams use `diagram-design` with our editorial skin (`#f5f5f5` paper, `#2d3142` ink, `#bf4520` accent) and stay within `≤ 9` nodes per diagram (splitting overview + detail if larger).
2. **Paired Outputs:** Every diagram under `docs/` saves both `<slug>.html` (interactive/browser view) and `<slug>.svg` (exported via `export_svg.py` for direct embedding in `DIAGRAM.md`).
3. **Quality Gate (`DIAG-03`):** Every generated or updated diagram must pass `self_check.py` and `verify_geometry.py` (`0` findings) before updating this file and `docs/MEMORY.md`.
4. **Zero Runtime Impact (`DIAG-01`):** Diagrams live solely inside `docs/` or `projects/<app>/requirements/` and never alter test code or Playwright configuration.
