import {
  ChevronDown,
  CircleAlert,
  LockKeyhole,
  LoaderCircle,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminUser, AdminUserRole } from "@/types/admin-user";

const roleOptions: { value: AdminUserRole; label: string }[] = [
  { value: "customer", label: "Customer" },
  { value: "technician", label: "Technician" },
  { value: "admin", label: "Admin" },
];

const roleStyles: Record<AdminUserRole, string> = {
  customer:
    "border-blue-200 bg-blue-50 text-blue-800 focus-visible:ring-blue-500 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200",
  technician:
    "border-orange-200 bg-orange-50 text-orange-800 focus-visible:ring-orange-500 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-200",
  admin:
    "border-violet-200 bg-violet-50 text-violet-800 focus-visible:ring-violet-500 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-200",
};

function getInitials(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (parts.length) return parts.map((part) => part[0]).join("").toUpperCase();
  return email.slice(0, 2).toUpperCase() || "FM";
}

function formatJoinedDate(value: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function AdminUsersTable({
  users,
  currentUserId,
  savingId,
  isLoading,
  error,
  onRoleChange,
  onRetry,
}: {
  users: AdminUser[];
  currentUserId: string;
  savingId: string | null;
  isLoading: boolean;
  error: string | null;
  onRoleChange: (user: AdminUser, role: AdminUserRole) => void;
  onRetry: () => void;
}) {
  return (
    <Table className="min-w-[800px]">
      <TableHeader>
        <TableRow className="border-border bg-[#F8F7FC] hover:bg-[#F8F7FC] dark:bg-[#28233C] dark:hover:bg-[#28233C]">
          <TableHead className="w-[27%] px-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            User
          </TableHead>
          <TableHead className="w-[28%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Email
          </TableHead>
          <TableHead className="w-[25%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Role Assignment
          </TableHead>
          <TableHead className="w-[20%] text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            Joined Date
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          Array.from({ length: 5 }, (_, index) => (
            <TableRow key={`skeleton-${index}`}>
              <TableCell className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="size-9 animate-pulse rounded-full bg-muted" />
                  <span className="h-4 w-32 animate-pulse rounded bg-muted" />
                </div>
              </TableCell>
              <TableCell><span className="block h-4 w-44 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-9 w-32 animate-pulse rounded-lg bg-muted" /></TableCell>
              <TableCell><span className="block h-4 w-24 animate-pulse rounded bg-muted" /></TableCell>
            </TableRow>
          ))
        ) : error ? (
          <TableRow>
            <TableCell colSpan={4} className="h-52 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
                <p className="mt-3 font-semibold text-foreground">Users couldn’t be loaded</p>
                <p className="mt-1 text-sm text-muted-foreground">{error}</p>
                <Button variant="outline" onClick={onRetry} className="mt-4 min-h-10 rounded-lg">
                  Try Again
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ) : users.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-52 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
                  <UsersRound className="size-5" aria-hidden="true" />
                </span>
                <p className="mt-3 font-semibold text-foreground">No users found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different name, email, or role filter.
                </p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          users.map((user) => {
            const isSelf = user.id.toLowerCase() === currentUserId.toLowerCase();
            const isSaving = savingId === user.id;
            const initials = getInitials(user.name, user.email);

            return (
              <TableRow key={user.id} className="border-border bg-card">
                <TableCell className="px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-9 ring-1 ring-border">
                      {user.image ? <AvatarImage src={user.image} alt={`${user.name || user.email}'s profile photo`} /> : null}
                      <AvatarFallback className="bg-[#F0ECFF] text-xs font-semibold text-[#5145CD] dark:bg-[#403953] dark:text-[#C4BFFF]">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="min-w-0 truncate text-sm font-semibold text-foreground">
                      {user.name || "Unnamed user"}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="max-w-0 truncate text-sm text-muted-foreground">
                  {user.email}
                </TableCell>
                <TableCell className="py-3">
                  <div className="max-w-52">
                    <label htmlFor={`role-${user.id}`} className="sr-only">
                      Role for {user.name || user.email}
                    </label>
                    <div className="relative flex items-center gap-2">
                      {isSelf ? (
                        <LockKeyhole className="pointer-events-none absolute left-3 z-10 size-3.5 text-muted-foreground" aria-hidden="true" />
                      ) : null}
                      <select
                        id={`role-${user.id}`}
                        value={user.role}
                        disabled={isSelf || savingId !== null}
                        onChange={(event) => onRoleChange(user, event.target.value as AdminUserRole)}
                        className={`h-10 w-full appearance-none rounded-lg border py-2 pr-9 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-100 ${isSelf ? "pl-9" : "pl-3"} ${roleStyles[user.role]}`}
                      >
                        {roleOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {isSaving ? (
                        <LoaderCircle className="absolute right-3 size-4 animate-spin" aria-label="Saving role" />
                      ) : (
                        <ChevronDown className="pointer-events-none absolute right-3 size-4 opacity-70" aria-hidden="true" />
                      )}
                    </div>
                    {isSelf ? (
                      <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                        <LockKeyhole className="size-3" aria-hidden="true" />
                        Self role locked
                      </p>
                    ) : null}
                  </div>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {formatJoinedDate(user.createdAt)}
                </TableCell>
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
}
