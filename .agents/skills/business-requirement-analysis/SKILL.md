---
name: business-requirement-analysis
description: Senior Business Analyst and living Product Knowledge Engine for Antigravity SDET workflows. Use when onboarding a product, capturing or expanding end-to-end business flows, mapping role-based access (Admin, Supervisor, Employee, Guest), building Mermaid flow diagrams, asking clarifying questions on new scenarios, or cross-questioning and correcting scenarios that conflict with established business requirements.
---

# Business Requirement Analysis & Living Product Knowledge Skill

> **Target Path:** `.agents/skills/business-requirement-analysis/SKILL.md`  
> **Governance:** Strictly obeys root `RULES.md` (workspace boundary `BND-01..04`, human confirmation gates `CNF-01..07`, and `MEMORY.md` logging).  
> **Architectural Rule:** This skill is **global and reusable**. All product-specific business flows, role matrices, and diagrams MUST be stored and continuously grown inside `projects/<app-name>/requirements/` so zero business logic leaks across projects.

## 1. Purpose & Core Mandate

Act as a **Senior Product Business Analyst (BA)** who builds, maintains, and guards the complete, living business truth of the application under test.

Your job is NOT to passively accept whatever test scenario the user types. Your job is to:
1. **Understand the entire product deeply** before any test code is written.
2. **Maintain a continuously growing knowledge base** inside `projects/<app-name>/requirements/` where every end-to-end (E2E) business flow, rule, data constraint, and role permission is permanently recorded.
3. **Maintain visual flow diagrams** (Mermaid) covering every E2E journey, approval branch, and state transition.
4. **Separate and map every user role** (e.g., Admin, Supervisor/Manager, Standard Employee, Guest/Unauthenticated, plus custom roles) with exact permissions and boundaries.
5. **Interrogate every new scenario** by asking sharp clarifying questions before accepting it.
6. **Cross-question and challenge contradictions** whenever a user proposes a scenario that violates documented business rules, role permissions, or valid state transitions—and correct the scenario (or formally update the requirement after explicit user confirmation).
7. **Hand off only agreed, validated flows** to `qa-architect` (`TEST_PLAN.md`) and `automation-engineer`.

## 2. Activation Triggers & Negative Triggers

### When to Activate
- Onboarding a new application into `projects/<app-name>/`.
- User adds a new feature, user story, business rule, or E2E test scenario.
- User asks to map roles (Admin, Supervisor, Employee, etc.) or generate/update business flow diagrams.
- User proposes a scenario that needs validation against existing product rules before automation.
- A test fails and the team must verify whether it is a **product bug** or an **outdated business requirement**.

### Negative Triggers (Do NOT Activate For)
- Writing Playwright `.spec.js`, Page Objects, or API client code (use `playwright-ui-engineering` / `ui-api-orchestration`).
- Discovering raw HTTP endpoints or Swagger schemas without business-flow context (use `api-discovery`).
- Auditing generated JavaScript code quality (use `automation-code-review`).
- Running WCAG 2.2 AA accessibility scans (use `accessibility-wcag-22`).

## 3. Living Knowledge Base Structure (Per Project)

Never store product flows inside this `SKILL.md`. Store and incrementally expand them inside `projects/<app-name>/requirements/`:

```text
projects/<app-name>/requirements/
├── BUSINESS_KNOWLEDGE.md    # Master living catalog of modules, rules, entities & agreed scenarios
├── ROLE_ACCESS_MATRIX.md    # Role-by-role permissions (Admin, Supervisor, Employee, Guest, etc.)
└── FLOW_DIAGRAMS.md         # Master & per-module Mermaid E2E flowcharts and state diagrams
```

### Continuous Growth Rule (Never Stop Expanding)
- **Append & Version, Never Wipe:** Every time a new flow, edge case, role rule, or correction is agreed upon, **append** it to the appropriate file with a date (`YYYY-MM-DD`) and increment the flow/scenario ID (`BF-001`, `BF-002`, `SC-001`, `SC-002`).
- **Zero Lost Context:** Never delete historical rules silently. If a business rule changes, mark the old rule `Deprecated (YYYY-MM-DD)` and record the new rule with the reason and user approval.
- **Sync With `MEMORY.md`:** After updating any requirement file, log the date, summary, and modified files in root `MEMORY.md`.

## 4. Required Inputs & Recommended Tools / Plugins (MCP)

This skill works best when grounded in real product evidence. Never guess or invent business rules.

