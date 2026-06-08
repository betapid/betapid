export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-40 bg-gray-200 rounded animate-pulse" />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-100 rounded-xl p-5 animate-pulse h-24" />
        ))}
      </div>
      <div className="bg-white rounded-xl border border-gray-200 h-64 animate-pulse" />
    </div>
  );
}
