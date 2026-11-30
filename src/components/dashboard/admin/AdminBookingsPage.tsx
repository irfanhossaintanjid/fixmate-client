"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ClipboardList } from "lucide-react";
import { AdminBookingStats } from "@/components/dashboard/admin/AdminBookingStats";
import { AdminBookingsTable } from "@/components/dashboard/admin/AdminBookingsTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { BookingStatus } from "@/lib/dashboard/types";
import type { AdminBookingStatusFilter, AdminBookingsPageData } from "@/types/admin-booking";

const statusTabs: {
  value: AdminBookingStatusFilter;
  label: string;
  countKey: "all" | BookingStatus;
}[] = [
  { value: "all", label: "All", countKey: "all" },
  { value: "requested", label: "Requested", countKey: "requested" },
  { value: "accepted", label: "Accepted", countKey: "accepted" },
  { value: "in-progress", label: "In Progress", countKey: "in-progress" },
  { value: "completed", label: "Completed", countKey: "completed" },
  { value: "rejected", label: "Rejected", countKey: "rejected" },
  { value: "cancelled", label: "Cancelled", countKey: "cancelled" },
];

async function readErrorMessage(response: Response) {
  try {
    const body = await response.json() as { message?: unknown };
    if (typeof body.message === "string") return body.message;
  } catch {
    // Use a safe fallback for non-JSON responses.
  }
  return "Please try again.";
}

async function requestBookings(status: AdminBookingStatusFilter, page: number, signal?: AbortSignal) {
  const query = new URLSearchParams({ status, page: String(page), limit: "10" });
  const response = await fetch(`/api/dashboard/admin/bookings?${query.toString()}`, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  return await response.json() as AdminBookingsPageData;
}

export function AdminBookingsPage({ initialData }: { initialData: AdminBookingsPageData }) {
  const [data, setData] = useState(initialData);
  const [status, setStatus] = useState<AdminBookingStatusFilter>("all");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const firstLoad = useRef(true);

  const loadBookings = useCallback(async (statusValue: AdminBookingStatusFilter, pageValue: number, signal?: AbortSignal) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result = await requestBookings(statusValue, pageValue, signal);
      if (signal?.aborted) return;
      if (pageValue > result.totalPages) {
        setPage(result.totalPages);
      } else {
        setData(result);
      }
    } catch (error) {
      if (!signal?.aborted) setLoadError(error instanceof Error ? error.message : "Please try again.");
    } finally {
      if (!signal?.aborted) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }
    const controller = new AbortController();
    void loadBookings(status, page, controller.signal);
    return () => controller.abort();
  }, [loadBookings, page, status]);

  function selectStatus(nextStatus: AdminBookingStatusFilter) {
    if (nextStatus === status) return;
    setStatus(nextStatus);
    setPage(1);
  }

  const showingStart = data.total === 0 ? 0 : (page - 1) * data.limit + 1;
  const showingEnd = Math.min(page * data.limit, data.total);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <header className="space-y-2">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-[#F0ECFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
          <ClipboardList className="size-3.5" aria-hidden="true" />
          Platform ledger <span aria-hidden="true">/</span> Read-only
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">All Bookings</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Monitor and review all repair bookings across the FixMate platform.
        </p>
      </header>

      <AdminBookingStats counts={data.counts} />

      <Card className="gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-sm">
        <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-foreground">Booking records</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">View booking and payment progress across the platform.</p>
            </div>
            <span className="hidden shrink-0 items-center rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:inline-flex">
              Read-only
            </span>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter bookings by status">
            {statusTabs.map((tab) => {
              const selected = status === tab.value;
              return (
                <Button
                  key={tab.value}
                  type="button"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  onClick={() => selectStatus(tab.value)}
                  className={`min-h-10 rounded-xl px-3 ${selected ? "shadow-sm" : "bg-card"}`}
                >
                  {tab.label}
                  <span className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${selected ? "bg-white/20 text-current" : "bg-muted text-muted-foreground"}`}>
                    {data.counts[tab.countKey]}
                  </span>
                </Button>
              );
            })}
          </div>
        </div>

        <AdminBookingsTable
          bookings={data.bookings}
          totalBookings={data.counts.all}
          isLoading={isLoading}
          error={loadError}
          onRetry={() => void loadBookings(status, page)}
        />

        <footer className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing {showingStart}–{showingEnd} of {data.total} bookings
          </p>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-muted-foreground">Page {page} of {data.totalPages}</span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={isLoading || page <= 1}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                className="size-9 rounded-lg"
              >
                <ChevronLeft aria-hidden="true" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Next page"
                disabled={isLoading || page >= data.totalPages}
                onClick={() => setPage((current) => Math.min(data.totalPages, current + 1))}
                className="size-9 rounded-lg"
              >
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </div>
        </footer>
      </Card>
    </main>
  );
}
