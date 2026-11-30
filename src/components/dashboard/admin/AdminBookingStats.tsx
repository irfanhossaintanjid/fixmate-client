import { CalendarCheck2, ClipboardList, Clock3, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { AdminBookingCounts } from "@/types/admin-booking";

const statItems = [
  {
    key: "all",
    label: "Total Bookings",
    icon: ClipboardList,
    tone: "bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]",
  },
  {
    key: "requested",
    label: "Requested",
    icon: Clock3,
    tone: "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300",
  },
  {
    key: "in-progress",
    label: "In Progress",
    icon: Wrench,
    tone: "bg-orange-50 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
  },
  {
    key: "completed",
    label: "Completed",
    icon: CalendarCheck2,
    tone: "bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300",
  },
] as const;

export function AdminBookingStats({ counts }: { counts: AdminBookingCounts }) {
  return (
    <section aria-label="Booking summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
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
