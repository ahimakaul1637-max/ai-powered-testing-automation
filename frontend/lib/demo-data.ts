export const sites = [
  "https://www.saucedemo.com",
  "https://automationexercise.com",
  "https://demo.opencart.com"
];

export const workflowEvents = [
  { level: "info", message: "AI generated checkout test case", time: "09:12" },
  { level: "info", message: "Chromium mobile worker started", time: "09:13" },
  { level: "warn", message: "Primary checkout selector failed; self-healing fallback succeeded", time: "09:14" },
  { level: "info", message: "Screenshot comparison completed at 1.8% mismatch", time: "09:15" }
];

export const bugRows = [
  { title: "Mobile checkout CTA hidden under sticky footer", severity: "high", status: "open", site: "AutomationExercise" },
  { title: "Cart total changes after quantity update", severity: "critical", status: "triaged", site: "OpenCart" },
  { title: "Product image lazy load shifts layout", severity: "medium", status: "open", site: "SauceDemo" }
];
