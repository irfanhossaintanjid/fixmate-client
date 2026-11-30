import { CalendarDays, CircleAlert, ClipboardList, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ServiceThumbnail } from "@/components/dashboard/ServiceThumbnail";
import { formatCurrency, formatDate } from "@/lib/dashboard/format";
import { BOOKING_STATUS_CONFIG } from "@/lib/dashboard/status";
import type { AdminBooking, AdminBookingStatus, AdminPaymentStatus } from "@/types/admin-booking";

function displayStatus(status: AdminBookingStatus) {
  const config = BOOKING_STATUS_CONFIG.find((item) => item.key === status);
  if (!config) {
    return <Badge variant="outline" className="border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Unknown</Badge>;
  }
  return <Badge variant="outline" className={config.badgeClass}>{config.label}</Badge>;
}

function displayPayment(status: AdminPaymentStatus) {
  if (status === "paid") {
    return <Badge variant="outline" className="border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">Paid</Badge>;
  }
  if (status === "unpaid") {
    return <Badge variant="outline" className="border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-200">Unpaid</Badge>;
  }
  return <span className="text-xs text-muted-foreground">—</span>;
}

function PersonCell({ name, email }: { name: string; email: string }) {
  return (
    <div className="min-w-0">
      <p className="max-w-40 truncate text-sm font-medium text-foreground">{name || "Not available"}</p>
      <p className="max-w-44 truncate text-xs text-muted-foreground" title={email}>{email || "Email not available"}</p>
    </div>
  );
}

export function AdminBookingsTable({
  bookings,
  totalBookings,
  isLoading,
  error,
  onRetry,
}: {
  bookings: AdminBooking[];
  totalBookings: number;
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}) {
  const isEmptyPlatform = !isLoading && !error && totalBookings === 0;

  return (
    <Table className="min-w-[1060px]">
      <TableHeader>
        <TableRow className="border-border bg-[#F8F7FC] hover:bg-[#F8F7FC] dark:bg-[#28233C] dark:hover:bg-[#28233C]">
          <TableHead className="w-[22%] px-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Service</TableHead>
          <TableHead className="w-[17%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Customer</TableHead>
          <TableHead className="w-[17%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Technician</TableHead>
          <TableHead className="w-[14%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Preferred Date</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Status</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Payment</TableHead>
          <TableHead className="px-5 text-right text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          Array.from({ length: 6 }, (_, index) => (
            <TableRow key={`booking-skeleton-${index}`}>
              <TableCell className="px-5 py-4"><div className="flex items-center gap-3"><span className="size-11 animate-pulse rounded-xl bg-muted" /><span className="h-4 w-36 animate-pulse rounded bg-muted" /></div></TableCell>
              <TableCell><span className="block h-4 w-28 animate-pulse rounded bg-muted" /><span className="mt-2 block h-3 w-36 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-4 w-28 animate-pulse rounded bg-muted" /><span className="mt-2 block h-3 w-36 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-4 w-24 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-5 w-20 animate-pulse rounded-full bg-muted" /></TableCell>
              <TableCell><span className="block h-5 w-16 animate-pulse rounded-full bg-muted" /></TableCell>
              <TableCell><span className="ml-auto block h-4 w-12 animate-pulse rounded bg-muted" /></TableCell>
            </TableRow>
          ))
        ) : error ? (
          <TableRow>
            <TableCell colSpan={7} className="h-56 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
                <p className="mt-3 font-semibold text-foreground">Bookings couldn’t be loaded</p>
                <p className="mt-1 text-sm text-muted-foreground">{error}</p>
                <Button variant="outline" onClick={onRetry} className="mt-4 min-h-10 rounded-lg"><RefreshCw aria-hidden="true" />Try Again</Button>
              </div>
            </TableCell>
          </TableRow>
        ) : bookings.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="h-56 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]"><ClipboardList className="size-5" aria-hidden="true" /></span>
                <p className="mt-3 font-semibold text-foreground">{isEmptyPlatform ? "No bookings yet" : "No bookings match this status"}</p>
                <p className="mt-1 text-sm text-muted-foreground">{isEmptyPlatform ? "Bookings will appear here when customers request a repair." : "Choose another status to see matching bookings."}</p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          bookings.map((booking) => (
            <TableRow key={booking.id} className="border-border">
              <TableCell className="max-w-[250px] px-5 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <ServiceThumbnail src={booking.serviceImage} alt={booking.serviceTitle || "Repair service"} className="size-11 rounded-xl" />
                  <p className="line-clamp-2 font-semibold text-foreground">{booking.serviceTitle || "Repair service"}</p>
                </div>
              </TableCell>
              <TableCell><PersonCell name={booking.customerName} email={booking.customerEmail} /></TableCell>
              <TableCell><PersonCell name={booking.technicianName} email={booking.technicianEmail} /></TableCell>
              <TableCell>
                <span className="inline-flex items-center gap-1.5 text-sm text-foreground">
                  <CalendarDays className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                  {booking.preferredDate ? formatDate(booking.preferredDate) : "Not set"}
                </span>
              </TableCell>
              <TableCell>{displayStatus(booking.status)}</TableCell>
              <TableCell>{displayPayment(booking.paymentStatus)}</TableCell>
              <TableCell className="px-5 text-right font-semibold tabular-nums text-foreground">
                {booking.amount === null ? "—" : formatCurrency(booking.amount)}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
