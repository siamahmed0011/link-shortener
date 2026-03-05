export default function TableSkeleton() {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-sm animate-pulse">
      <div className="h-5 w-40 bg-neutral-200 rounded mb-4" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-10 bg-neutral-100 rounded-xl" />
        ))}
      </div>
    </div>
  );
}