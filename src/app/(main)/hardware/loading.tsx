export default function HardwareLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Section heading skeleton */}
      <div className="h-8 w-56 bg-gray-200 rounded animate-pulse mb-3" />
      <div className="h-4 w-40 bg-gray-100 rounded animate-pulse mb-6" />

      {/* Product card skeletons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-14">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden"
          >
            <div className="h-48 bg-gray-200 animate-pulse" />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4" />
              <div className="h-3 bg-gray-100 rounded animate-pulse w-full" />
              <div className="h-3 bg-gray-100 rounded animate-pulse w-5/6" />
              <div className="flex justify-between items-center pt-2">
                <div className="h-5 w-20 bg-gray-200 rounded animate-pulse" />
                <div className="h-8 w-24 bg-gray-200 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
