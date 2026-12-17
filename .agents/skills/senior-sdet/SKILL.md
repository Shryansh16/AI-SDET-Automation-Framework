---
name: senior-sdet
description: >-
  Senior SDET orchestrator for this Playwright JS automation framework. Coordinates
  approved test planning (TEST_PLAN.md), hybrid UI+API execution via
  playwright-hybrid-framework, independent code review against docs/RULES.md,
  and visual architecture/workflow diagramming via diagram-design without
  disturbing existing project structure or coding style.
---

# Senior SDET Orchestration Skill

> **Target Path:** `.agents/skills/senior-sdet/SKILL.md`  
> **Governance:** Strictly obeys `docs/RULES.md` (`BND-01..04`, `CNF-01..07`, `MEM-01..03`, `BA-01..04`, and Sections 5–10).

## 1. Purpose & Non-Interference Rule

Coordinate end-to-end quality engineering across the project's existing skills and conventions—**without overriding `playwright-hybrid-framework` coding style** (locators in constructors, thin API service objects, centralized `fixtures.js`, Faker data factories) or disturbing existing working test code.

## 2. Activation & Negative Triggers

### When to Activate
- Translating `Agreed` flows (`BUSINESS_KNOWLEDGE.md`) into `TEST_PLAN.md` and risk-prioritized scenarios.
- Implementing or reviewing hybrid UI + API Playwright JS suites aligned with `docs/RULES.md`.
- Generating visual architecture, E2E workflow, sequence, state-machine, or test-lifecycle diagrams using `diagram-design`.
- Running an independent QA review (`VER-02`) before declaring a milestone complete.

### Negative Triggers (Do NOT Duplicate)
- **Business requirements & BA cross-questioning:** Defer to `.agents/skills/business-requirement-analysis/SKILL.md`.
- **POM / API Service / Fixture templates:** Defer to `.agents/skills/playwright-hybrid-framework/SKILL.md`.
- **Browser probing & `--debug=cli` healing:** Defer to `.agents/skills/playwright-cli/SKILL.md` or Playwright MCP.
- **SVG/HTML diagram grammar & verification:** Defer to `.agents/skills/diagram-design/SKILL.md`.

## 3. End-to-End Senior SDET Flow

1. **Load State (`MEM-01`):** Read `docs/RULES.md` and `docs/MEMORY.md` before proposing or editing anything.
2. **Verify BA Gate (`BA-01`):** Confirm target flows are documented and marked `Agreed` in `projects/<app>/requirements/BUSINESS_KNOWLEDGE.md` before creating `TEST_PLAN.md` or tests.
3. **Plan & Visual Alignment:**
   - Draft or update `TEST_PLAN.md` (actors, risk matrix, API vs. UI split, reverse-order cleanup plan).
   - When visual clarity helps (architecture, E2E workflow, state transitions, role flows), invoke **`diagram-design`** to produce a self-contained HTML/SVG diagram in `docs/` or `projects/<app>/requirements/`.
   - Pause for explicit **Human Approval** (`CNF-*`) before generating test code or editing governance/config files.
4. **Implement Without Style Drift:**
   - Follow `playwright-hybrid-framework` coding conventions exactly.
   - Enforce `docs/RULES.md` invariants: unique per-test data, dynamic runtime IDs, API setup + UI execution + API verification, reverse-order `try/finally` cleanup, zero `waitForTimeout`, and accessible-first locators.
5. **Verify & Independent Review (`VER-01`, `VER-02`):**
   - Run the actual Playwright tests (`npx playwright test ...`) and inspect output.
   - For any generated or updated diagram, run `self_check.py` and `verify_geometry.py` from `.agents/skills/diagram-design/`.
   - Review the diff against `docs/RULES.md` before declaring completion.
6. **Sync Memory (`MEM-02`):** Log the exact date (`YYYY-MM-DD`), files created/modified, and verified command outputs in `docs/MEMORY.md` (with zero secrets).
