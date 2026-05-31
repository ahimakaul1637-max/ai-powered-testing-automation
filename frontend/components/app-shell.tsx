"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  Bug,
  Camera,
  ClipboardList,
  Gauge,
  History,
  PlayCircle,
  Settings,
  Workflow
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Gauge },
  { href: "/generator", label: "AI Test Generator", icon: Bot },
  { href: "/runner", label: "Test Runner", icon: PlayCircle },
  { href: "/history", label: "Execution History", icon: History },
  { href: "/bugs", label: "Bug Reports", icon: Bug },
  { href: "/screenshots", label: "Screenshot Validation", icon: Camera },
  { href: "/workflows", label: "Workflow Logs", icon: Workflow },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-border bg-card p-4 lg:block">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 rounded-lg px-2 py-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white">
            <Activity className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold">AI TestOps</p>
            <p className="text-xs text-muted">Autonomous QA SaaS</p>
          </div>
        </Link>
        <nav className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (pathname === "/" && item.href === "/dashboard");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted transition hover:bg-background hover:text-foreground",
                  active && "bg-background text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur md:px-8">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted">AI-Powered Web & Mobile Testing Automation</p>
            <h1 className="text-lg font-semibold">Enterprise Test Orchestration</h1>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/runner" className="btn-primary">
              <PlayCircle className="h-4 w-4" />
              Run
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-4 md:p-8">
          {children}
        </motion.main>
      </div>
    </div>
  );
}
