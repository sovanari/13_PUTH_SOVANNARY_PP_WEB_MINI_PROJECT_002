import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white w-full">

      {/* Dark hero banner */}
      <div className="bg-[#0d2b22] w-full px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-[#7FD633] leading-tight max-w-3xl mx-auto">
          Start getting glowing with our 100% natural skincare story
        </h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm">
          This banner uses deep teal + lime type like the reference — connect it
          to your real promo or newsletter.
        </p>
        <Link href="/shop">
          <button className="mt-8 bg-[#7FD633] text-[#1a3006] font-semibold px-8 py-3 rounded-full text-sm hover:brightness-105 transition">
            Shop now
          </button>
        </Link>
      </div>

      {/* Tagline strip */}
      <div className="bg-gray-50 w-full px-6 py-6 text-center border-t border-gray-100">
        <p className="text-sm text-gray-500">
          Explore <span className="font-semibold text-gray-800">4 categories</span> and{" "}
          <span className="font-semibold text-gray-800">sample orders</span> from the same project.
        </p>
      </div>

      {/* Footer links + newsletter */}
      <div className="w-full px-6 py-14 border-t border-gray-100">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between gap-10">

          {/* Newsletter */}
          <div className="max-w-sm">
            <h3 className="text-lg font-bold text-gray-900">Stay in the loop</h3>
            <p className="text-sm text-gray-500 mt-1">
              Demo newsletter — no data is sent. Wire this input to your API when you are ready.
            </p>
            <div className="mt-4 flex gap-2 text-black">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 border border-gray-400 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#7FD633]"
              />
              <button className="bg-[#7FD633] text-[#1a3006] font-semibold px-5 py-2 rounded-full text-sm hover:brightness-105 transition">
                Subscribe
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">Shop</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link href="/shop" className="hover:text-gray-800">All products</Link></li>
                <li><Link href="/shop" className="hover:text-gray-800">Categories</Link></li>
                <li><Link href="/cart" className="hover:text-gray-800">Cart</Link></li>
                <li><Link href="/orders" className="hover:text-gray-800">Orders</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900 mb-3">Account</p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link href="/login" className="hover:text-gray-800">Log in</Link></li>
                <li><Link href="/register" className="hover:text-gray-800">Register</Link></li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-100 px-6 py-4 text-center">
        <p className="text-xs text-gray-400">© 2026 PurelyStore · Student demo storefront</p>
      </div>

    </footer>
  );
}