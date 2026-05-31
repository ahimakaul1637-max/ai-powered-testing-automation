# API Documentation

Base URL: `http://localhost:4000`

## `POST /generate-test`

Request:

```json
{
  "objective": "Test checkout functionality",
  "targetSite": "https://www.saucedemo.com",
  "browser": "chromium",
  "viewport": "mobile"
}
```

Response includes `title`, `steps`, `validations`, `edgeCases`, and `expectedOutcomes`.

## `POST /execute-test`

Runs a Playwright workflow.

```json
{
  "targetSite": "https://www.saucedemo.com",
  "browser": "chromium",
  "viewport": "mobile",
  "objective": "Test checkout functionality"
}
```

## `POST /analyze-failure`

```json
{
  "failedStep": "Checkout button not visible",
  "targetSite": "https://automationexercise.com",
  "logs": []
}
```

## `POST /capture-screenshot`

```json
{
  "url": "https://www.saucedemo.com",
  "label": "baseline"
}
```

## `POST /compare-screenshots`

```json
{
  "baselinePath": "/app/backend/screenshots/baseline.png",
  "currentPath": "/app/backend/screenshots/current.png"
}
```

## `GET /reports`

Returns dashboard metrics, recent runs, bug reports, workflow logs, and notifications.

## `GET /history`

Returns execution history.

## `POST /send-alert`

```json
{
  "channel": "slack",
  "message": "AI test failed",
  "payload": {
    "runId": "RUN-123"
  }
}
```
