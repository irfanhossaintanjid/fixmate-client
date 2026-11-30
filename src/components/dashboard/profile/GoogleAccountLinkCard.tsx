"use client";

import { useState } from "react";
import { Link2, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type GoogleLinkStatus = "success" | "error" | "account_not_linked" | undefined;

export function GoogleAccountLinkCard({
  enabled,
  linked,
  status,
}: {
  enabled: boolean;
  linked: boolean;
  status?: GoogleLinkStatus;
}) {
  const [linking, setLinking] = useState(false);

  async function linkGoogleAccount() {
    setLinking(true);
    try {
      const result = await authClient.linkSocial({
        provider: "google",
        callbackURL: "/dashboard/profile?googleLink=success",
        errorCallbackURL: "/dashboard/profile?googleLink=error",
      });

      if (result.error) {
        toast.add({
          title: "Unable to connect Google",
          description: "Use the Google account with the same email address as FixMate.",
          type: "error",
        });
        setLinking(false);
      }
    } catch {
      toast.add({
        title: "Unable to connect Google",
        description: "Please try again. Make sure the Google email matches your FixMate email.",
        type: "error",
      });
      setLinking(false);
    }
  }

  return (
    <Card className="rounded-2xl border-border bg-card shadow-sm">
      <CardHeader className="px-5 pb-2 pt-5 sm:px-6 sm:pt-6">
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
          <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary" aria-hidden="true">
            <Link2 className="size-4" />
          </span>
          Google sign-in
        </CardTitle>
        <CardDescription className="text-xs">
          Connect Google to sign in with it next time. The Google email must match your FixMate email.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3 px-5 pb-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-6">
        <div aria-live="polite" className="text-sm">
          {linked || status === "success" ? (
            <p className="text-green-700 dark:text-green-300">Google account connected successfully.</p>
          ) : status === "error" || status === "account_not_linked" ? (
            <p className="text-destructive">Could not connect Google. Choose the Google account with the same email.</p>
          ) : (
            <p className="text-muted-foreground">Your account stays protected; Google is linked only after you sign in here.</p>
          )}
        </div>
        {enabled && !linked && (
          <Button
            type="button"
            onClick={linkGoogleAccount}
            disabled={linking}
            className="min-h-11 shrink-0 rounded-xl bg-primary px-5 text-primary-foreground hover:bg-[#4338A8]"
          >
            {linking ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Connecting...</> : "Connect Google"}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
