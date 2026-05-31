export const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      "content-type": "application/json",
      ...(init?.headers ?? {})
    },
    cache: "no-store"
  });
  if (!response.ok) throw new Error(await response.text());
  return response.json() as Promise<T>;
}

export interface ReportsResponse {
  metrics: {
    totalRuns: number;
    passRate: number;
    passed: number;
    failed: number;
    openBugs: number;
    screenshots: number;
  };
  runs: Array<Record<string, unknown>>;
  bugs: Array<Record<string, unknown>>;
  logs: Array<Record<string, unknown>>;
  notifications: Array<Record<string, unknown>>;
}
