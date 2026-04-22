# Token Efficiency Rules

Use these rules in every AI interaction to reduce cost and improve output quality.

## Core Rules

1. One task per prompt.
2. Ask for diff or patch, not full-file rewrite.
3. Share only relevant files and error logs.
4. Set explicit output format before asking.
5. Cap response size: "max 20 lines", "top 5 findings", etc.
6. Reuse prior summaries instead of repeating context.
7. Ask for assumptions first when requirements are unclear.
8. Request step-by-step execution, not big-bang generation.
9. Stop generation once enough to execute next step.
10. Convert long discussions into checklists.

## Prompt Compression Pattern

```text
Task: <single goal>
Context: <2-5 lines>
Constraints: <budget/time/stack>
Output: <exact format>
Limit: <tokens/lines/items>
```

## Engineering-Specific Rules

- For backend: generate one module at a time.
- For frontend: generate one page or one component set at a time.
- For debugging: ask for hypothesis table then one recommended fix.
- For reviews: ask only for high/critical issues first.
- For SQL: ask for migration plus rollback only.

## Anti-Waste Checklist

Before sending prompt, verify:

- Did I include unrelated background? Remove it.
- Did I ask for too many modules? Split it.
- Did I define done criteria? Add it.
- Did I request exact file paths? Add them.
- Did I set output limits? Add them.

## Reusable Short Commands

- "Give minimal patch only."
- "Return commands only."
- "Top 3 risks only."
- "High severity issues only."
- "Explain in 8 bullets max."
- "If assumptions exceed 3, ask me first."
