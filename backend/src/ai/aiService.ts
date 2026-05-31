import { randomUUID } from "node:crypto";
import type { BrowserName, GeneratedTest, Severity, ViewportName } from "../types/domain.js";
import { extractJson, getOpenAiClient } from "./openaiClient.js";

interface GenerateInput {
  objective: string;
  targetSite?: string;
  browser?: BrowserName;
  viewport?: ViewportName;
}

interface FailureInput {
  failedStep?: string;
  logs?: unknown[];
  screenshotContext?: string;
  targetSite?: string;
}

export class AiService {
  async generateTest(input: GenerateInput): Promise<GeneratedTest> {
    const fallback = this.fallbackTest(input);
    const client = getOpenAiClient();
    if (!client) return fallback;

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You generate concise JSON test plans for AI browser automation. Return title, steps, validations, edgeCases, expectedOutcomes arrays."
        },
        {
          role: "user",
          content: JSON.stringify(input)
        }
      ]
    });

    const parsed = extractJson<Partial<GeneratedTest>>(response.choices[0]?.message.content ?? "", fallback);
    return { ...fallback, ...parsed, id: fallback.id, createdAt: fallback.createdAt };
  }

  async analyzeFailure(input: FailureInput) {
    const fallback = {
      title: `Failure while validating ${input.targetSite ?? "e-commerce flow"}`,
      severity: "high" as Severity,
      summary: `Automation failed at "${input.failedStep ?? "unknown step"}". The issue likely involves a missing element, changed selector, or blocked checkout flow.`,
      reproductionSteps: ["Open target site", "Run generated checkout flow", `Observe failure at ${input.failedStep ?? "recorded step"}`],
      suggestedFixes: ["Verify target element visibility", "Add resilient role/text selector", "Check cart and checkout state transitions"]
    };
    const client = getOpenAiClient();
    if (!client) return fallback;

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "Return JSON: title, severity(low|medium|high|critical), summary, reproductionSteps, suggestedFixes." },
        { role: "user", content: JSON.stringify(input) }
      ]
    });

    return extractJson(response.choices[0]?.message.content ?? "", fallback);
  }

  async validateVisual(input: { mismatchPercentage: number; baseline?: string; current?: string }) {
    const verdict = input.mismatchPercentage > 3 ? "review" : "passed";
    return {
      verdict,
      risk: input.mismatchPercentage > 10 ? "high" : input.mismatchPercentage > 3 ? "medium" : "low",
      observations: [`Visual mismatch measured at ${input.mismatchPercentage.toFixed(2)}%.`],
      recommendations: verdict === "passed" ? ["Keep baseline unchanged"] : ["Review layout, typography, and responsive spacing changes"]
    };
  }

  private fallbackTest(input: GenerateInput): GeneratedTest {
    return {
      id: randomUUID(),
      title: input.objective || "AI generated checkout functionality test",
      prompt: input.objective,
      targetSite: input.targetSite ?? "https://www.saucedemo.com",
      browser: input.browser ?? "chromium",
      viewport: input.viewport ?? "desktop",
      steps: [
        "Open the target e-commerce website",
        "Authenticate or dismiss onboarding when required",
        "Search or select a visible product",
        "Add the product to cart",
        "Open the cart and validate item name, quantity, and price",
        "Proceed through checkout with safe demo data",
        "Validate confirmation or expected payment handoff"
      ],
      validations: [
        "Primary navigation and product controls are visible",
        "Cart badge updates after add-to-cart",
        "Cart total equals product subtotal plus displayed tax or shipping",
        "Checkout button remains enabled only when required fields are complete",
        "No blocking console or network failures are observed"
      ],
      edgeCases: [
        "Mobile viewport with sticky headers",
        "Out-of-stock or unavailable product state",
        "Slow-loading product images",
        "Changed button text or selector drift"
      ],
      expectedOutcomes: [
        "A product can be added to cart",
        "Checkout can be reached without UI breakage",
        "Screenshots and logs are captured",
        "Failures produce an actionable AI bug report"
      ],
      createdAt: new Date().toISOString()
    };
  }
}

export const aiService = new AiService();
