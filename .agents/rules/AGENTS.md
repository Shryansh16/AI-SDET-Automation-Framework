# Workspace Rules (Always On)

All human contributors and AI agents operating in this repository MUST strictly follow:

1. **Governance Source of Truth:** Read `docs/RULES.md` and `docs/MEMORY.md` before proposing or editing code.
2. **Strict Precedence:** User confirmation > `docs/RULES.md` > `docs/ARCHITECTURE.md` > `projects/<app>/` contracts > `docs/MEMORY.md` > individual skills.
3. **Workspace Boundary:** Only access files inside this workspace root. Never store secrets, tokens, or company credentials in code, docs, or diagrams.
4. **JavaScript + POM + Service Style:** Follow `playwright-hybrid-framework` conventions (`framework/ui/pages/*_Page.js` with locators in `constructor`, `framework/api/services/*Api.js` returning raw `APIResponse`, centralized `framework/fixtures/fixtures.js`, `@faker-js/faker` in `framework/data/testData.js`).
5. **No Arbitrary Waits / No Swallowed Errors:** Never use `page.waitForTimeout()` or empty `catch` blocks. Always clean up created test data via `cleanupRegistry` in reverse creation order.
6. **Verify Before Reporting:** Run Playwright tests or diagram verification scripts (`self_check.py`, `verify_geometry.py`) before claiming any task is complete, and log verified updates in `docs/MEMORY.md`.
7. **WCAG 2.2 AA Accessibility:** Use `framework/accessibility/` (`axe` fixture, `sc()`, `keyboardChecks.js`, `reflowChecks.js`) for Playwright tests together with `accessibility-qa-testing-suite` (`SKILL.md` + `wcag-2-2-aa-complete-matrix.md`) for audits, manual AT gates, and `P0`–`P3` reporting.
