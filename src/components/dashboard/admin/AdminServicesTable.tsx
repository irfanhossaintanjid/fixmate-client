import {
  CircleAlert,
  CircleCheck,
  CircleX,
  Clock3,
  LoaderCircle,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import { AdminServiceDetailsDialog } from "@/components/dashboard/admin/AdminServiceDetailsDialog";
import type { AdminService, AdminServiceApprovalStatus } from "@/types/admin-service";

const statusLabels: Record<AdminServiceApprovalStatus, string> = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
};

const statusStyles: Record<AdminServiceApprovalStatus, string> = {
  pending: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-200",
  approved: "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/50 dark:text-green-200",
  rejected: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200",
};

function getInitials(name: string, email: string) {
  const words = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (words.length) return words.map((word) => word[0]).join("").toUpperCase();
  return email.slice(0, 2).toUpperCase() || "FM";
}

function formatPrice(value: number) {
  return `$${Number(value).toFixed(2)}`;
}

export function AdminServicesTable({
  services,
  isLoading,
  error,
  savingId,
  savingAction,
  onApprove,
  onReject,
  onRetry,
}: {
  services: AdminService[];
  isLoading: boolean;
  error: string | null;
  savingId: string | null;
  savingAction: "approve" | "reject" | null;
  onApprove: (service: AdminService) => void;
  onReject: (service: AdminService) => void;
  onRetry: () => void;
}) {
  return (
    <Table className="min-w-[940px]">
      <TableHeader>
        <TableRow className="border-border bg-[#F8F7FC] hover:bg-[#F8F7FC] dark:bg-[#28233C] dark:hover:bg-[#28233C]">
          <TableHead className="w-[32%] px-5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Service</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Category</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Technician</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Price</TableHead>
          <TableHead className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Approval</TableHead>
          <TableHead className="px-5 text-right text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading ? (
          Array.from({ length: 5 }, (_, index) => (
            <TableRow key={`service-skeleton-${index}`}>
              <TableCell className="px-5 py-4"><div className="flex items-center gap-3"><span className="size-11 animate-pulse rounded-xl bg-muted" /><span className="space-y-2"><span className="block h-4 w-40 animate-pulse rounded bg-muted" /><span className="block h-3 w-52 animate-pulse rounded bg-muted" /></span></div></TableCell>
              <TableCell><span className="block h-5 w-24 animate-pulse rounded-full bg-muted" /></TableCell>
              <TableCell><span className="block h-4 w-32 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-4 w-14 animate-pulse rounded bg-muted" /></TableCell>
              <TableCell><span className="block h-5 w-20 animate-pulse rounded-full bg-muted" /></TableCell>
              <TableCell><span className="ml-auto block h-8 w-28 animate-pulse rounded-lg bg-muted" /></TableCell>
            </TableRow>
          ))
        ) : error ? (
          <TableRow>
            <TableCell colSpan={6} className="h-56 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
                <p className="mt-3 font-semibold text-foreground">Services couldn’t be loaded</p>
                <p className="mt-1 text-sm text-muted-foreground">{error}</p>
                <Button variant="outline" onClick={onRetry} className="mt-4 min-h-10 rounded-lg"><RefreshCw aria-hidden="true" />Try Again</Button>
              </div>
            </TableCell>
          </TableRow>
        ) : services.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="h-56 whitespace-normal text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center">
                <span className="flex size-11 items-center justify-center rounded-xl bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]"><Wrench className="size-5" aria-hidden="true" /></span>
                <p className="mt-3 font-semibold text-foreground">No services in this view</p>
                <p className="mt-1 text-sm text-muted-foreground">There are no services with this approval status right now.</p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          services.map((service) => {
            const busy = savingId === service.id;
            const hasActionInProgress = savingId !== null;
            return (
              <TableRow key={service.id} className="border-border">
                <TableCell className="max-w-[360px] px-5 py-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <ServiceThumbnail src={service.image} alt={service.title} className="size-11 rounded-xl" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">{service.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{service.description || "Repair service"}</p>
                      <AdminServiceDetailsDialog service={service} />
                    </div>
                  </div>
                </TableCell>
                <TableCell><Badge variant="outline" className="border-[#E5E1F0] bg-[#F7F5FF] text-[#5145CD] dark:border-[#403953] dark:bg-[#28233C] dark:text-[#A5B4FC]">{service.category}</Badge></TableCell>
                <TableCell>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar className="size-8 bg-[#F0ECFF] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
                      {service.technicianImage ? <AvatarImage src={service.technicianImage} alt="" /> : null}
                      <AvatarFallback>{getInitials(service.technicianName, service.technicianEmail)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <p className="max-w-40 truncate text-sm font-medium text-foreground">{service.technicianName || "Technician"}</p>
                      <p className="max-w-40 truncate text-xs text-muted-foreground">{service.technicianEmail || "—"}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="font-semibold tabular-nums text-foreground">{formatPrice(service.basePrice)}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusStyles[service.approvalStatus]}>
                    {service.approvalStatus === "pending" ? <Clock3 aria-hidden="true" /> : service.approvalStatus === "approved" ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                    {statusLabels[service.approvalStatus]}
                  </Badge>
                </TableCell>
                <TableCell className="px-5 text-right">
                  {service.approvalStatus === "pending" ? (
                    <div className="inline-flex items-center gap-2">
                      <Button type="button" size="sm" disabled={hasActionInProgress} onClick={() => onApprove(service)} className="min-h-9 rounded-lg bg-green-600 px-3 text-white hover:bg-green-700">
                        {busy && savingAction === "approve" ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <CircleCheck aria-hidden="true" />}
                        Approve
                      </Button>
                      <Button type="button" size="sm" variant="outline" disabled={hasActionInProgress} onClick={() => onReject(service)} className="min-h-9 rounded-lg border-red-200 px-3 text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-300 dark:hover:bg-red-950/50">
                        {busy && savingAction === "reject" ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                        Reject
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
}
