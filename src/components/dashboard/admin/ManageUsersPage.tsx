"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Filter, Search, X } from "lucide-react";
import { AdminUserStats } from "@/components/dashboard/admin/AdminUserStats";
import { AdminUsersTable } from "@/components/dashboard/admin/AdminUsersTable";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import type {
  AdminUser,
  AdminUserRole,
  AdminUserRoleFilter,
  AdminUsersPageData,
} from "@/types/admin-user";

async function readErrorMessage(response: Response) {
  try {
    const body = await response.json() as { message?: unknown };
    if (typeof body.message === "string") return body.message;
  } catch {
    // Use the caller's safe fallback if the response is not JSON.
  }
  return "Please try again.";
}

async function requestUsers(
  search: string,
  role: AdminUserRoleFilter,
  page: number,
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({ page: String(page), limit: "10" });
  if (search.trim()) query.set("search", search.trim());
  if (role !== "all") query.set("role", role);

  const response = await fetch(`/api/dashboard/admin/users?${query.toString()}`, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }
  return await response.json() as AdminUsersPageData;
}

export function ManageUsersPage({ initialData }: { initialData: AdminUsersPageData }) {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<AdminUserRoleFilter>("all");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const firstLoad = useRef(true);
  const savingLock = useRef(false);

  const loadUsers = useCallback(async (
    searchValue: string,
    roleValue: AdminUserRoleFilter,
    pageValue: number,
    signal?: AbortSignal,
  ) => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const result = await requestUsers(searchValue, roleValue, pageValue, signal);
      if (!signal?.aborted) setData(result);
    } catch (error) {
      if (!signal?.aborted) {
        setLoadError(error instanceof Error ? error.message : "Please try again.");
      }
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
    const timeout = window.setTimeout(() => {
      void loadUsers(search, roleFilter, page, controller.signal);
    }, 300);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [loadUsers, page, roleFilter, search]);

  async function handleRoleChange(user: AdminUser, nextRole: AdminUserRole) {
    if (
      savingLock.current ||
      user.role === nextRole ||
      user.id.toLowerCase() === data.currentUserId.toLowerCase()
    ) {
      return;
    }

    savingLock.current = true;
    setSavingId(user.id);
    try {
      const response = await fetch(
        `/api/dashboard/admin/users/${encodeURIComponent(user.id)}/role`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role: nextRole }),
        },
      );
      if (!response.ok) throw new Error(await readErrorMessage(response));

      const result = await response.json() as { user: AdminUser };
      const updatedUser = result.user;
      const filteredOut = roleFilter !== "all" && roleFilter !== updatedUser.role;
      const nextTotal = filteredOut ? Math.max(0, data.total - 1) : data.total;
      const nextTotalPages = Math.max(1, Math.ceil(nextTotal / data.limit));

      setData((current) => {
        const counts = { ...current.counts };
        if (user.role !== updatedUser.role) {
          const oldCountKey = user.role === "customer" ? "customers" : user.role === "technician" ? "technicians" : "admins";
          const newCountKey = updatedUser.role === "customer" ? "customers" : updatedUser.role === "technician" ? "technicians" : "admins";
          counts[oldCountKey] = Math.max(0, counts[oldCountKey] - 1);
          counts[newCountKey] += 1;
        }

        return {
          ...current,
          users: filteredOut
            ? current.users.filter((item) => item.id !== updatedUser.id)
            : current.users.map((item) => item.id === updatedUser.id ? updatedUser : item),
          total: nextTotal,
          totalPages: nextTotalPages,
          counts,
        };
      });

      if (page > nextTotalPages) setPage(nextTotalPages);
      toast.add({ title: "User role updated successfully.", type: "success" });
    } catch (error) {
      toast.add({
        title: "Unable to update user role",
        description: error instanceof Error ? error.message : "Please try again.",
        type: "error",
      });
    } finally {
      savingLock.current = false;
      setSavingId(null);
    }
  }

  const showingStart = data.total === 0 ? 0 : (page - 1) * data.limit + 1;
  const showingEnd = Math.min(page * data.limit, data.total);

  function updateRoleFilter(value: string) {
    setRoleFilter(value as AdminUserRoleFilter);
    setPage(1);
  }

  function updateSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <header className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="space-y-2">
          <p className="inline-flex rounded-full bg-[#F0ECFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
            Administration
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Manage Users
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            View and manage user accounts, roles, and administrative permissions.
          </p>
        </div>

        <div className="grid w-full gap-3 sm:grid-cols-[minmax(220px,1fr)_minmax(180px,auto)] xl:w-auto xl:min-w-[470px]">
          <label className="relative block">
            <span className="sr-only">Search users by name or email</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Search by name or email..."
              className="h-11 rounded-xl border-border bg-card pl-9"
            />
          </label>
          <label className="relative block">
            <span className="sr-only">Filter users by role</span>
            <Filter className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <select
              value={roleFilter}
              onChange={(event) => updateRoleFilter(event.target.value)}
              className="h-11 w-full appearance-none rounded-xl border border-border bg-card py-2 pr-10 pl-9 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <option value="all">All Roles ({data.counts.totalUsers})</option>
              <option value="customer">Customers ({data.counts.customers})</option>
              <option value="technician">Technicians ({data.counts.technicians})</option>
              <option value="admin">Admins ({data.counts.admins})</option>
            </select>
            <ChevronRight className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 rotate-90 text-muted-foreground" aria-hidden="true" />
          </label>
          {(search || roleFilter !== "all") ? (
            <Button
              type="button"
              variant="ghost"
              onClick={() => { updateSearch(""); updateRoleFilter("all"); }}
              className="min-h-10 justify-self-start px-2 text-sm text-muted-foreground sm:col-span-2 xl:justify-self-end"
            >
              <X aria-hidden="true" />
              Clear filters
            </Button>
          ) : null}
        </div>
      </header>

      <AdminUserStats counts={data.counts} />

      <Card className="gap-0 overflow-hidden rounded-2xl border border-border bg-card p-0 shadow-sm">
        <div className="flex flex-col gap-1 border-b border-border px-5 py-4 sm:px-6">
          <h2 className="font-semibold text-foreground">User Accounts</h2>
          <p className="text-sm text-muted-foreground">
            Review account details and assign customer, technician, or admin roles.
          </p>
        </div>

        <div className="min-w-0">
          <AdminUsersTable
            users={data.users}
            currentUserId={data.currentUserId}
            savingId={savingId}
            isLoading={isLoading}
            error={loadError}
            onRoleChange={handleRoleChange}
            onRetry={() => void loadUsers(search, roleFilter, page)}
          />
        </div>

        <footer className="flex flex-col gap-3 border-t border-border px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing {showingStart}–{showingEnd} of {data.total} users
          </p>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-muted-foreground">
              Page {page} of {data.totalPages}
            </span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Previous page"
                disabled={page <= 1 || isLoading}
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
                disabled={page >= data.totalPages || isLoading}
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
