"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ListFilter } from "lucide-react";
import { AdminServiceStats } from "@/components/dashboard/admin/AdminServiceStats";
import { AdminServicesTable } from "@/components/dashboard/admin/AdminServicesTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import type {
  AdminService,
  AdminServiceStatusFilter,
  AdminServicesPageData,
} from "@/types/admin-service";

const statusTabs: { value: AdminServiceStatusFilter; label: string; countKey: "pending" | "approved" | "rejected" | "totalServices" }[] = [
  { value: "pending", label: "Pending", countKey: "pending" },
  { value: "approved", label: "Approved", countKey: "approved" },
  { value: "rejected", label: "Rejected", countKey: "rejected" },
  { value: "all", label: "All", countKey: "totalServices" },
];

async function readErrorMessage(response: Response) {
  try {
    const body = await response.json() as { message?: unknown };
    if (typeof body.message === "string") return body.message;
  } catch {
    // Use a safe fallback for a non-JSON response.
  }
  return "Please try again.";
}

async function requestServices(status: AdminServiceStatusFilter, page: number, signal?: AbortSignal) {
  const query = new URLSearchParams({ status, page: String(page), limit: "10" });
  const response = await fetch(`/api/dashboard/admin/services?${query.toString()}`, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  if (!response.ok) throw new Error(await readErrorMessage(response));
  return await response.json() as AdminServicesPageData;
}

export function AdminServiceApprovalPage({ initialData }: { initialData: AdminServicesPageData }) {
  const [data, setData] = useState(initialData);
  const [status, setStatus] = useState<AdminServiceStatusFilter>("pending");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savingAction, setSavingAction] = useState<"approve" | "reject" | null>(null);
  const firstLoad = useRef(true);
  const savingLock = useRef(false);

  const loadServices = useCallback(async (statusValue: AdminServiceStatusFilter, pageValue: number, signal?: AbortSignal) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result = await requestServices(statusValue, pageValue, signal);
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
    void loadServices(status, page, controller.signal);
    return () => controller.abort();
  }, [loadServices, page, status]);

  async function changeApproval(service: AdminService, action: "approve" | "reject") {
    if (savingLock.current || service.approvalStatus !== "pending") return;
    savingLock.current = true;
    setSavingId(service.id);
    setSavingAction(action);
    try {
      const response = await fetch(
        `/api/dashboard/admin/services/${encodeURIComponent(service.id)}/${action}`,
        { method: "PATCH" },
      );
      if (!response.ok) throw new Error(await readErrorMessage(response));

      toast.add({
        title: action === "approve" ? "Service approved successfully." : "Service rejected successfully.",
        type: "success",
      });
      await loadServices(status, page);
    } catch (error) {
      toast.add({
        title: action === "approve" ? "Unable to approve service" : "Unable to reject service",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      savingLock.current = false;
      setSavingId(null);
      setSavingAction(null);
    }
  }

  const showingStart = data.total === 0 ? 0 : (page - 1) * data.limit + 1;
  const showingEnd = Math.min(page * data.limit, data.total);

  function selectStatus(nextStatus: AdminServiceStatusFilter) {
    if (nextStatus === status) return;
    setStatus(nextStatus);
    setPage(1);
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <header className="space-y-2">
        <p className="inline-flex rounded-full bg-[#F0ECFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
          Administration
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Service Approval</h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Review technician services before they appear publicly on FixMate.
        </p>
      </header>

      <AdminServiceStats counts={data.counts} />

      <Card className="gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-sm">
        <div className="flex flex-col gap-4 border-b border-border px-4 py-4 sm:px-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <ListFilter className="size-4 text-primary" aria-hidden="true" />
            Service submissions
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter services by approval status">
            {statusTabs.map((tab) => {
              const selected = status === tab.value;
              return (
                <Button
                  key={tab.value}
                  type="button"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  disabled={savingId !== null}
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

        <AdminServicesTable
          services={data.services}
          isLoading={isLoading}
          error={loadError}
          savingId={savingId}
          savingAction={savingAction}
          onApprove={(service) => void changeApproval(service, "approve")}
          onReject={(service) => void changeApproval(service, "reject")}
          onRetry={() => void loadServices(status, page)}
        />

        <footer className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing {showingStart}–{showingEnd} of {data.total} {status === "all" ? "services" : `${status} services`}
          </p>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-muted-foreground">Page {page} of {data.totalPages}</span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={isLoading || savingId !== null || page <= 1}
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
                disabled={isLoading || savingId !== null || page >= data.totalPages}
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
