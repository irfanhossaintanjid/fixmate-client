"use client";

import { useState } from "react";
import { ArrowRight, CalendarDays, MapPin, UserRound, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ServiceThumbnail } from "@/components/dashboard/ServiceThumbnail";
import { formatCurrency, formatDate } from "@/lib/dashboard/format";
import type { AdminService, AdminServiceApprovalStatus } from "@/types/admin-service";

const statusStyles: Record<AdminServiceApprovalStatus, string> = {
  pending: "border-orange-200 bg-orange-50 text-orange-800 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-200",
  approved: "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/50 dark:text-green-200",
  rejected: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200",
};

export function AdminServiceDetailsDialog({ service }: { service: AdminService }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View details for ${service.title}`}
        className="mt-1 inline-flex min-h-8 items-center gap-1 text-xs font-medium text-primary underline underline-offset-2 transition-colors hover:text-[#4338A8] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-[#C4BFFF]"
      >
        View details <ArrowRight className="size-3.5" aria-hidden="true" />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90svh] max-w-[calc(100%-2rem)] overflow-y-auto rounded-2xl border border-border bg-card p-0 shadow-2xl sm:max-w-2xl">
          <DialogHeader className="sticky top-0 z-10 border-b border-border bg-card px-5 py-4 text-left sm:px-6">
            <DialogTitle className="text-lg font-semibold">Service Details</DialogTitle>
            <DialogDescription>Review the submitted service information.</DialogDescription>
          </DialogHeader>

          <div className="space-y-5 p-5 sm:p-6">
            <section className="flex items-start gap-4">
              <ServiceThumbnail src={service.image} alt={service.title} className="size-16 rounded-xl sm:size-20" />
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-base font-semibold text-foreground">{service.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{service.category}</p>
                <Badge variant="outline" className={`mt-2 ${statusStyles[service.approvalStatus]}`}>
                  {service.approvalStatus.charAt(0).toUpperCase() + service.approvalStatus.slice(1)}
                </Badge>
              </div>
            </section>

            <section className="rounded-xl border border-border bg-background p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Description</h4>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-foreground">
                {service.description || "No description provided."}
              </p>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              <Detail icon={<UserRound />} label="Technician" value={service.technicianName || "Technician"} />
              <Detail icon={<UserRound />} label="Technician email" value={service.technicianEmail || "Not available"} />
              <Detail icon={<Wrench />} label="Service mode" value={service.serviceMode || "Not specified"} />
              <Detail icon={<MapPin />} label="Service area" value={service.serviceArea || "Not specified"} />
              <Detail label="Base price" value={formatCurrency(service.basePrice)} />
              <Detail icon={<CalendarDays />} label="Submitted" value={formatDate(service.createdAt)} />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Detail({ icon, label, value }: { icon?: React.ReactNode; label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-border p-3">
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        {icon ? <span className="[&>svg]:size-3.5" aria-hidden="true">{icon}</span> : null}
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}
