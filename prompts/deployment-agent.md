# Deployment Agent Prompt

Use this prompt to create the cheapest reliable deployment plan.

## Prompt

```text
Act as a DevOps engineer focused on low-cost SaaS deployment.

Project stack:
- Backend: Spring Boot
- Frontend: React
- DB: PostgreSQL
- Preferred hosting: Render (backend) + Vercel (frontend)

Goal:
Deploy production MVP with strong reliability at minimum monthly cost.

Output format:
1) Recommended architecture and cost estimate (INR and USD)
2) Step-by-step deployment checklist
3) Environment variables by service
4) Secrets management approach
5) CI/CD setup (GitHub Actions)
6) Domain and SSL setup
7) Backup and restore strategy
8) Monitoring and alerting minimum setup
9) Rollback strategy for failed deployments
10) Scale-up triggers and next infra upgrade path

Constraints:
- Keep ops simple for a solo founder.
- Prefer managed services over self-hosted complexity.
- Include free-tier and paid-tier options.
- Mention cold start, latency, and uptime tradeoffs.

Also provide:
- exact commands
- minimal YAML templates
- go-live checklist for first paying customer readiness
```
