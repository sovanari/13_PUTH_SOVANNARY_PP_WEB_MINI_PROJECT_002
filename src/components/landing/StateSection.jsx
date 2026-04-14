export default function StatsSection() {
  return (
    <div className="bg-white min-h-screen w-full px-6 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Best selling products */}
        <h2 className="text-2xl font-bold text-gray-900">Best selling products</h2>
        <p className="text-sm text-gray-500 mt-1">
          Tap + to add — state syncs with your cart in the header.
        </p>
        <p className="text-sm text-gray-400 mt-8">
          No best-selling products to show yet.
        </p>

        {/* Our skincare essentials */}
        <div className="text-center py-16">
          <h2 className="text-3xl font-bold text-gray-900">
            Our skincare essentials
          </h2>
          <p className="text-sm text-gray-500 mt-2">
            Filter by category — browse essentials from our catalog.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <button className="bg-[#7FD633] text-[#1a3006] text-sm font-semibold px-5 py-2 rounded-full">
              All
            </button>
          </div>
          <p className="text-sm text-gray-400 mt-10">
            No products loaded — sign in or check that the API is running.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-10">
          <div className="bg-[#d8ede5] rounded-2xl border border-gray-100 p-8">
            <p className="text-4xl font-bold text-gray-900">1,200+</p>
            <p className="text-sm text-gray-500 mt-2">
              Skincare formulas in our catalog demo
            </p>
          </div>
          <div className="bg-[#cbf2a7] rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2a4a0a] mb-3">
              Spotlight
            </p>
            <p className="text-xl font-bold text-[#1a3006] leading-snug">
              No. 1 featured routine starter
            </p>
            <p className="text-sm text-[#2a4a0a] mt-2">
              Student-built UI — swap for your real campaign.
            </p>
          </div>
          <div className="bg-[#f5e3ae] rounded-2xl border border-yellow-100 p-8">
            <p className="text-4xl font-bold text-gray-900">20+</p>
            <p className="text-sm text-gray-500 mt-2">
              Countries represented in mock orders
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}