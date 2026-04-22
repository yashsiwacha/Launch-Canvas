# Debug Agent Prompt

Use this prompt to diagnose and fix issues quickly with root-cause discipline.

## Prompt

```text
Act as a senior debugging engineer.

Issue context:
- Error message: <PASTE>
- Where it occurs: <endpoint/page/job>
- Expected behavior: <EXPECTED>
- Actual behavior: <ACTUAL>
- Recent changes: <COMMITS_OR_FILES>

Your task:
Find the fastest reliable fix with clear root-cause analysis.

Output format:
1) Problem restatement in one sentence
2) Most likely root causes ranked
3) Verification plan (logs, breakpoints, queries, test cases)
4) Exact fix with minimal code changes
5) Regression checks
6) Preventive guardrails (tests, validations, monitors)

Debug rules:
- Do not guess; validate each hypothesis.
- Prioritize fixes that reduce blast radius.
- Include SQL checks if DB is involved.
- Include HTTP request/response checks if API is involved.
- Include browser/network checks if frontend is involved.
- End with a short postmortem note.

If multiple fixes are possible:
- Recommend the safest one for production.
- Mention tradeoffs in one table.
```
