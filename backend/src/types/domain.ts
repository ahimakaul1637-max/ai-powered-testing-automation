export type BrowserName = "chromium" | "firefox" | "webkit";
export type ViewportName = "desktop" | "mobile" | "tablet";
export type RunStatus = "passed" | "failed" | "running";
export type Severity = "low" | "medium" | "high" | "critical";

export interface GeneratedTest {
  id: string;
  title: string;
  prompt: string;
  targetSite: string;
  browser: BrowserName;
  viewport: ViewportName;
  steps: string[];
  validations: string[];
  edgeCases: string[];
  expectedOutcomes: string[];
  createdAt: string;
}

export interface TestRun {
  id: string;
  testCaseId?: string;
  status: RunStatus;
  targetSite: string;
  browser: BrowserName;
  viewport: ViewportName;
  durationMs: number;
  aiSummary: string;
  logs: WorkflowLog[];
  screenshots: ScreenshotRecord[];
  createdAt: string;
}

export interface BugReport {
  id: string;
  testRunId?: string;
  title: string;
  severity: Severity;
  summary: string;
  reproductionSteps: string[];
  suggestedFixes: string[];
  status: "open" | "triaged" | "resolved";
  createdAt: string;
}

export interface ScreenshotRecord {
  id: string;
  testRunId?: string;
  label: string;
  url: string;
  filePath: string;
  mismatchPercentage?: number;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface WorkflowLog {
  id: string;
  testRunId?: string;
  level: "info" | "warn" | "error";
  message: string;
  context: Record<string, unknown>;
  createdAt: string;
}

export interface NotificationRecord {
  id: string;
  testRunId?: string;
  channel: "slack" | "jira" | "email";
  recipient?: string;
  status: "sent" | "skipped" | "failed";
  payload: Record<string, unknown>;
  createdAt: string;
}
