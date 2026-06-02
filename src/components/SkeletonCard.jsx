export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-amber-100">
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="p-4 space-y-2">
        <div className="skeleton h-5 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-1/2 rounded-lg" />
      </div>
      <div className="px-4 pb-4">
        <div className="skeleton h-4 w-1/4 rounded-lg" />
      </div>
    </div>
  );
}
