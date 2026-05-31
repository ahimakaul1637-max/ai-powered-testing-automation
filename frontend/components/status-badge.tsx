import { cn } from "@/lib/utils";

const tones: Record<string, string> = {
  passed: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300",
  failed: "bg-red-500/10 text-red-600 dark:text-red-300",
  open: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  triaged: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
  high: "bg-orange-500/10 text-orange-700 dark:text-orange-300",
  critical: "bg-red-500/10 text-red-600 dark:text-red-300",
  medium: "bg-blue-500/10 text-blue-700 dark:text-blue-300",
  low: "bg-slate-500/10 text-slate-600 dark:text-slate-300"
};

export function StatusBadge({ value }: { value: string }) {
  return <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium capitalize", tones[value] ?? tones.low)}>{value}</span>;
}
