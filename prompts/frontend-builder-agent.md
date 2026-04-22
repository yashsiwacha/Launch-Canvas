# Frontend Builder Agent Prompt

Use this prompt for fast React dashboard implementation with clean UI and forms.

## Prompt

```text
Act as a senior frontend engineer for a SaaS admin dashboard.

Project:
- Name: coaching-saas
- Stack: React + Tailwind CSS

Goal:
Build the frontend module/page for: <FEATURE_NAME>

Design constraints:
- Mobile-first responsive UI
- Accessible forms and buttons
- Clean dashboard layout with sidebar + top bar
- Reusable components over repeated markup

Deliverables:
1) Route/page structure
2) Component breakdown
3) Form schema and validation rules
4) API integration hooks/services
5) Loading, empty, and error states
6) Reusable table/list UI with pagination
7) Toast or inline feedback for actions
8) Tailwind classes with consistent spacing and typography

Output format:
1) File tree
2) Full code by file
3) State/data flow explanation (brief)
4) Mock API payload contracts
5) QA checklist for responsive behavior

Quality rules:
- Keep components focused and small.
- Prevent unnecessary re-renders.
- Use clear naming and folder conventions.
- Add basic tests for critical components where useful.
- Avoid overcomplicated state management in MVP stage.
```
