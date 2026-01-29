interface CryptoSkeletonProps {
  count?: number
}

function SkeletonCard() {
  return (
    <div className="rounded-xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/50 p-5 animate-pulse">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-600 rounded" />
          <div className="h-3 w-12 bg-slate-200 dark:bg-slate-600 rounded" />
        </div>
      </div>
      <div className="h-8 w-28 bg-slate-200 dark:bg-slate-600 rounded mb-2" />
      <div className="h-4 w-20 bg-slate-200 dark:bg-slate-600 rounded" />
      <div className="h-16 mt-3 bg-slate-200 dark:bg-slate-600 rounded" />
    </div>
  )
}

export function CryptoSkeleton({ count = 3 }: CryptoSkeletonProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
