"use client";

import { useState } from "react";
import { Bot, Loader2, Sparkles } from "lucide-react";
import { Card } from "@/components/card";
import { api } from "@/lib/api";
import { sites } from "@/lib/demo-data";

export default function GeneratorPage() {
  const [objective, setObjective] = useState("Test checkout functionality");
  const [targetSite, setTargetSite] = useState(sites[0]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, string[]> | null>(null);

  async function submit() {
    setLoading(true);
    try {
      const data = await api<Record<string, string[]>>("/generate-test", {
        method: "POST",
        body: JSON.stringify({ objective, targetSite, viewport: "mobile", browser: "chromium" })
      });
      setResult(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <Card>
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-semibold">AI Test Case Generator</h2>
            <p className="text-sm text-muted">Generate autonomous steps, validations, and edge cases.</p>
          </div>
        </div>
        <label className="text-sm font-medium">Objective</label>
        <textarea className="input mt-2 min-h-32 resize-none" value={objective} onChange={(event) => setObjective(event.target.value)} />
        <label className="mt-4 block text-sm font-medium">Target Website</label>
        <select className="input mt-2" value={targetSite} onChange={(event) => setTargetSite(event.target.value)}>
          {sites.map((site) => <option key={site}>{site}</option>)}
        </select>
        <button className="btn-primary mt-5 w-full" onClick={submit} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          Generate Test
        </button>
      </Card>

      <Card>
        <h2 className="font-semibold">Generated Plan</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {(["steps", "validations", "edgeCases", "expectedOutcomes"] as const).map((key) => (
            <div key={key} className="rounded-lg border border-border p-4">
              <h3 className="mb-3 text-sm font-semibold capitalize">{key.replace(/([A-Z])/g, " $1")}</h3>
              <ul className="space-y-2 text-sm text-muted">
                {(result?.[key] ?? ["Generated output appears here after AI orchestration runs."]).map((item) => (
                  <li key={item} className="rounded-md bg-background p-2">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
