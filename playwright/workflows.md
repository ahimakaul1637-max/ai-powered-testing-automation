# Playwright Workflow Strategy

The backend uses lightweight autonomous workflows instead of a traditional QA framework.

- Site adapters identify common e-commerce interactions.
- Self-healing locators try role, text, placeholder, CSS, and AI-provided hints.
- Mobile runs use Playwright device descriptors.
- Failures are converted into AI bug reports with logs and screenshot context.
