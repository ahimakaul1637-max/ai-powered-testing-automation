"use client";

import { useState } from "react";
import { Loader2, PlayCircle } from "lucide-react";
import { Card } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { sites } from "@/lib/demo-data";

export default function RunnerPage() {
  const [targetSite, setTargetSite] = useState(sites[0]);
  const [browser, setBrowser] = useState("chromium");
  const [viewport, setViewport] = useState("mobile");
  const [loading, setLoading] = useState(false);
  const [run, setRun] = useState<Record<string, unknown> | null>(null);

  async function runTest() {
    setLoading(true);
    try {
      setRun(await api<Record<string, unknown>>("/execute-test", { method: "POST", body: JSON.stringify({ targetSite, browser, viewport }) }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <Card>
        <h2 className="font-semibold">Autonomous Browser Testing</h2>
        <div className="mt-5 space-y-4">
          <select className="input" value={targetSite} onChange={(event) => setTargetSite(event.target.value)}>
            {sites.map((site) => <option key={site}>{site}</option>)}
          </select>
          <div className="grid grid-cols-3 gap-2">
            {["chromium", "firefox", "webkit"].map((item) => (
              <button key={item} className={browser === item ? "btn-primary" : "btn-secondary"} onClick={() => setBrowser(item)}>{item}</button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["desktop", "tablet", "mobile"].map((item) => (
              <button key={item} className={viewport === item ? "btn-primary" : "btn-secondary"} onClick={() => setViewport(item)}>{item}</button>
            ))}
          </div>
          <button className="btn-primary w-full" onClick={runTest} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlayCircle className="h-4 w-4" />}
            Execute Test
          </button>
        </div>
      </Card>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold">Run Output</h2>
          {run?.status ? <StatusBadge value={String(run.status)} /> : null}
        </div>
        <pre className="max-h-[520px] overflow-auto rounded-lg bg-slate-950 p-4 text-xs text-slate-100">
          {JSON.stringify(run ?? { state: "Ready to execute Playwright workflow" }, null, 2)}
        </pre>
      </Card>
    </div>
  );
}
