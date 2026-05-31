import { randomUUID } from "node:crypto";
import path from "node:path";
import { chromium, firefox, webkit, devices, type BrowserType, type Page } from "@playwright/test";
import type { BrowserName, ScreenshotRecord, TestRun, ViewportName, WorkflowLog } from "../types/domain.js";
import { aiService } from "../ai/aiService.js";
import { clickSelfHealing, fillSelfHealing } from "./selfHealing.js";

interface ExecuteInput {
  testCaseId?: string;
  targetSite: string;
  browser?: BrowserName;
  viewport?: ViewportName;
  objective?: string;
}

const browserMap: Record<BrowserName, BrowserType> = { chromium, firefox, webkit };

export class BrowserAutomationService {
  async execute(input: ExecuteInput): Promise<TestRun> {
    const start = Date.now();
    const runId = randomUUID();
    const logs: WorkflowLog[] = [];
    const screenshots: ScreenshotRecord[] = [];
    const browserName = input.browser ?? "chromium";
    const viewport = input.viewport ?? "desktop";
    const log = (level: WorkflowLog["level"], message: string, context: Record<string, unknown> = {}) => {
      logs.push({ id: randomUUID(), testRunId: runId, level, message, context, createdAt: new Date().toISOString() });
    };

    let status: TestRun["status"] = "passed";
    let aiSummary = "Autonomous test completed successfully.";
    const browser = await browserMap[browserName].launch({ headless: true });
    try {
      const context = await browser.newContext(viewport === "mobile" ? devices["iPhone 13"] : { viewport: { width: 1440, height: 1000 } });
      const page = await context.newPage();
      page.on("console", (message) => {
        if (message.type() === "error") log("warn", "Browser console error", { text: message.text() });
      });
      log("info", "Navigating to target site", { targetSite: input.targetSite, browserName, viewport });
      await page.goto(input.targetSite, { waitUntil: "domcontentloaded", timeout: 60000 });
      await this.runSiteFlow(page, input.targetSite, log);
      const screenshotPath = path.resolve(process.cwd(), "screenshots", `${runId}-final.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      screenshots.push({ id: randomUUID(), testRunId: runId, label: "final-state", url: page.url(), filePath: screenshotPath, metadata: { viewport }, createdAt: new Date().toISOString() });
      log("info", "Captured final screenshot", { screenshotPath });
      await context.close();
    } catch (error) {
      status = "failed";
      const failedStep = (error as Error).message;
      log("error", "Execution failed", { failedStep });
      const analysis = await aiService.analyzeFailure({ failedStep, logs, targetSite: input.targetSite });
      aiSummary = analysis.summary;
    } finally {
      await browser.close();
    }

    return {
      id: runId,
      testCaseId: input.testCaseId,
      status,
      targetSite: input.targetSite,
      browser: browserName,
      viewport,
      durationMs: Date.now() - start,
      aiSummary,
      logs,
      screenshots,
      createdAt: new Date().toISOString()
    };
  }

  private async runSiteFlow(page: Page, site: string, log: (level: WorkflowLog["level"], message: string, context?: Record<string, unknown>) => void) {
    if (site.includes("saucedemo.com")) return this.sauceDemo(page, log);
    if (site.includes("automationexercise.com")) return this.automationExercise(page, log);
    if (site.includes("demo.opencart.com")) return this.openCart(page, log);
    await page.getByRole("link").first().waitFor({ timeout: 8000 });
    log("info", "Generic page loaded and first link is visible");
  }

  private async sauceDemo(page: Page, log: (level: WorkflowLog["level"], message: string, context?: Record<string, unknown>) => void) {
    await fillSelfHealing(page, ["#user-name", "placeholder:Username", "[name='user-name']"], "standard_user", "username");
    await fillSelfHealing(page, ["#password", "placeholder:Password", "[name='password']"], "secret_sauce", "password");
    await clickSelfHealing(page, ["#login-button", "text:Login"], "Login");
    log("info", "Logged into SauceDemo");
    await clickSelfHealing(page, ["#add-to-cart-sauce-labs-backpack", "text:Add to cart", ".btn_inventory"], "Add to cart");
    await clickSelfHealing(page, [".shopping_cart_link", "text:Cart"], "Cart");
    await page.getByText(/Sauce Labs Backpack/i).waitFor({ timeout: 8000 });
    await clickSelfHealing(page, ["#checkout", "text:Checkout"], "Checkout");
    await fillSelfHealing(page, ["#first-name", "[name='firstName']"], "AI", "first name");
    await fillSelfHealing(page, ["#last-name", "[name='lastName']"], "Tester", "last name");
    await fillSelfHealing(page, ["#postal-code", "[name='postalCode']"], "10001", "postal code");
    await clickSelfHealing(page, ["#continue", "text:Continue"], "Continue");
    await page.getByText(/Total:/i).waitFor({ timeout: 8000 });
    log("info", "Validated SauceDemo checkout overview");
  }

  private async automationExercise(page: Page, log: (level: WorkflowLog["level"], message: string, context?: Record<string, unknown>) => void) {
    await clickSelfHealing(page, ["a[href='/products']", "text:Products"], "Products");
    await fillSelfHealing(page, ["#search_product", "placeholder:Search Product"], "dress", "product search");
    await clickSelfHealing(page, ["#submit_search", "text:Search"], "Search");
    await page.getByText(/Searched Products/i).waitFor({ timeout: 10000 });
    log("info", "Validated AutomationExercise search results");
  }

  private async openCart(page: Page, log: (level: WorkflowLog["level"], message: string, context?: Record<string, unknown>) => void) {
    await fillSelfHealing(page, ["input[name='search']", "placeholder:Search"], "MacBook", "search");
    await clickSelfHealing(page, ["button.btn.btn-light", "button[type='button']", "text:Search"], "Search");
    await page.getByText(/MacBook/i).first().waitFor({ timeout: 10000 });
    log("info", "Validated OpenCart product search");
  }
}

export const browserAutomationService = new BrowserAutomationService();
