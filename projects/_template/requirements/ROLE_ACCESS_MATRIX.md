# Role Access Matrix

> **Project:** `<app-name>`  
> **Rule:** Document exact permissions per role before writing authorization or negative tests.

| Module / Action | Admin | Supervisor / Manager | Standard User | Guest / Unauthenticated |
| :--- | :--- | :--- | :--- | :--- |
| **View Public Pages** | Allowed | Allowed | Allowed | Allowed |
| **Create / Edit Own** | Allowed | Allowed | Allowed | Blocked (`401`) |
| **Approve / Override** | Allowed | Team scope | Blocked (`403`) | Blocked (`401`) |
