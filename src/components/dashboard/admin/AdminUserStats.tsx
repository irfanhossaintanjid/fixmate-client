import { ShieldCheck, UserRound, Users, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { AdminUserCounts } from "@/types/admin-user";

const statItems = [
  {
    key: "totalUsers",
    label: "Total Users",
    icon: Users,
    tone: "bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]",
  },
  {
    key: "customers",
    label: "Customers",
    icon: UserRound,
    tone: "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300",
  },
  {
    key: "technicians",
    label: "Technicians",
    icon: Wrench,
    tone: "bg-orange-50 text-orange-700 dark:bg-orange-950/60 dark:text-orange-300",
  },
  {
    key: "admins",
    label: "Admins",
    icon: ShieldCheck,
    tone: "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
  },
] as const;

export function AdminUserStats({ counts }: { counts: AdminUserCounts }) {
  return (
    <section
      aria-label="User account counts"
      className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
    >
      {statItems.map(({ key, label, icon: Icon, tone }) => (
        <Card
          key={key}
          className="rounded-xl border border-border bg-card shadow-sm"
        >
          <CardContent className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {label}
              </p>
              <p className="mt-1 text-2xl font-bold tabular-nums text-foreground">
                {counts[key]}
              </p>
            </div>
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
            >
              <Icon className="size-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
