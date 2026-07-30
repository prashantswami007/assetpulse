export function PageSkeleton() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      <div className="flex flex-col gap-2">
        <div className="h-6 w-56 rounded bg-surface-100" />
        <div className="h-4 w-80 rounded bg-surface-100" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-[168px] rounded-[12px] border border-border bg-white" />
        ))}
      </div>
      <div className="h-[280px] rounded-[12px] border border-border bg-white" />
    </div>
  );
}
