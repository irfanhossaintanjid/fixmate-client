import { CircleCheck, CircleX, ClipboardList, Clock3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { AdminServiceCounts } from "@/types/admin-service";

const statItems = [
  {
    key: "totalServices",
    label: "Total Services",
    icon: ClipboardList,
    tone: "bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]",
  },
  {
    key: "pending",
    label: "Pending Review",
    icon: Clock3,
    tone: "bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
  },
  {
    key: "approved",
    label: "Approved",
    icon: CircleCheck,
    tone: "bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300",
  },
  {
    key: "rejected",
    label: "Rejected",
    icon: CircleX,
    tone: "bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300",
  },
] as const;

export function AdminServiceStats({ counts }: { counts: AdminServiceCounts }) {
  return (
    <section aria-label="Service approval counts" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {statItems.map(({ key, label, icon: Icon, tone }) => (
        <Card key={key} className="rounded-xl border border-border bg-card shadow-sm">
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">{counts[key]}</p>
            </div>
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="size-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
