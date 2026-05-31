import { Card } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { bugRows } from "@/lib/demo-data";

export default function BugsPage() {
  return (
    <div className="space-y-4">
      {bugRows.map((bug) => (
        <Card key={bug.title}>
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h2 className="font-semibold">{bug.title}</h2>
              <p className="mt-2 text-sm text-muted">{bug.site} failure summarized by AI with reproduction steps and suggested fixes.</p>
            </div>
            <div className="flex gap-2">
              <StatusBadge value={bug.severity} />
              <StatusBadge value={bug.status} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
