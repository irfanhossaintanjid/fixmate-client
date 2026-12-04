"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarDays, Info, LockKeyhole, LoaderCircle, Wrench, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { createCustomerRepairBooking } from "@/lib/actions/bookings";
import { authClient } from "@/lib/auth-client";
import type { Service } from "@/types/service";

type RepairForm = {
  customerPhone: string;
  preferredDate: string;
  address: string;
  problemDescription: string;
};

type EditableField = keyof RepairForm;
type FormErrors = Partial<Record<EditableField | "name" | "email", string>>;

const emptyForm: RepairForm = {
  customerPhone: "",
  preferredDate: "",
  address: "",
  problemDescription: "",
};

function getTodayDate() {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000);
  return localToday.toISOString().slice(0, 10);
}

function validateField(field: EditableField, value: string): string | undefined {
  if (field === "customerPhone" && !value.trim()) return "Enter your phone number.";
  if (field === "preferredDate") {
    if (!value) return "Choose a preferred date.";
    if (value < getTodayDate()) return "Choose today or a future date.";
  }
  if (field === "address" && !value.trim()) return "Enter your address.";
  if (field === "problemDescription" && value.trim().length < 20) {
    return "Please describe the problem in at least 20 characters.";
  }
  return undefined;
}

export function RepairBooking({ service }: { service: Service }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<RepairForm>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const user = session?.user;

  function clearForm() {
    setForm(emptyForm);
    setErrors({});
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) clearForm();
  }

  function handleRequestRepair() {
    if (isPending) return;

    if (!user) {
      const returnTo = `${window.location.pathname}${window.location.search}`;
      router.push(`/sign-in?redirect=${encodeURIComponent(returnTo)}`);
      return;
    }

    if (user.role === "customer") setOpen(true);
  }

  function updateField(field: EditableField, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: validateField(field, value) }));
    }
  }

  function validateForm() {
    const nextErrors: FormErrors = {};
    if (!user?.name?.trim()) nextErrors.name = "Your account name is required.";
    if (!user?.email?.trim()) nextErrors.email = "Your account email is required.";

    (Object.keys(form) as EditableField[]).forEach((field) => {
      const message = validateField(field, form[field]);
      if (message) nextErrors[field] = message;
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || !validateForm()) return;

    setSubmitting(true);
    try {
      const result = await createCustomerRepairBooking({
        serviceId: service.id,
        customerPhone: form.customerPhone,
        address: form.address,
        preferredDate: form.preferredDate,
        problemDescription: form.problemDescription,
      });

      if (!result.ok) {
        toast.add({ title: "Request could not be submitted", description: result.message, type: "error" });
        return;
      }

      setBookingSubmitted(true);
      setOpen(false);
      clearForm();
      toast.add({ title: "Repair request submitted successfully!", type: "success" });
    } catch {
      toast.add({ title: "Request could not be submitted", description: "Please try again.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  if (user && user.role !== "customer") {
    return (
      <p className="rounded-xl border border-border bg-secondary/60 px-4 py-3 text-center text-sm font-medium text-muted-foreground">
        Only customers can request a repair.
      </p>
    );
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        onClick={handleRequestRepair}
        disabled={isPending}
        className="min-h-11 w-full rounded-xl bg-primary text-primary-foreground hover:bg-[#4338A8] dark:hover:bg-[#C4BFFF]"
      >
        {isPending ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Checking account…</> : "Request Repair"}
      </Button>

      {bookingSubmitted ? (
        <Link href="/dashboard/customer/bookings" className="inline-flex min-h-10 w-full items-center justify-center rounded-lg text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          View your request in My Bookings
        </Link>
      ) : null}

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent
          showCloseButton={false}
          overlayClassName="bg-[#100A24]/65 backdrop-blur-sm"
          className="block max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-[700px] overflow-y-auto rounded-2xl border border-border bg-card p-0 text-foreground shadow-2xl sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
        >
          <div className="p-5 sm:p-6">
            <DialogHeader className="relative pr-10">
              <DialogTitle className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">Request a Repair</DialogTitle>
              <DialogDescription className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs leading-5 text-muted-foreground sm:text-sm">
                <Wrench className="size-3.5 text-primary" aria-hidden="true" />
                <span>{service.title}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-foreground">{service.technicianName}</span>
              </DialogDescription>
              <button
                type="button"
                onClick={() => handleOpenChange(false)}
                disabled={submitting}
                aria-label="Close repair request"
                className="absolute right-0 top-0 grid size-9 place-items-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </DialogHeader>

            <form noValidate onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <ReadOnlyBookingField id="booking-name" label="Name" type="text" value={user?.name ?? ""} error={errors.name} />
                <ReadOnlyBookingField id="booking-email" label="Email" type="email" value={user?.email ?? ""} error={errors.email} />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <EditableBookingField
                  id="booking-phone"
                  label="Phone"
                  type="tel"
                  value={form.customerPhone}
                  placeholder="01XXXXXXXXX"
                  error={errors.customerPhone}
                  onChange={(value) => updateField("customerPhone", value)}
                />
                <div className="space-y-1.5">
                  <Label htmlFor="booking-date">Preferred Date</Label>
                  <div className="relative">
                    <Input
                      id="booking-date"
                      type="date"
                      min={getTodayDate()}
                      value={form.preferredDate}
                      onChange={(event) => updateField("preferredDate", event.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? "booking-date-hint booking-date-error" : "booking-date-hint"}
                      required
                      className="h-11 rounded-xl border-border bg-background pr-10 text-sm aria-invalid:border-destructive"
                    />
                    <CalendarDays className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <p id="booking-date-hint" className="text-xs text-muted-foreground">Today or a future date</p>
                  {errors.preferredDate ? <FieldError id="booking-date-error" message={errors.preferredDate} /> : null}
                </div>
              </div>

              <EditableBookingField
                id="booking-address"
                label="Address"
                type="text"
                value={form.address}
                placeholder="House, road, area, city"
                error={errors.address}
                onChange={(value) => updateField("address", value)}
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="booking-description">Problem Description</Label>
                  <span aria-live="polite" className="text-[11px] tabular-nums text-muted-foreground">{form.problemDescription.trim().length} / minimum 20 characters</span>
                </div>
                <Textarea
                  id="booking-description"
                  value={form.problemDescription}
                  onChange={(event) => updateField("problemDescription", event.target.value)}
                  placeholder="Describe what is wrong with your device"
                  minLength={20}
                  maxLength={3000}
                  aria-invalid={Boolean(errors.problemDescription)}
                  aria-describedby={errors.problemDescription ? "booking-description-error" : undefined}
                  required
                  className="min-h-24 resize-y rounded-xl border-border bg-background text-sm aria-invalid:border-destructive sm:min-h-28"
                />
                {errors.problemDescription ? <FieldError id="booking-description-error" message={errors.problemDescription} /> : null}
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-primary/10 bg-secondary/55 px-3.5 py-3 text-xs leading-5 text-muted-foreground">
                <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <p>The technician will review your request. You pay only after the job is completed.</p>
              </div>

              <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="ghost" onClick={() => handleOpenChange(false)} disabled={submitting} className="min-h-11 rounded-xl px-5">
                  Cancel
                </Button>
                <Button type="submit" disabled={submitting} className="min-h-11 rounded-xl bg-primary px-5 text-primary-foreground hover:bg-[#4338A8] dark:hover:bg-[#C4BFFF]">
                  {submitting ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending…</> : <>Send Request <span aria-hidden="true">➤</span></>}
                </Button>
              </div>
            </form>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ReadOnlyBookingField({ id, label, type, value, error }: { id: string; label: string; type: "text" | "email"; value: string; error?: string }) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={type}
          value={value}
          readOnly
          aria-readonly="true"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="h-11 rounded-xl border-border bg-secondary/55 pr-10 text-sm read-only:cursor-not-allowed aria-invalid:border-destructive"
        />
        <LockKeyhole className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
      </div>
      {error ? <FieldError id={errorId} message={error} /> : null}
    </div>
  );
}

function EditableBookingField({ id, label, type, value, placeholder, error, onChange }: { id: string; label: string; type: "text" | "tel"; value: string; placeholder: string; error?: string; onChange: (value: string) => void }) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required
        maxLength={type === "tel" ? 40 : 300}
        className="h-11 rounded-xl border-border bg-background text-sm aria-invalid:border-destructive"
      />
      {error ? <FieldError id={errorId} message={error} /> : null}
    </div>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return <p id={id} role="alert" className="text-xs font-medium text-destructive">{message}</p>;
}
