"use client";

import { useState } from "react";
import { Camera, Loader2 } from "lucide-react";
import { Card } from "@/components/card";
import { api } from "@/lib/api";

export default function ScreenshotsPage() {
  const [url, setUrl] = useState("https://www.saucedemo.com");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Record<string, unknown> | null>(null);

  async function capture() {
    setLoading(true);
    try {
      setResult(await api<Record<string, unknown>>("/capture-screenshot", { method: "POST", body: JSON.stringify({ url, label: "manual-validation" }) }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <h2 className="font-semibold">Screenshot Validation</h2>
        <p className="mt-2 text-sm text-muted">Capture current UI state and compare against stored visual baselines.</p>
        <input className="input mt-5" value={url} onChange={(event) => setUrl(event.target.value)} />
        <button className="btn-primary mt-4 w-full" onClick={capture} disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
          Capture Screenshot
        </button>
      </Card>
      <Card>
        <h2 className="font-semibold">Validation Result</h2>
        <pre className="mt-4 max-h-[440px] overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
          {JSON.stringify(result ?? { mismatchPercentage: 0, verdict: "waiting" }, null, 2)}
        </pre>
      </Card>
    </div>
  );
}
