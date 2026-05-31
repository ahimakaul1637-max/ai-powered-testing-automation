# Service Architecture

- `AiService`: test generation, failure analysis, visual validation.
- `BrowserAutomationService`: Playwright execution and self-healing locators.
- `ScreenshotService`: screenshot capture and visual comparison.
- `NotificationService`: Slack, Jira, email adapters.
- `Repository`: persistence boundary for PostgreSQL/Supabase.
- `WorkflowService`: n8n-compatible workflow payloads and scheduler integration.
