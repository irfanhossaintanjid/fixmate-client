"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Download, LoaderCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { submitCustomerBookingReview } from "@/lib/actions/bookings";
import type { Booking } from "@/lib/dashboard/types";

export function BookingExtras({ booking, fullWidth = false }: { booking: Booking; fullWidth?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [saving, setSaving] = useState(false);
  const [downloading, setDownloading] = useState(false);

  async function downloadInvoice() {
    if (downloading) return;
    setDownloading(true);
    try {
      const response = await fetch(`/api/invoices/${encodeURIComponent(booking._id)}`, { cache: "no-store" });
      if (!response.ok) {
        let message = "Unable to download the invoice.";
        try {
          const body = await response.json() as { message?: unknown };
          if (typeof body.message === "string") message = body.message;
        } catch { /* Use the generic message for non-JSON failures. */ }
        throw new Error(message);
      }
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = objectUrl;
      anchor.download = `fixmate-invoice-${booking._id}.pdf`;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      toast.add({ title: "Invoice download failed", description: error instanceof Error ? error.message : "Please try again.", type: "error" });
    } finally {
      setDownloading(false);
    }
  }

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    if (!rating || !review.trim()) {
      toast.add({ title: "Complete your review", description: "Select a star rating and write a short review.", type: "error" });
      return;
    }
    setSaving(true);
    try {
      const result = await submitCustomerBookingReview(booking._id, { rating, review });
      if (!result.ok) throw new Error(result.message);
      toast.add({ title: "Review submitted", type: "success" });
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.add({ title: "Review could not be saved", description: error instanceof Error ? error.message : "Please try again.", type: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${fullWidth ? "" : "justify-end"}`}>
      <Button type="button" variant="outline" onClick={() => void downloadInvoice()} disabled={downloading} className={`min-h-11 rounded-lg ${fullWidth ? "flex-1" : ""}`}>
        {downloading ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Download className="size-4" aria-hidden="true" />}
        {downloading ? "Preparing…" : "Download Invoice"}
      </Button>
      {booking.rating ? (
        <div className={`min-w-0 rounded-xl border border-border bg-muted/20 p-3 ${fullWidth ? "w-full" : "flex-1"}`}>
          <p className="flex items-center gap-1 text-xs font-semibold text-foreground" aria-label={`Your rating: ${booking.rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-3.5 ${index < (booking.rating || 0) ? "fill-amber-400 text-amber-500" : "text-muted-foreground"}`} aria-hidden="true" />)}
            <span className="ml-1">Your review</span>
          </p>
          {booking.review ? <p className="mt-1 wrap-break-word text-xs leading-5 text-muted-foreground">{booking.review}</p> : null}
        </div>
      ) : (
        <>
          <Button type="button" onClick={() => setOpen(true)} className={`min-h-11 rounded-lg bg-primary text-primary-foreground hover:bg-[#4338A8] ${fullWidth ? "flex-1" : ""}`}><Star className="size-4" aria-hidden="true" />Leave a Review</Button>
          <Dialog open={open} onOpenChange={(next) => !saving && setOpen(next)}>
            <DialogContent className="max-w-[calc(100%-2rem)] rounded-2xl border border-border bg-card p-5 sm:max-w-md sm:p-6">
              <DialogHeader>
                <DialogTitle>Rate your repair</DialogTitle>
                <DialogDescription>Share a short review for {booking.serviceTitle || "this repair service"}.</DialogDescription>
              </DialogHeader>
              <form onSubmit={submitReview} className="space-y-4">
                <fieldset>
                  <legend className="mb-2 text-sm font-medium text-foreground">Rating</legend>
                  <div className="flex gap-1" role="radiogroup" aria-label="Rating from one to five stars">
                    {Array.from({ length: 5 }, (_, index) => {
                      const value = index + 1;
                      return <button key={value} type="button" role="radio" aria-checked={rating === value} aria-label={`${value} ${value === 1 ? "star" : "stars"}`} onClick={() => setRating(value)} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowUp") { event.preventDefault(); setRating(Math.min(5, value + 1)); } if (event.key === "ArrowLeft" || event.key === "ArrowDown") { event.preventDefault(); setRating(Math.max(1, value - 1)); } }} className="grid size-11 place-items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Star className={`size-6 ${rating >= value ? "fill-amber-400 text-amber-500" : "text-muted-foreground"}`} aria-hidden="true" /></button>;
                    })}
                  </div>
                </fieldset>
                <div className="space-y-2"><Label htmlFor={`booking-review-${booking._id}`}>Short review</Label><Textarea id={`booking-review-${booking._id}`} value={review} onChange={(event) => setReview(event.target.value)} maxLength={500} placeholder="How did the repair service go?" className="min-h-24 rounded-xl bg-background" required /><p className="text-right text-xs text-muted-foreground">{review.length}/500</p></div>
                <Button type="submit" disabled={saving || !rating || !review.trim()} className="min-h-11 w-full rounded-xl bg-primary text-primary-foreground hover:bg-[#4338A8]">{saving ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" />Saving review…</> : "Submit Review"}</Button>
              </form>
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  );
}
