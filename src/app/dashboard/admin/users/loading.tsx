export default function AdminUsersLoading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl space-y-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-7"
      aria-label="Loading user management"
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="h-6 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-9 w-56 animate-pulse rounded-lg bg-muted" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-muted" />
        </div>
        <div className="flex w-full gap-3 sm:max-w-[470px]">
          <div className="h-11 flex-1 animate-pulse rounded-xl bg-card ring-1 ring-border" />
          <div className="h-11 w-44 animate-pulse rounded-xl bg-card ring-1 ring-border" />
        </div>
      </header>
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Loading user counts">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="h-24 animate-pulse rounded-xl bg-card ring-1 ring-border" />
        ))}
      </section>
      <div className="h-[470px] animate-pulse rounded-2xl bg-card ring-1 ring-border" />
    </main>
  );
}
