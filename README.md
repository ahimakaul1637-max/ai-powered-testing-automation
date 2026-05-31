# AI-Powered Web & Mobile Testing Automation

Modern SaaS-style platform for autonomous e-commerce testing using Next.js 15, React, TypeScript, Tailwind CSS, Node.js, Playwright, OpenAI APIs, PostgreSQL/Supabase-compatible SQL, Docker, and n8n-compatible workflow definitions.

## What It Does

- Generates AI test cases from natural language prompts.
- Executes autonomous Playwright flows against demo e-commerce sites.
- Supports Chromium, Firefox, WebKit, desktop and mobile viewports.
- Captures screenshots and compares visual diffs.
- Performs AI-assisted UI, cart, checkout, and failure validation.
- Self-heals failed selectors with fallback locators.
- Creates AI bug reports with severity, reproduction steps, and suggested fixes.
- Shows dashboard, execution history, workflow logs, alerts, screenshots, settings, and reports.
- Includes Slack, Jira, and email notification service adapters.

## Supported Demo Sites

- `https://www.saucedemo.com`
- `https://automationexercise.com`
- `https://demo.opencart.com`

## Project Structure

```text
/frontend     Next.js 15 SaaS UI
/backend      Express REST API, AI orchestration, Playwright execution
/services     Service architecture notes
/ai           Prompt contracts and AI behavior notes
/playwright   Workflow definitions and automation notes
/database     PostgreSQL schema and seed data
/workflows    n8n-compatible workflow JSON
/docker       Dockerfiles
```

## Quick Start

Use Node.js `20.19.0` or newer.

```bash
npm install
npx playwright install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:3000`  
Backend: `http://localhost:4000`

Without `OPENAI_API_KEY`, the backend returns deterministic AI-shaped fallback output so the app remains demoable.

## Docker

```bash
cp .env.example .env
docker compose up --build
```

## API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/generate-test` | Generate steps, validations, edge cases, expected outcomes |
| `POST` | `/execute-test` | Run an autonomous Playwright workflow |
| `POST` | `/analyze-failure` | Generate AI bug summary, severity, fixes |
| `POST` | `/capture-screenshot` | Capture a screenshot for a target URL |
| `GET` | `/reports` | Return dashboard metrics and bug reports |
| `GET` | `/history` | Return execution history |
| `POST` | `/send-alert` | Send Slack/Jira/email alerts |

## Database

Run `database/schema.sql` against PostgreSQL or Supabase SQL editor. It creates:

- `users`
- `test_cases`
- `test_runs`
- `bug_reports`
- `screenshots`
- `workflow_logs`
- `notifications`

## Production Notes

- Replace fallback in-memory repository with the PostgreSQL repository layer.
- Store screenshots in S3/Supabase Storage for distributed workers.
- Run Playwright workers in isolated containers.
- Use n8n or a queue such as BullMQ for scheduled workflows.
- Protect endpoints with auth middleware before exposing publicly.
