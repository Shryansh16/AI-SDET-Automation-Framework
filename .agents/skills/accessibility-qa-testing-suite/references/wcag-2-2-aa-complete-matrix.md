# WCAG 2.2 Level AA Complete Matrix & AT Sign-Off Reference

> **Standards Covered:** 55 official WCAG 2.2 Level A & AA criteria (`4.1.1 Parsing` obsolete in WCAG 2.2), WCAG §5.2 conformance requirements, US ADA Title II/III, Section 508 / VPAT, and Assistive Technology verification.  
> **Automation Honesty Note:** `automated` / `partial` reflects Playwright + `@axe-core/playwright` + keyboard/reflow checks (`framework/accessibility/`); `manual` items require human + screen-reader verification.

---

## 1. All 55 WCAG 2.2 Level A & AA Success Criteria

| SC | Criterion Name | Level | Since | Priority | Playwright Automation | `axe-core` Mapped |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1.1.1` | Non-text Content | A | 2.0 | `P0` | `partial` | Yes |
| `1.2.1` | Audio-only and Video-only (Prerecorded) | A | 2.0 | `P3` | `manual` | No |
| `1.2.2` | Captions (Prerecorded) | A | 2.0 | `P3` | `manual` | No |
| `1.2.3` | Audio Description or Media Alternative (Prerecorded) | A | 2.0 | `P3` | `manual` | No |
| `1.2.4` | Captions (Live) | AA | 2.0 | `P3` | `manual` | No |
| `1.2.5` | Audio Description (Prerecorded) | AA | 2.0 | `P3` | `manual` | No |
| `1.3.1` | Info and Relationships | A | 2.0 | `P0` | `partial` | Yes |
| `1.3.2` | Meaningful Sequence | A | 2.0 | `P2` | `manual` | No |
| `1.3.3` | Sensory Characteristics | A | 2.0 | `P2` | `manual` | No |
| `1.3.4` | Orientation | AA | 2.1 | `P1` | `partial` | No |
| `1.3.5` | Identify Input Purpose | AA | 2.1 | `P2` | `partial` | Yes |
| `1.4.1` | Use of Color | A | 2.0 | `P1` | `partial` | Yes |
| `1.4.2` | Audio Control | A | 2.0 | `P0` | `manual` | No |
| `1.4.3` | Contrast (Minimum) | AA | 2.0 | `P0` | `partial` | Yes |
| `1.4.4` | Resize Text | AA | 2.0 | `P1` | `partial` | Yes |
| `1.4.5` | Images of Text | AA | 2.0 | `P2` | `manual` | No |
| `1.4.10` | Reflow | AA | 2.1 | `P1` | `automated` | No |
| `1.4.11` | Non-text Contrast | AA | 2.1 | `P1` | `manual` | No |
| `1.4.12` | Text Spacing | AA | 2.1 | `P2` | `partial` | Yes |
| `1.4.13` | Content on Hover or Focus | AA | 2.1 | `P2` | `partial` | No |
| `2.1.1` | Keyboard | A | 2.0 | `P0` | `partial` | Yes |
| `2.1.2` | No Keyboard Trap | A | 2.0 | `P0` | `automated` | No |
| `2.1.4` | Character Key Shortcuts | A | 2.1 | `P3` | `manual` | No |
| `2.2.1` | Timing Adjustable | A | 2.0 | `P2` | `manual` | Yes |
| `2.2.2` | Pause, Stop, Hide | A | 2.0 | `P0` | `partial` | Yes |
| `2.3.1` | Three Flashes or Below Threshold | A | 2.0 | `P0` | `manual` | No |
| `2.4.1` | Bypass Blocks | A | 2.0 | `P1` | `automated` | Yes |
| `2.4.2` | Page Titled | A | 2.0 | `P1` | `partial` | Yes |
| `2.4.3` | Focus Order | A | 2.0 | `P1` | `partial` | No |
| `2.4.4` | Link Purpose (In Context) | A | 2.0 | `P2` | `partial` | Yes |
| `2.4.5` | Multiple Ways | AA | 2.0 | `P2` | `manual` | No |
| `2.4.6` | Headings and Labels | AA | 2.0 | `P2` | `manual` | No |
| `2.4.7` | Focus Visible | AA | 2.0 | `P0` | `automated` | No |
| `2.4.11` | Focus Not Obscured (Minimum) | AA | 2.2 | `P1` | `automated` | No |
| `2.5.1` | Pointer Gestures | A | 2.1 | `P2` | `manual` | No |
| `2.5.2` | Pointer Cancellation | A | 2.1 | `P2` | `manual` | No |
| `2.5.3` | Label in Name | A | 2.1 | `P2` | `partial` | Yes |
| `2.5.4` | Motion Actuation | A | 2.1 | `P3` | `manual` | No |
| `2.5.7` | Dragging Movements | AA | 2.2 | `P2` | `manual` | No |
| `2.5.8` | Target Size (Minimum) | AA | 2.2 | `P1` | `automated` | Yes |
| `3.1.1` | Language of Page | A | 2.0 | `P2` | `automated` | Yes |
| `3.1.2` | Language of Parts | AA | 2.0 | `P3` | `partial` | Yes |
| `3.2.1` | On Focus | A | 2.0 | `P2` | `partial` | No |
| `3.2.2` | On Input | A | 2.0 | `P2` | `manual` | No |
| `3.2.3` | Consistent Navigation | AA | 2.0 | `P2` | `automated` | No |
| `3.2.4` | Consistent Identification | AA | 2.0 | `P2` | `manual` | No |
| `3.2.6` | Consistent Help | A | 2.2 | `P2` | `automated` | No |
| `3.3.1` | Error Identification | A | 2.0 | `P0` | `partial` | No |
| `3.3.2` | Labels or Instructions | A | 2.0 | `P0` | `partial` | Yes |
| `3.3.3` | Error Suggestion | AA | 2.0 | `P2` | `partial` | No |
| `3.3.4` | Error Prevention (Legal, Financial, Data) | AA | 2.0 | `P2` | `manual` | No |
| `3.3.7` | Redundant Entry | A | 2.2 | `P2` | `manual` | No |
| `3.3.8` | Accessible Authentication (Minimum) | AA | 2.2 | `P0` | `manual` | No |
| `4.1.2` | Name, Role, Value | A | 2.0 | `P0` | `partial` | Yes |
| `4.1.3` | Status Messages | AA | 2.1 | `P0` | `partial` | No |

---

## 2. WCAG §5.2 & US Legal Compliance Rules (12 Rules)

| ID | Mandate / Requirement | Verification Focus |
| :--- | :--- | :--- |
| `LEG-01` | WCAG §5.2.1 Conformance Level | Full WCAG 2.2 Level A & AA conformance on target flows |
| `LEG-02` | WCAG §5.2.2 Full Pages | Entire rendered page conforms (not partial regions) |
| `LEG-03` | WCAG §5.2.3 Complete Processes | Every step of multi-step workflows (login → exam → submit) conforms |
| `LEG-04` | WCAG §5.2.4 Accessibility-Supported Only | Rely only on accessibility-supported HTML/ARIA/AT patterns |
| `LEG-05` | WCAG §5.2.5 Non-Interference | No audio autoplay, keyboard traps, flashing, or unpausable motion anywhere |
| `LEG-06` | ADA Title II (28 C.F.R. Part 35) | Public sector / educational institutions meet WCAG 2.1/2.2 AA |
| `LEG-07` | ADA Title III (28 C.F.R. Part 36) | Commercial SaaS & public accommodations provide equal digital access |
| `LEG-08` | Section 508 / VPAT / ACR | Per-SC pass/fail/partial/manual evidence supports VPAT reporting |
| `LEG-09` | Third-Party Embed Liability | Payment, CAPTCHA, chat, and map iframes audited as first-party scope |
| `LEG-10` | Downloadable PDF / Document Access | Generated or downloadable PDFs are tagged PDF/UA compliant |
| `LEG-11` | Accessibility Statement & Support | Published statement + monitored contact channel for assistive help |
| `LEG-12` | No JS Overlay Widgets | Never rely on third-party JS overlay widgets as compliance fixes |

---

## 3. 10-Environment Assistive Technology & Device Sign-Off Matrix

| # | Environment | Browser / Tool | Primary Focus |
| :--- | :--- | :--- | :--- |
| `1` | Windows 11 + NVDA | Chrome / Firefox | Landmarks, headings, forms, live regions, tables |
| `2` | Windows 11 + JAWS | Chrome / Edge | Complex widgets, virtual cursor, dialogs, error announcements |
| `3` | macOS + VoiceOver | Safari | Rotor navigation, Option+Tab, ARIA state changes |
| `4` | Keyboard-Only (Desktop) | Chrome / Firefox / Edge | Tab order, `2.1.1` reachability, `2.1.2` no-trap, `2.4.7`/`2.4.11` focus |
| `5` | 200% & 400% Zoom / 320px Reflow | Desktop Chrome | `1.4.4` text resize, `1.4.10` no horizontal scroll, `1.4.12` spacing |
| `6` | Light / Dark / Forced Colors | Edge / Windows High Contrast | `1.4.3` text contrast, `1.4.11` non-text contrast, focus rings |
| `7` | iOS + VoiceOver + Dynamic Type | iPhone Safari | Touch explore, rotor, `44x44pt` targets, pinch zoom |
| `8` | iOS + External Keyboard | iPadOS / iOS Safari | Full keyboard access & visible focus on mobile Safari |
| `9` | Android + TalkBack + A11y Scanner | Chrome + 200% Font Scale | `48x48dp` targets, swipe order, TalkBack announcements |
| `10` | Speech / Motor Control | Voice Control (macOS/iOS) & Voice Access (Android) | `2.5.3` Label in Name voice activation |