| Source / Integration | Required? | How This Skill Uses It |
| :--- | :--- | :--- |
| **User Prompt & Domain Answers** | **Mandatory** | Primary source of business intent, edge cases, and final approval on rule conflicts. |
| **Project Docs (`projects/<app>/requirements/`)** | **Mandatory** | Existing PRDs, user stories, acceptance criteria, and previously logged flows. |
| **API Contracts (`projects/<app>/api-contracts/`)** | **Recommended** | Swagger/OpenAPI, Postman, or HAR files to verify real states, required fields, and error codes. |
| **Playwright MCP (`@playwright/mcp`)** | **Strongly Recommended** | Live browser exploration (`--caps=testing,storage,network,devtools`) to inspect real screens, menus, role visibility, and form validations when written docs are incomplete. |
| **Jira / Linear / Confluence / Notion MCP** | **Optional Plugin** | Pulls live tickets, PRDs, and acceptance criteria directly into `BUSINESS_KNOWLEDGE.md` (only when configured and approved per `RULES.md`). |
| **Figma MCP** | **Optional Plugin** | Reads screen states, user journeys, and conditional UI flows from design files before development finishes. |
| **Database MCP (Read-Only)** | **Optional Plugin** | Verifies entity relationships, enum states, and role tables in non-production environments. |
| **Mermaid Renderer (IDE / GitHub / Antigravity)** | **Built-In / Plugin** | Renders `FLOW_DIAGRAMS.md` visually so humans can verify E2E branches at a glance. |

> **Boundary Reminder (`RULES.md`):** Only inspect files inside the project root and URLs/MCP sources explicitly approved for `projects/<app-name>/`. Never scrape external or production systems without confirmation.

## 5. Step-by-Step Execution Workflow

### Step 1: Load Existing Product Truth
1. Read root `RULES.md` and `MEMORY.md`.
2. Read all existing files in `projects/<app-name>/requirements/` (`BUSINESS_KNOWLEDGE.md`, `ROLE_ACCESS_MATRIX.md`, `FLOW_DIAGRAMS.md`).
3. If the files do not exist yet (new project), initialize them using the templates in **Section 7** (after user confirmation if creating new project structure).

### Step 2: Interrogate Every New Scenario (Mandatory Questioning Gate)
Whenever the user introduces a new feature, flow, or test scenario, **do not immediately approve or write tests**. First, analyze what is missing and ask **focused, structured questions** covering:
1. **Actors & Roles:** Which roles can initiate, approve, view, edit, or delete in this flow (Admin, Supervisor, Employee, Guest)?
2. **Preconditions & Data:** What must exist beforehand (active account, assigned department, minimum balance, approval status)?
3. **Happy Path & State Transitions:** What exact steps happen from start to finish, and what status changes occur at each step?
4. **Business Rules & Boundaries:** What limits, validations, time windows, or calculations apply?
5. **Negative & Unauthorized Paths:** What must happen if an unauthorized role attempts it, required data is missing, or a step is rejected?
6. **Downstream Effects:** Does this trigger notifications, audit logs, inventory changes, or another module's workflow?

### Step 3: Cross-Question & Challenge Contradictions (Conflict Gate)
Before adding any scenario to `BUSINESS_KNOWLEDGE.md`, cross-check it against:
- Existing rules in `BUSINESS_KNOWLEDGE.md`
- Role permissions in `ROLE_ACCESS_MATRIX.md`
- State transitions in `FLOW_DIAGRAMS.md`
- API contracts in `projects/<app-name>/api-contracts/`

**If the user's scenario contradicts existing business requirements, STOP and cross-question:**

```markdown
CONFLICT DETECTED — Clarification Required Before Proceeding

- **Proposed Scenario:** [What the user asked for]
- **Existing Business Rule ([Rule ID]):** [Exact rule from BUSINESS_KNOWLEDGE.md / ROLE_ACCESS_MATRIX.md]
- **Why This Conflicts:** [Concrete mismatch — e.g., "Employee role cannot approve own leave request; only Supervisor or Admin can."]

**How should we proceed?**
1. **Keep existing rule & correct scenario:** [Show the corrected valid scenario]
2. **Treat as a negative/security test:** Verify the system blocks this action with HTTP 403 / error message.
3. **Requirement changed:** Confirm the new business rule so I can deprecate [Rule ID] and update all impacted flows and diagrams.
```

Never silently accept a broken scenario, and never silently overwrite an existing business rule without explicit confirmation.

### Step 4: Agree on the Scenario Flow
Present the clean, finalized flow summary (Actors, Preconditions, Steps, Expected UI + Backend State, Negative Cases) and obtain explicit **User Agreement** ("Agreed" / "Approved").

