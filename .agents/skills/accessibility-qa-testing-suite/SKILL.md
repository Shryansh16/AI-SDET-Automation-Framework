---
name: accessibility-qa-testing-suite
description: >-
  End-to-end WCAG 2.2 Level AA, US ADA Title II/III, Section 508, and VPAT
  accessibility QA testing, audit, and defect reporting skill for Web (React,
  Next.js, HTML/CSS, Vue, Angular) and Mobile Apps (iOS SwiftUI/UIKit, Android
  Kotlin/Compose, React Native, Flutter). Use whenever the user asks to test
  everything in a project or folder for accessibility, scan UI code or trackers,
  generate manual + automated QA test plans, run screen
  reader/keyboard/zoom/contrast checks, or output a prioritized failure and
  issue report.
---

# Accessibility QA Testing Suite (WCAG 2.2 AA & US Compliance)

> **Target Path:** `.agents/skills/accessibility-qa-testing-suite/SKILL.md`  
> **Governance:** Obeys `docs/RULES.md` (`BND-01..04`, `CNF-01..07`, `PW-06`, and Section 11 `A11Y-01..05`). Never run destructive or out-of-workspace scans.

Execute comprehensive, end-to-end accessibility testing across Web and Mobile applications covering all 55 official WCAG 2.2 Level A & AA success criteria, the 5 normative WCAG §5.2 conformance requirements, US legal mandates (ADA Title II 28 C.F.R. Part 35, ADA Title III 28 C.F.R. Part 36, Section 508/VPAT), and the 10-environment Assistive Technology & Device Sign-Off Matrix.

## When to Use

- The user asks to scan or test an entire project, repository, or folder for accessibility compliance.
- The user wants a complete QA test execution plan, test cases, or automated + manual verification steps across Web, iOS, and Android.
- The user wants a prioritized failure and defect report (`P0` Critical to `P3` Low) with root causes, exact code fixes, legal/user impact, and QA sign-off criteria.
- The user is auditing accessibility trackers, VPAT/ACR readiness, third-party embeds, or downloadable PDFs.

## Reference Ruleset

Always check `references/wcag-2-2-aa-complete-matrix.md` (if present in this skill folder) before executing an audit or generating test suites. It covers all 55 official WCAG 2.2 Level A/AA criteria sorted by priority (`P0` Critical, `P1` High, `P2` Medium, `P3` Low), the 12 US legal & WCAG §5.2 conformance rules, and the 10-environment AT/Device QA matrix.

---

## Step 1: Full Project & Asset Discovery

1. **Inventory All Files** inside the approved project workspace and classify them into:
   - **Web UI & Styles:** `.tsx`, `.jsx`, `.html`, `.vue`, `.svelte`, `.css`, `.scss`, theme tokens, viewport configs.
   - **Mobile UI & Manifests:** `.swift`, `.storyboard`, `.kt`, `.xml` (Android layouts & `AndroidManifest.xml`), `.plist` (`Info.plist`), `.dart`, React Native `.tsx`/`.js`.
   - **Third-Party & Media Assets:** Payment/auth/chat/map iframes, `<video>`, `<audio>`, Lottie/GIF animations, and downloadable PDFs/forms.
   - **Trackers & Configs:** `.xlsx`/`.csv` trackers, `package.json`, ESLint configs (`eslint-plugin-jsx-a11y`), Playwright/Cypress `axe-core` tests.
2. **Exclude Build Artifacts:** Skip `node_modules`, `.next`, `dist`, `build`, and compiled binaries.

---

## Step 2: Execute P0-Critical & P1-High Code & Configuration Checks (Web + Mobile)

Inspect every discovered file and live UI flow against high-severity blockers first:

