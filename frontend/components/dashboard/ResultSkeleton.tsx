export default function ResultSkeleton() {
  return (
    <div className="space-y-12 animate-pulse">
      {/* Header */}
      <div className="space-y-3">
        <div className="h-3 w-40 bg-white/10 rounded" />
        <div className="h-14 w-2/3 bg-white/10 rounded" />
        <div className="h-5 w-1/2 bg-white/5 rounded" />
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-panel p-8 rounded-2xl h-36 shimmer" />
        ))}
      </div>

      {/* Personality banner */}
      <div className="glass-panel rounded-2xl h-48 shimmer" />

      {/* Heatmap + Genre */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-2xl h-64 shimmer" />
        <div className="glass-panel rounded-2xl h-64 shimmer" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl h-52 shimmer" />
        <div className="glass-panel rounded-2xl h-52 shimmer" />
      </div>

      {/* Top titles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl h-80 shimmer" />
        <div className="glass-panel rounded-2xl h-80 shimmer" />
      </div>
    </div>
  );
}
