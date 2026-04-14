"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop", isNew: true },
  { label: "Manage Products", href: "/manage-products" },
  { label: "Orders", href: "/orders" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full bg-white border-b border-[#EFEFEF]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-6 md:px-12 lg:px-20 h-[72px] flex items-center justify-between">
        {/* Brand */}
        <Link
          href="/"
          className="text-[17px] font-bold text-[#1A1A1A] tracking-tight hover:opacity-80 transition-opacity"
        >
          PurelyStore
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href, isNew }) => (
            <Link
              key={label}
              href={href}
              className="flex items-center gap-2 text-sm font-medium text-[#555] hover:text-[#1A1A1A] transition-colors duration-150"
            >
              {label}
              {isNew && (
                <span className="text-[9px] font-bold bg-[#8BE324] text-[#1A1A1A] px-2 py-0.5 rounded-full tracking-wide">
                  NEW
                </span>
              )}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-[#555] hover:text-[#1A1A1A] transition-colors"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="text-sm font-semibold bg-[#8BE324] text-[#1A1A1A] px-5 py-2 rounded-full hover:bg-[#7DD41A] active:scale-[0.97] transition-all duration-200"
          >
            Register
          </Link>
          {/* Cart */}
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F0F0F0] transition-colors">
            <svg
              width="200px"
              height="200px"
              viewBox="0 0 30 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 11.01V11M16 11.01V11M16 8V7C16 5.93913 15.5786 4.92172 14.8284 4.17157C14.0783 3.42143 13.0609 3 12 3C10.9391 3 9.92172 3.42143 9.17157 4.17157C8.42143 4.92172 8 5.93913 8 7V8H6.84027C5.80009 8 4.93356 8.79732 4.84718 9.83391L4.18051 17.8339C4.08334 18.9999 5.00352 20 6.1736 20H17.8264C18.9965 20 19.9167 18.9999 19.8195 17.8339M16 8H17.1597C18.1999 8 19.0664 8.79732 19.1528 9.83391L19.5 14M16 8H12"
                stroke="#000000"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
