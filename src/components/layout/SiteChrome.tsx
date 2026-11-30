"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Navber from "@/components/Navber";
import { Footer } from "@/components/layout/footer";
import { Toaster } from "@/components/ui/toast";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<main>{children}</main>}>
      <SiteChromeContent>{children}</SiteChromeContent>
    </Suspense>
  );
}

function SiteChromeContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";
  const isDashboardPage = pathname.startsWith("/dashboard");
  const isPaymentPage = pathname.startsWith("/payment/");

  return (
    <>
      {isAuthPage || isDashboardPage || isPaymentPage ? (
        <main>{children}</main>
      ) : (
        <>
          <Navber />
          <main>{children}</main>
          <Footer />
        </>
      )}
      <Toaster />
    </>
  );
}
