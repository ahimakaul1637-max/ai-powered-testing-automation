import { Activity, Bug, Camera, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import { Card, StatCard } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { workflowEvents } from "@/lib/demo-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Runs" value="248" helper="+32 this week" icon={<Activity className="h-5 w-5" />} />
        <StatCard label="Pass Rate" value="91%" helper="Across all browsers" icon={<ShieldCheck className="h-5 w-5" />} />
        <StatCard label="Open Bugs" value="13" helper="4 high priority" icon={<Bug className="h-5 w-5" />} />
        <StatCard label="Screenshots" value="1,482" helper="Visual diff enabled" icon={<Camera className="h-5 w-5" />} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Execution Health</h2>
              <p className="text-sm text-muted">Pass/fail trend by workflow stage</p>
            </div>
            <StatusBadge value="passed" />
          </div>
          <div className="grid h-64 grid-cols-12 items-end gap-2">
            {[62, 78, 71, 88, 82, 91, 69, 94, 87, 96, 90, 93].map((height, index) => (
              <div key={index} className="flex h-full items-end rounded-md bg-background p-1">
                <div className="w-full rounded bg-primary" style={{ height: `${height}%` }} />
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-base font-semibold">Live Workflow Logs</h2>
          <div className="mt-4 space-y-3">
            {workflowEvents.map((event) => (
              <div key={event.message} className="flex gap-3 rounded-md border border-border p-3">
                {event.level === "warn" ? <XCircle className="mt-0.5 h-4 w-4 text-amber-500" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-500" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{event.message}</p>
                  <p className="text-xs text-muted">{event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
