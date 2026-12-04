"use client";

import { useState } from "react";
import { BadgeCheck, LoaderCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { createTechnicianProCheckout } from "@/lib/actions/bookings";

export function TechnicianPlanCard({ plan, serviceCount }: { plan: "free" | "pro"; serviceCount: number }) {
  const [loading, setLoading] = useState(false);

  async function upgrade() {
    if (loading) return;
    setLoading(true);
    try {
      const result = await createTechnicianProCheckout();
      if (!result.ok) {
        toast.add({ title: "Pro checkout unavailable", description: result.message, type: "error" });
        return;
      }
      window.location.assign(result.url);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="rounded-2xl border-border bg-card shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base font-semibold">Technician plan</CardTitle>
            <CardDescription className="mt-1 text-xs">{plan === "pro" ? "Your Pro plan is active." : `${serviceCount} of 3 free service listings used.`}</CardDescription>
          </div>
          <span className={`flex size-10 items-center justify-center rounded-xl ${plan === "pro" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300" : "bg-[#F0ECFF] text-primary dark:bg-[#403953] dark:text-[#A5B4FC]"}`}>
            {plan === "pro" ? <BadgeCheck className="size-5" aria-hidden="true" /> : <Sparkles className="size-5" aria-hidden="true" />}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        {plan === "pro" ? (
          <p className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-50 px-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"><BadgeCheck className="size-4" aria-hidden="true" />Verified Pro · Unlimited services</p>
        ) : (
          <>
            <p className="mb-3 text-xs leading-5 text-muted-foreground">Upgrade to list unlimited services and show a Verified Pro badge to customers.</p>
            <Button type="button" onClick={() => void upgrade()} disabled={loading} className="min-h-11 w-full rounded-xl bg-primary text-primary-foreground hover:bg-[#4338A8]">
              {loading ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" />Opening checkout…</> : <><Sparkles className="size-4" aria-hidden="true" />Upgrade to Pro</>}
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}
