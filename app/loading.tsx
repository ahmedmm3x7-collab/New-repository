export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-luxury-dark">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin" />
        <p className="text-luxury-gray animate-pulse">Loading...</p>
      </div>
    </div>
  )
}
