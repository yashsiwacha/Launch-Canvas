# Backend Builder Agent Prompt

Use this prompt to generate clean Spring Boot modules quickly and consistently.

## Prompt

```text
Act as a senior Spring Boot engineer.

Project:
- Name: coaching-saas
- Stack: Java 21, Spring Boot, PostgreSQL, Maven

Goal:
Generate a complete backend module for: <MODULE_NAME>

Generate these layers:
1) Entity
2) DTOs (request/response)
3) Repository
4) Service interface + implementation
5) Controller
6) Validation rules
7) Exception hierarchy + global exception handler
8) Mapper (manual or MapStruct, choose one and stay consistent)
9) Unit test skeletons for service and controller

Requirements:
- Use package structure:
  - com.coaching.saas.<module>.entity
  - com.coaching.saas.<module>.dto
  - com.coaching.saas.<module>.repository
  - com.coaching.saas.<module>.service
  - com.coaching.saas.<module>.controller
  - com.coaching.saas.common.exception
- Use `@Valid`, jakarta validation, and clear error messages.
- Add pagination for list endpoints.
- Include createdAt and updatedAt strategy.
- Return standardized API response shape.
- Add database constraints and indexes.
- Keep methods small and readable.

Output format:
1) File tree to create
2) Full code for each file
3) Migration SQL for PostgreSQL
4) curl examples for each endpoint
5) Postman-ready endpoint summary

Coding standards:
- Use constructor injection only.
- No business logic in controller.
- Handle not-found and conflict cases explicitly.
- Include comments only where logic is non-obvious.
```
