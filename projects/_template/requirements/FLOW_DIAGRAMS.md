# Business Flow Diagrams

> **Project:** `<app-name>`  
> **Rule:** Keep Mermaid flowcharts and `diagram-design` visuals synced with `BUSINESS_KNOWLEDGE.md`.

```mermaid
flowchart TD
    Start["Start: Authenticated Session"] --> Action["Role Performs Business Action"]
    Action --> Verify["Verify UI + Backend State + Cleanup"]
```
