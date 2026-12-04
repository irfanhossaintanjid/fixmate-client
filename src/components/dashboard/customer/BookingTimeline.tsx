import { Check, Circle, Clock3 } from "lucide-react";
import type { Booking, BookingHistoryEvent } from "@/lib/dashboard/types";

const stages = [
  { id: "requested", label: "Requested" },
  { id: "accepted", label: "Accepted" },
  { id: "in-progress", label: "In Progress" },
  { id: "completed", label: "Completed" },
  { id: "paid", label: "Paid" },
] as const;

function dateLabel(event?: BookingHistoryEvent, fallback?: string) {
  const value = event?.changedAt || fallback;
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short" }).format(date);
}

export function BookingTimeline({ booking }: { booking: Booking }) {
  const history = booking.statusHistory || [];
  const current = booking.paymentStatus === "paid" ? "paid" : booking.status;
  const currentIndex = stages.findIndex((stage) => stage.id === current);
  const terminal = current === "rejected" || current === "cancelled";
  const progressIndex = terminal
    ? Math.max(0, ...history.map((event) => stages.findIndex((stage) => stage.id === event.status)).filter((index) => index >= 0))
    : Math.max(0, currentIndex);
  const eventByStatus = new Map(history.map((event) => [event.status, event]));

  return (
    <div className="rounded-xl border border-border bg-muted/20 px-3 py-3" aria-label="Repair status timeline">
      <div className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold text-foreground"><Clock3 className="size-3.5 text-primary" aria-hidden="true" />Repair timeline</div>
      <ol className="grid grid-cols-5 gap-1">
        {stages.map((stage, index) => {
          const reached = index <= progressIndex;
          const event = eventByStatus.get(stage.id);
          const fallback = stage.id === "requested" ? booking.createdAt : stage.id === "paid" ? booking.paidAt : undefined;
          const date = dateLabel(event, fallback);
          return (
            <li key={stage.id} className="relative min-w-0 text-center">
              {index < stages.length - 1 ? <span aria-hidden="true" className={`absolute left-1/2 top-[9px] h-0.5 w-full ${index < progressIndex ? "bg-primary" : "bg-border"}`} /> : null}
              <span className={`relative z-10 mx-auto flex size-5 items-center justify-center rounded-full ${reached ? "bg-primary text-primary-foreground" : "border border-border bg-card text-muted-foreground"}`}>
                {reached ? <Check className="size-3" aria-hidden="true" /> : <Circle className="size-2.5" aria-hidden="true" />}
              </span>
              <span className={`mt-1.5 block truncate text-[9px] font-medium sm:text-[10px] ${reached ? "text-foreground" : "text-muted-foreground"}`}>{stage.label}</span>
              {date ? <span className="mt-0.5 block text-[9px] text-muted-foreground">{date}</span> : null}
            </li>
          );
        })}
      </ol>
      {terminal ? <p className="mt-2 border-t border-border pt-2 text-xs font-medium capitalize text-muted-foreground">Request {current}</p> : null}
    </div>
  );
}
