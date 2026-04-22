# AI Prompt Operating System

This folder contains reusable agent prompts for building `coaching-saas` with speed, clarity, and low token cost.

## How to Use in VS Code Copilot

1. Open `coaching-saas` in VS Code.
2. Open Copilot Chat.
3. Open one prompt file from this folder.
4. Copy only the section you need for the current task.
5. Add your exact context: feature name, constraints, deadline, and current files.
6. Ask Copilot to produce output in checklists and small diffs.
7. Execute one small step at a time, then run tests, then move to next step.

## Recommended Workflow

1. Start with `founder-agent.md` to choose the highest revenue impact task.
2. Use `architect-agent.md` before writing any major module.
3. Build backend with `backend-builder-agent.md`.
4. Build UI with `frontend-builder-agent.md`.
5. Run `reviewer-agent.md` before merge.
6. If blocked, run `debug-agent.md`.
7. Use `learning-agent.md` after every meaningful feature.
8. Use `deployment-agent.md` when preparing launch.
9. Use `sales-agent.md` weekly for distribution and pipeline.

## Output Rules for All Agents

- Prefer practical output over theory.
- Always include assumptions and risks.
- Keep output short, structured, and implementation-ready.
- Return copy-paste commands when possible.
- Suggest cheapest valid path unless told otherwise.
- Default to India-first GTM assumptions.

## Context Template to Add Before Any Prompt

```text
Project: coaching-saas
Stage: MVP / Beta / Live
Current Goal: <one measurable goal>
Deadline: <date>
Constraints: <budget, team size, stack limits>
Current Files: <list files>
Definition of Done: <specific result>
```

## Token Discipline

- Ask for one module at a time.
- Ask for diffs, not full rewrites.
- Avoid repeating project background.
- Reuse summaries from previous outputs.
- Stop generation once enough information is available.
