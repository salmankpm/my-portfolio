export function PortfolioSkeleton() {
  return (
    <div className="min-h-screen bg-white px-6 py-24 max-w-7xl mx-auto animate-pulse">
      <div className="flex flex-col lg:flex-row gap-12 items-center">
        <div className="flex-1 space-y-5 w-full">
          <div className="h-7 w-44 rounded-full bg-lightGray" />
          <div className="h-14 w-5/6 rounded-2xl bg-lightGray" />
          <div className="h-14 w-3/4 rounded-2xl bg-lightGray" />
          <div className="h-24 w-full rounded-2xl bg-softBg" />
          <div className="flex gap-4 pt-4">
            <div className="h-12 w-40 rounded-full bg-primary/20" />
            <div className="h-12 w-36 rounded-full bg-lightGray" />
          </div>
        </div>
        <div className="w-full max-w-md aspect-[4/5] rounded-3xl bg-softBg border border-lightGray" />
      </div>
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 rounded-3xl bg-softBg border border-lightGray" />
        ))}
      </div>
    </div>
  );
}
