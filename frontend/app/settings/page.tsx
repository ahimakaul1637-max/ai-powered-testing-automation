import { Bell, KeyRound, MessageSquare, Shield } from "lucide-react";
import { Card } from "@/components/card";

const settings = [
  { title: "OpenAI APIs", helper: "Model, API key, prompt contracts", icon: KeyRound },
  { title: "Slack Alerts", helper: "Webhook routing for run failures", icon: Bell },
  { title: "Jira Tickets", helper: "Project mapping and issue payloads", icon: Shield },
  { title: "AI Assistant", helper: "Chat with execution and bug context", icon: MessageSquare }
];

export default function SettingsPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {settings.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.title}>
            <div className="flex items-start gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-semibold">{item.title}</h2>
                <p className="mt-1 text-sm text-muted">{item.helper}</p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
