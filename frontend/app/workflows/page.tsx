import { Card } from "@/components/card";
import { workflowEvents } from "@/lib/demo-data";

export default function WorkflowsPage() {
  return (
    <Card>
      <h2 className="font-semibold">Workflow Logs</h2>
      <div className="mt-5 space-y-3">
        {workflowEvents.concat(workflowEvents).map((event, index) => (
          <div key={`${event.message}-${index}`} className="grid gap-2 rounded-md border border-border p-3 md:grid-cols-[90px_100px_1fr]">
            <span className="text-sm text-muted">{event.time}</span>
            <span className="text-sm font-medium uppercase">{event.level}</span>
            <span className="text-sm">{event.message}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
