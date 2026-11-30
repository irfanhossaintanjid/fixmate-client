import { WalletCards } from "lucide-react";

export function TransactionsHeader() {
  return (
    <header className="space-y-2">
      <p className="inline-flex items-center gap-1.5 rounded-full bg-[#F0ECFF] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5145CD] dark:bg-[#3C345E] dark:text-[#A5B4FC]">
        <WalletCards className="size-3.5" aria-hidden="true" />
        Platform Finances
      </p>
      <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">Transactions</h1>
      <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
        Every payment made on FixMate, with the total revenue collected.
      </p>
    </header>
  );
}
