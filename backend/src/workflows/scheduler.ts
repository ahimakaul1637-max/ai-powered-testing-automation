export interface ScheduledWorkflow {
  id: string;
  name: string;
  cron: string;
  targetSite: string;
  browser: "chromium" | "firefox" | "webkit";
  viewport: "desktop" | "mobile" | "tablet";
  enabled: boolean;
}

export const scheduledWorkflows: ScheduledWorkflow[] = [
  {
    id: "checkout-smoke-6h",
    name: "Checkout smoke test every 6 hours",
    cron: "0 */6 * * *",
    targetSite: "https://www.saucedemo.com",
    browser: "chromium",
    viewport: "mobile",
    enabled: true
  }
];