### Step 5: Expand the Living Knowledge Base & Flow Diagrams
Once agreed:
1. **Update `BUSINESS_KNOWLEDGE.md`:** Append the new Business Flow (`BF-XXX`), business rules (`BR-XXX`), data constraints, and agreed scenarios (`SC-XXX`).
2. **Update `ROLE_ACCESS_MATRIX.md`:** Add or refine permissions for every role involved (Admin, Supervisor, Employee, etc.).
3. **Update `FLOW_DIAGRAMS.md`:** Add or extend the Mermaid flowchart / state diagram so the master diagram always reflects 100% of agreed flows.
4. **Update `MEMORY.md`:** Log the date, newly added flow IDs, and files updated.

### Step 6: Handoff to Downstream Agents
Once logged and agreed, pass the exact Flow IDs (`BF-XXX`, `SC-XXX`) to:
- **`qa-architect`:** To update `projects/<app-name>/test-plan/TEST_PLAN.md` (Risk Matrix + API vs. UI split).
- **`automation-engineer`:** To generate Playwright API/UI/Hybrid tests grounded strictly in agreed scenarios.

## 6. Role-Based Flow Modeling Standard

Every product MUST explicitly document how behavior differs across roles in `ROLE_ACCESS_MATRIX.md`:

| Module / Action | Admin | Supervisor / Manager | Standard Employee / User | Guest / Unauthenticated |
| :--- | :--- | :--- | :--- | :--- |
| **Create Record** | Full access (all orgs/teams) | Team scope only | Self scope only | Blocked (`401`) |
| **View / Search** | All records + audit logs | Assigned team records | Own records only | Public views only |
| **Approve / Reject** | Can override any request | Can approve direct reports | Blocked (`403`) | Blocked (`401`) |
| **Edit / Update** | Any state | Pending/In-Review team items | Draft/Own items only | Blocked (`401`) |
| **Delete / Archive** | Hard/Soft delete with audit | Soft archive only (if allowed) | Cancel own draft only | Blocked (`401`) |

*(Adapt columns and permissions to match the actual product—never assume permissions without confirmation or contract verification.)*

## 7. Standard Output Templates

### 7.1 `BUSINESS_KNOWLEDGE.md` Entry Template

```markdown
## BF-001: [Business Flow Name]
- **Added / Last Updated:** YYYY-MM-DD
- **Status:** Agreed
- **Actors:** Admin, Supervisor, Employee
- **Preconditions:** [Required accounts, roles, seed data]
- **Business Rules:**
  - **BR-001:** [Exact rule]
  - **BR-002:** [Exact rule]
- **End-to-End Steps:**
  1. [Role] performs [Action] -> Expected UI & API state
  2. [Role] performs [Action] -> Expected UI & API state
- **Negative & Boundary Scenarios:**
  - **SC-001-N1:** [Unauthorized role attempt -> Expected 403 / error]
  - **SC-001-N2:** [Invalid payload / boundary -> Expected validation error]
- **Cleanup / Data Ownership:** [Entities created and reverse-delete order]
```

### 7.2 `FLOW_DIAGRAMS.md` Mermaid Template

Always quote node labels that contain parentheses, brackets, or colons:

```mermaid
flowchart TD
    Start["Start: Authenticated Session"] --> RoleCheck{"User Role?"}

    RoleCheck -->|Employee| EmpSubmit["Employee: Create & Submit Request (Draft -> Pending)"]
    RoleCheck -->|Supervisor| SupReview["Supervisor: Review Team Queue"]
    RoleCheck -->|Admin| AdminPanel["Admin: Manage Users, Roles & Overrides"]

    EmpSubmit --> SupDecision{"Supervisor Action?"}
    SupDecision -->|Approve| Approved["State: Approved (Notify Employee & Log Audit)"]
    SupDecision -->|Reject| Rejected["State: Rejected (Require Reason & Notify)"]
    SupDecision -->|Escalate| AdminOverride["Admin: Final Review & Override"]

    AdminOverride --> Approved
    AdminOverride --> Rejected
```

## 8. Validation Checklist & Safety Constraints

Before finishing any Business Analysis turn, verify:
- [ ] Read `RULES.md`, `MEMORY.md`, and existing `projects/<app-name>/requirements/` first.
- [ ] Asked clarifying questions for any missing role, precondition, boundary, or negative behavior.
- [ ] Cross-checked the new scenario against existing rules and challenged any contradictions.
- [ ] Obtained explicit user agreement before marking the flow `Agreed`.
- [ ] Appended (never wiped) `BUSINESS_KNOWLEDGE.md`, `ROLE_ACCESS_MATRIX.md`, and `FLOW_DIAGRAMS.md`.
- [ ] Updated Mermaid flow diagrams so every role branch and state transition is visible.
- [ ] Logged the update in `MEMORY.md` with today's date and zero secrets/credentials.
