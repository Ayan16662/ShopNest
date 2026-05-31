export default function SkeletonCard() {
  return (
    <div className="card animate-skeleton">
      <div className="bg-dark-700 aspect-square w-full" />
      <div className="p-4 space-y-3">
        <div className="bg-dark-600 h-3 rounded w-1/3" />
        <div className="bg-dark-600 h-4 rounded w-3/4" />
        <div className="bg-dark-600 h-3 rounded w-1/2" />
        <div className="flex justify-between items-center pt-2">
          <div className="bg-dark-600 h-6 rounded w-1/4" />
          <div className="bg-dark-600 h-8 rounded-lg w-1/3" />
        </div>
      </div>
    </div>
  );
}
