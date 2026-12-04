import { CalendarDays } from "lucide-react";
import { BookingActions } from "@/components/dashboard/BookingActions";
import { ServiceThumbnail } from "@/components/dashboard/ServiceThumbnail";
import { BookingServiceDetailsButton, PaymentState, Price, TechnicianName } from "@/components/dashboard/customer/BookingCard";
import { StatusBadge } from "@/components/ui/status-badge";
import { formatDate } from "@/lib/dashboard/format";
import type { Booking } from "@/lib/dashboard/types";
import { BookingTimeline } from "@/components/dashboard/customer/BookingTimeline";

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
  return (
    <section className="hidden overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:block" aria-label="My bookings table">
      <div className="overflow-x-auto px-3 pt-3">
        <div role="table" aria-label="Repair bookings" className="min-w-[67.5rem]">
          <div role="rowgroup">
            <div role="row" className="grid grid-cols-[27fr_14fr_12fr_10fr_10fr_9fr_18fr] items-center rounded-lg bg-[#F8F4FF] text-sm font-medium text-foreground dark:bg-[#3B3355]">
              <div role="columnheader" className="px-4 py-3">Service</div>
              <div role="columnheader" className="px-3 py-3">Technician</div>
              <div role="columnheader" className="px-3 py-3">Preferred Date</div>
              <div role="columnheader" className="px-3 py-3">Price</div>
              <div role="columnheader" className="px-3 py-3">Status</div>
              <div role="columnheader" className="px-3 py-3">Payment</div>
              <div role="columnheader" className="px-3 py-3 text-right">Action</div>
            </div>
          </div>
          <div role="rowgroup" className="space-y-3 py-3">
            {bookings.map((booking) => <BookingRow key={booking._id} booking={booking} />)}
          </div>
        </div>
      </div>
      <p className="border-t border-border bg-muted/20 px-4 py-3 text-xs text-muted-foreground">Showing {bookings.length} {bookings.length === 1 ? "booking" : "bookings"}</p>
    </section>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const title = booking.serviceTitle || "Repair service";
  const categoryLine = `${booking.category || "Category unavailable"} • #${booking._id.slice(-6).toUpperCase()}`;
  return (
    <article role="row" className="grid grid-cols-[27fr_14fr_12fr_10fr_10fr_9fr_18fr] items-center overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div role="cell" className="min-w-0 px-4 py-3"><div className="flex min-w-0 items-center gap-3"><ServiceThumbnail src={booking.serviceImage} alt={title} className="size-10 rounded-xl" /><div className="min-w-0"><p className="truncate text-sm font-semibold text-foreground" title={title}>{title}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{categoryLine}</p><BookingServiceDetailsButton serviceId={booking.serviceId} title={title} /></div></div></div>
      <div role="cell" className="min-w-0 px-3 py-3"><TechnicianName name={booking.technicianName} /></div>
      <div role="cell" className="min-w-0 px-3 py-3"><span className="flex items-center gap-1.5 whitespace-normal text-sm text-foreground"><CalendarDays className="size-3.5 shrink-0 text-primary" aria-hidden="true" />{formatDate(booking.preferredDate)}</span></div>
      <div role="cell" className="min-w-0 px-3 py-3"><Price booking={booking} /></div>
      <div role="cell" className="min-w-0 px-3 py-3"><StatusBadge status={booking.status} /></div>
      <div role="cell" className="min-w-0 px-3 py-3"><PaymentState booking={booking} /></div>
      <div role="cell" className="min-w-0 px-3 py-3 text-right"><BookingActions booking={booking} /></div>
      <div role="cell" aria-colspan={7} className="col-span-7 border-t border-border bg-muted/10 p-3"><BookingTimeline booking={booking} /></div>
    </article>
  );
}
