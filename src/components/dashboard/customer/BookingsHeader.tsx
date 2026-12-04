import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function BookingsHeader() {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">My Bookings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Follow every repair request from start to payment.</p>
      </div>
      <Link href="/services" className={buttonVariants({ className: "min-h-11 w-full rounded-xl bg-primary px-4 text-primary-foreground hover:bg-[#4338A8] sm:w-auto" })}>New Repair Request <ArrowRight className="size-4" aria-hidden="true" /></Link>
    </header>
  );
}
