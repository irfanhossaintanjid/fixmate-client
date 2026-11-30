"use client";

import { useSyncExternalStore } from "react";

const SERVER_SNAPSHOT = "pending";

function subscribeToLocalTimeZone() {
  return () => {};
}

function getLocalFormattedDate(value?: string | null) {
  if (!value) return "invalid";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "invalid";

  const dateText = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
  const timeText = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
  return `${dateText}\u0000${timeText}`;
}

export function LocalPaymentDate({ value }: { value?: string | null }) {
  const snapshot = useSyncExternalStore(
    subscribeToLocalTimeZone,
    () => getLocalFormattedDate(value),
    () => SERVER_SNAPSHOT,
  );

  if (snapshot === "invalid") return <span className="text-sm text-muted-foreground">Date unavailable</span>;
  if (snapshot === SERVER_SNAPSHOT) {
    return (
      <span className="block" aria-label="Formatting payment date">
        <span className="block h-5 w-24 animate-pulse rounded bg-muted" />
        <span className="mt-0.5 block h-4 w-12 animate-pulse rounded bg-muted" />
      </span>
    );
  }

  const [date, time] = snapshot.split("\u0000");
  return (
    <span className="block whitespace-nowrap">
      <span className="block text-sm text-foreground">{date}</span>
      <span className="mt-0.5 block text-xs text-muted-foreground">{time}</span>
    </span>
  );
}
