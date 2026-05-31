import type { Page } from "@playwright/test";

export async function clickSelfHealing(page: Page, candidates: string[], label: string) {
  const errors: string[] = [];
  for (const candidate of candidates) {
    try {
      const locator = candidate.startsWith("role:")
        ? page.getByRole(candidate.split(":")[1] as never, { name: new RegExp(label, "i") })
        : candidate.startsWith("text:")
          ? page.getByText(new RegExp(candidate.replace("text:", ""), "i")).first()
          : page.locator(candidate).first();
      await locator.waitFor({ state: "visible", timeout: 2500 });
      await locator.click();
      return { healed: candidate !== candidates[0], selector: candidate };
    } catch (error) {
      errors.push(`${candidate}: ${(error as Error).message.split("\n")[0]}`);
    }
  }
  throw new Error(`Unable to click ${label}. Attempts: ${errors.join(" | ")}`);
}

export async function fillSelfHealing(page: Page, candidates: string[], value: string, label: string) {
  for (const candidate of candidates) {
    try {
      const locator = candidate.startsWith("placeholder:")
        ? page.getByPlaceholder(new RegExp(candidate.replace("placeholder:", ""), "i")).first()
        : page.locator(candidate).first();
      await locator.waitFor({ state: "visible", timeout: 2500 });
      await locator.fill(value);
      return { selector: candidate };
    } catch {
      continue;
    }
  }
  throw new Error(`Unable to fill ${label}`);
}