- **Non-Text Content (`1.1.1` - P0):** `<img>` without `alt`; decorative icons missing `alt=""` or `aria-hidden="true"`; icon-only buttons missing `aria-label` / `accessibilityLabel` (iOS) / `contentDescription` (Android); complex charts missing `role="img"` + text/table alternative.
- **Info & Relationships (`1.3.1` - P0):** Non-semantic `<div>`/`<span>` layouts instead of `<h1>`–`<h6>`, `<ul>`/`<ol>`, `<table>`/`<th scope>`, `<label htmlFor>`, `<fieldset>`/`<legend>`, `<header>`/`<nav>`/`<main>`/`<footer>`; iOS missing `.header` trait; Android missing `accessibilityHeading` or `labelFor`.
- **Non-Interference Rules (`1.4.2`, `2.1.2`, `2.2.2`, `2.3.1` & WCAG §5.2.5 - P0):**
  - Audio autoplaying >3s without an immediate Pause/Mute control (`1.4.2`).
  - Modals, drawers, bottom sheets, rich-text editors, or third-party iframes trapping keyboard focus without `Escape`/Back exit and focus return (`2.1.2`).
  - Auto-advancing carousels, tickers, or animations >5s lacking a Pause/Stop button or `prefers-reduced-motion` / `UIAccessibility.isReduceMotionEnabled` / Android Animator Scale support (`2.2.2`).
  - Content flashing >3 times per second (`2.3.1`).
- **Color & Non-Text Contrast (`1.4.3` - P0, `1.4.1` & `1.4.11` - P1):** Text `<4.5:1` (`<3:1` large text) in Light or Dark mode; placeholders, disabled-looking active controls, or text over images without scrims; color-only error/status indicators (`1.4.1`); input borders, checkboxes, switches, focus rings, or icons `<3:1` (`1.4.11`).
- **Keyboard & Focus Management (`2.1.1`, `2.4.7` - P0; `2.4.1`, `2.4.2`, `2.4.3`, `2.4.11` - P1):**
  - `onClick` on `<div>`/`<span>` without `role`, `tabIndex={0}`, and `Enter`/`Space` handlers (`2.1.1`).
  - `outline: none` / `outline-none` without a `>=2px`, `>=3:1` `:focus-visible` indicator (`2.4.7`).
  - Sticky headers/footers/cookie banners/chat bubbles covering focused elements without `scroll-padding-top`/`scroll-padding-bottom` (`2.4.11`).
  - Missing `"Skip to main content"` link (`2.4.1`), missing/duplicate route `<title>` (`2.4.2`), or positive `tabIndex > 0` (`2.4.3`).
- **Target Size (`2.5.8` - P1):** Interactive controls `<24x24px` on Web without `24px` spacing; `<44x44pt` on iOS; `<48x48dp` on Android.
- **Forms & Accessible Authentication (`3.3.1`, `3.3.2`, `3.3.8` - P0):**
  - Errors lacking `aria-invalid="true"` + `aria-describedby` or mobile announcement (`3.3.1`).
  - Placeholder-only inputs missing persistent `<label>` or required/format hints (`3.3.2`).
  - `onPaste` blocked on password/OTP fields, missing `autoComplete="current-password"`/`"one-time-code"`, or puzzle CAPTCHAs without an accessible alternative (`3.3.8`).
- **Zoom, Reflow & Orientation (`1.3.4`, `1.4.4`, `1.4.10` - P1):** `user-scalable=no` or `maximum-scale=1`; fixed `px` heights with `overflow: hidden` clipping text at `200%` zoom; horizontal scroll at `320px` width (`400%` zoom); locked portrait/landscape orientation.
- **Robustness (`4.1.2`, `4.1.3` - P0):** Custom widgets missing ARIA role/name/state (`aria-expanded`, `aria-checked`, `aria-selected`); toasts/alerts/spinners missing `role="status"`/`aria-live="polite"` or `role="alert"`.

---

## Step 3: Execute P2-Medium, P3-Low & US Legal Checks

