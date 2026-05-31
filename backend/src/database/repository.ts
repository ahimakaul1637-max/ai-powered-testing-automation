import { randomUUID } from "node:crypto";
import type { BugReport, GeneratedTest, NotificationRecord, ScreenshotRecord, TestRun, WorkflowLog } from "../types/domain.js";

const now = () => new Date().toISOString();

class MemoryRepository {
  testCases: GeneratedTest[] = [];
  testRuns: TestRun[] = [];
  bugReports: BugReport[] = [];
  screenshots: ScreenshotRecord[] = [];
  workflowLogs: WorkflowLog[] = [];
  notifications: NotificationRecord[] = [];

  constructor() {
    const runId = randomUUID();
    this.workflowLogs.push({
      id: randomUUID(),
      testRunId: runId,
      level: "info",
      message: "Seeded demo workflow completed checkout validation",
      context: { site: "saucedemo", browser: "chromium" },
      createdAt: now()
    });
    this.testRuns.push({
      id: runId,
      status: "passed",
      targetSite: "https://www.saucedemo.com",
      browser: "chromium",
      viewport: "mobile",
      durationMs: 18342,
      aiSummary: "Checkout smoke test passed with matching cart total and visible confirmation message.",
      logs: this.workflowLogs,
      screenshots: [],
      createdAt: now()
    });
    this.bugReports.push({
      id: randomUUID(),
      testRunId: runId,
      title: "Demo issue: checkout button latency",
      severity: "medium",
      summary: "The checkout button required a retry in mobile viewport, indicating a possible delayed hydration or overlay issue.",
      reproductionSteps: ["Open mobile viewport", "Add item to cart", "Tap Checkout", "Observe first tap delay"],
      suggestedFixes: ["Check mobile overlay stacking", "Add loading state after cart navigation"],
      status: "open",
      createdAt: now()
    });
  }

  saveTestCase(testCase: GeneratedTest) {
    this.testCases.unshift(testCase);
    return testCase;
  }

  saveRun(run: TestRun) {
    this.testRuns.unshift(run);
    this.workflowLogs.unshift(...run.logs);
    this.screenshots.unshift(...run.screenshots);
    return run;
  }

  saveBug(report: BugReport) {
    this.bugReports.unshift(report);
    return report;
  }

  saveScreenshot(screenshot: ScreenshotRecord) {
    this.screenshots.unshift(screenshot);
    return screenshot;
  }

  saveNotification(notification: NotificationRecord) {
    this.notifications.unshift(notification);
    return notification;
  }

  reports() {
    const total = this.testRuns.length;
    const passed = this.testRuns.filter((run) => run.status === "passed").length;
    const failed = this.testRuns.filter((run) => run.status === "failed").length;
    return {
      metrics: {
        totalRuns: total,
        passRate: total ? Math.round((passed / total) * 100) : 0,
        passed,
        failed,
        openBugs: this.bugReports.filter((bug) => bug.status === "open").length,
        screenshots: this.screenshots.length
      },
      runs: this.testRuns.slice(0, 10),
      bugs: this.bugReports.slice(0, 10),
      logs: this.workflowLogs.slice(0, 20),
      notifications: this.notifications.slice(0, 10)
    };
  }
}

export const repository = new MemoryRepository();
