import { randomUUID } from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import { aiService } from "../ai/aiService.js";
import { repository } from "../database/repository.js";
import { browserAutomationService } from "../playwright/browserAutomationService.js";
import { notificationService } from "../services/notificationService.js";
import { screenshotService } from "../services/screenshotService.js";

export const apiRouter = Router();

const browserSchema = z.enum(["chromium", "firefox", "webkit"]).default("chromium");
const viewportSchema = z.enum(["desktop", "mobile", "tablet"]).default("desktop");

apiRouter.get("/health", (_req, res) => res.json({ ok: true, service: "ai-testing-backend" }));

apiRouter.post("/generate-test", async (req, res, next) => {
  try {
    const body = z.object({
      objective: z.string().min(3),
      targetSite: z.string().url().optional(),
      browser: browserSchema.optional(),
      viewport: viewportSchema.optional()
    }).parse(req.body);
    const test = await aiService.generateTest(body);
    repository.saveTestCase(test);
    res.json(test);
  } catch (error) {
    next(error);
  }
});

apiRouter.post("/execute-test", async (req, res, next) => {
  try {
    const body = z.object({
      testCaseId: z.string().optional(),
      targetSite: z.string().url().default("https://www.saucedemo.com"),
      browser: browserSchema.optional(),
      viewport: viewportSchema.optional(),
      objective: z.string().optional()
    }).parse(req.body);
    const run = await browserAutomationService.execute(body);
    repository.saveRun(run);
    if (run.status === "failed") {
      const analysis = await aiService.analyzeFailure({ failedStep: run.aiSummary, logs: run.logs, targetSite: run.targetSite });
      repository.saveBug({
        id: randomUUID(),
        testRunId: run.id,
        title: analysis.title,
        severity: analysis.severity,
        summary: analysis.summary,
        reproductionSteps: analysis.reproductionSteps,
        suggestedFixes: analysis.suggestedFixes,
        status: "open",
        createdAt: new Date().toISOString()
      });
    }
    res.json(run);
  } catch (error) {
    next(error);
  }
});

apiRouter.post("/analyze-failure", async (req, res, next) => {
  try {
    const analysis = await aiService.analyzeFailure(req.body);
    res.json(analysis);
  } catch (error) {
    next(error);
  }
});

apiRouter.post("/capture-screenshot", async (req, res, next) => {
  try {
    const body = z.object({ url: z.string().url(), label: z.string().optional(), testRunId: z.string().optional() }).parse(req.body);
    const screenshot = await screenshotService.capture(body.url, body.label, body.testRunId);
    repository.saveScreenshot(screenshot);
    res.json(screenshot);
  } catch (error) {
    next(error);
  }
});

apiRouter.post("/compare-screenshots", async (req, res, next) => {
  try {
    const body = z.object({ baselinePath: z.string(), currentPath: z.string() }).parse(req.body);
    const comparison = await screenshotService.compare(body.baselinePath, body.currentPath);
    const ai = await aiService.validateVisual(comparison);
    res.json({ ...comparison, ai });
  } catch (error) {
    next(error);
  }
});

apiRouter.get("/reports", (_req, res) => res.json(repository.reports()));
apiRouter.get("/history", (_req, res) => res.json(repository.testRuns));

apiRouter.post("/send-alert", async (req, res, next) => {
  try {
    const body = z.object({
      channel: z.enum(["slack", "jira", "email"]),
      message: z.string(),
      recipient: z.string().optional(),
      payload: z.record(z.unknown()).optional()
    }).parse(req.body);
    const notification = await notificationService.send(body);
    repository.saveNotification(notification);
    res.json(notification);
  } catch (error) {
    next(error);
  }
});