- **P2 - Medium (15 WCAG Rules):** DOM vs. visual reading order (`1.3.2`), sensory-only instructions (`1.3.3`), personal input `autocomplete`/`textContentType`/`autofillHints` (`1.3.5`), images of text (`1.4.5`), text spacing resilience (`1.4.12`), hover/focus tooltips (`1.4.13`), adjustable session timeouts `>=20s` (`2.2.1`), descriptive links (`2.4.4`), multiple navigation ways (`2.4.5`), descriptive headings/labels (`2.4.6`), single-pointer alternatives for multipoint/path gestures (`2.5.1`), release-event activation instead of `onMouseDown`/`onTouchStart` (`2.5.2`), visible label inside accessible name (`2.5.3`), click/tap alternatives for drag-and-drop/sliders (`2.5.7`), `<html lang>` (`3.1.1`), no unexpected context change on focus/input (`3.2.1`, `3.2.2`), consistent navigation (`3.2.3`), consistent identification (`3.2.4`), consistent help placement (`3.2.6`), actionable error suggestions (`3.3.3`), legal/financial review/undo (`3.3.4`), and no redundant entry across multi-step flows (`3.3.7`).
- **P3 - Low (8 Conditional Rules - Required if Media/Feature Exists):** Transcripts for audio/video-only (`1.2.1`), prerecorded captions (`1.2.2`), audio description or transcript (`1.2.3`), live captions (`1.2.4`), prerecorded audio description (`1.2.5`), remappable/disableable single-key shortcuts (`2.1.4`), disableable motion/shake actuation with tap alternative (`2.5.4`), and `<span lang>` for foreign phrases (`3.1.2`).
- **US Legal & Conformance (WCAG §5.2, ADA Title II/III, Section 508):** Full-page and end-to-end flow conformance (`5.2.1`–`5.2.4`), third-party widget title & keyboard/AT safety, tagged PDF/UA compliance for downloadable documents, global Accessibility Statement + monitored support contact, and CI/CD lint/axe gates.

---

## Step 4: Output Structured Failure & Issue Report

Always structure the final audit and testing report into four clear sections:

1. **Executive Readiness & Scope Summary:**
   - Counts of findings by severity (`P0` Critical, `P1` High, `P2` Medium, `P3` Low, and US Legal).
   - Explicit coverage note: automated/static analysis catches `~30–40%` of issues; `42` of `55` WCAG 2.2 AA rules require manual keyboard, zoom, and screen reader QA sign-off.
2. **Prioritized Failure & Issue Log (`P0` → `P3`):**
   - `Issue ID | Priority | Platform | Component / Screen | WCAG SC # | Issue Description | User / Legal Impact | Exact Fix (Code / Remediation) | QA Verification Step`
3. **Rule-by-Rule Coverage & N/A Audit:**
   - Summarize `Passed`, `Failed`, `Manual QA Required`, and `Verified N/A` items across all 55 WCAG 2.2 AA criteria and 12 US legal rules.
4. **Mandatory Manual & Assistive Technology QA Test Plan:**
   - **Desktop:** Windows 11 + NVDA (Chrome/Firefox), Windows 11 + JAWS (Chrome/Edge), macOS + VoiceOver (Safari), Keyboard-Only (no mouse), 200% & 400% Zoom (320px Reflow), Light/Dark/Grayscale Contrast.
   - **Mobile:** iOS VoiceOver + External Keyboard + Dynamic Type (`44x44pt` targets), Android TalkBack + Google Accessibility Scanner + 200% Font Scale (`48x48dp` targets).
   - **Speech/Motor:** iOS/macOS Voice Control & Android Voice Access (`2.5.3` Label in Name).

---

## Gotchas

- **Never declare a project "100% WCAG 2.2 AA compliant"** based solely on code inspection or automated tools (`axe`/Lighthouse). Always specify the remaining manual and screen reader verification gates required for release sign-off.
- **Never recommend third-party JavaScript "accessibility overlay" widgets;** they fail US ADA Title II/III legal scrutiny and break screen readers.
- **Treat third-party embeds** (Stripe/payment iframes, CAPTCHAs, chat widgets, maps) as first-party legal liability under US ADA Title II/III and Section 508.
