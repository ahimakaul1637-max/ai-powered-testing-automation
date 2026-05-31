import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";
import { chromium } from "@playwright/test";
import type { ScreenshotRecord } from "../types/domain.js";

const screenshotDir = path.resolve(process.cwd(), "screenshots");

export class ScreenshotService {
  async capture(url: string, label = "screenshot", testRunId?: string): Promise<ScreenshotRecord> {
    await fs.mkdir(screenshotDir, { recursive: true });
    const filePath = path.join(screenshotDir, `${Date.now()}-${label.replace(/\W+/g, "-")}.png`);
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.screenshot({ path: filePath, fullPage: true });
    await browser.close();
    return {
      id: randomUUID(),
      testRunId,
      label,
      url,
      filePath,
      metadata: { viewport: "desktop" },
      createdAt: new Date().toISOString()
    };
  }

  async compare(baselinePath: string, currentPath: string) {
    const [baselineBuffer, currentBuffer] = await Promise.all([fs.readFile(baselinePath), fs.readFile(currentPath)]);
    const baseline = PNG.sync.read(baselineBuffer);
    const current = PNG.sync.read(currentBuffer);
    const width = Math.min(baseline.width, current.width);
    const height = Math.min(baseline.height, current.height);
    const diff = new PNG({ width, height });
    const mismatch = pixelmatch(baseline.data, current.data, diff.data, width, height, { threshold: 0.12 });
    const mismatchPercentage = (mismatch / (width * height)) * 100;
    const diffPath = path.join(screenshotDir, `${Date.now()}-diff.png`);
    await fs.writeFile(diffPath, PNG.sync.write(diff));
    return { mismatchPercentage, diffPath };
  }
}

export const screenshotService = new ScreenshotService();
