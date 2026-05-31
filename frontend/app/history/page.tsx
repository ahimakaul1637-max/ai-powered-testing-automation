import { Card } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";

const rows = [
  { id: "RUN-248", site: "SauceDemo", browser: "chromium", viewport: "mobile", status: "passed", duration: "18.3s" },
  { id: "RUN-247", site: "OpenCart", browser: "webkit", viewport: "desktop", status: "failed", duration: "24.1s" },
  { id: "RUN-246", site: "AutomationExercise", browser: "firefox", viewport: "tablet", status: "passed", duration: "31.8s" }
];

export default function HistoryPage() {
  return (
    <Card>
      <h2 className="font-semibold">Execution History</h2>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="text-xs uppercase text-muted">
            <tr>
              {["Run", "Site", "Browser", "Viewport", "Status", "Duration"].map((head) => <th key={head} className="border-b border-border py-3">{head}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border last:border-0">
                <td className="py-4 font-medium">{row.id}</td>
                <td>{row.site}</td>
                <td>{row.browser}</td>
                <td>{row.viewport}</td>
                <td><StatusBadge value={row.status} /></td>
                <td>{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
