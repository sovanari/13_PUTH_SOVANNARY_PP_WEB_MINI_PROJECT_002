"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo only — no backend
  };

  return (
    <div className="min-h-screen bg-[#F8F7F3] flex flex-col items-center justify-center px-4 relative overflow-hidden">

      {/* Decorative icons */}
      {/* Top-left: bottle */}
        {/* <div className="absolute top-10 left-16 text-[#8BE324] opacity-80">
            <svg width="36" height="60" viewBox="0 0 36 60" fill="none">
            <rect x="11" y="0" width="14" height="6" rx="3" stroke="currentColor" strokeWidth="2.2"/>
            <rect x="4" y="6" width="28" height="48" rx="8" stroke="currentColor" strokeWidth="2.2"/>
            </svg>
        </div> */}
      {/* Top-center: drop */}
      {/* <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[#6BBD2A] opacity-70">
        <svg width="32" height="44" viewBox="0 0 32 44" fill="none">
          <path d="M16 2C16 2 2 18 2 28a14 14 0 0028 0C30 18 16 2 16 2z" stroke="currentColor" strokeWidth="2.2"/>
        </svg>
      </div> */}
      {/* Top-right: canister */}
      {/* <div className="absolute top-10 right-16 text-[#3A7D6B] opacity-60">
        <svg width="40" height="56" viewBox="0 0 40 56" fill="none">
          <rect x="4" y="8" width="32" height="44" rx="8" stroke="currentColor" strokeWidth="2.2"/>
          <rect x="10" y="2" width="20" height="8" rx="4" stroke="currentColor" strokeWidth="2.2"/>
          <line x1="4" y1="18" x2="36" y2="18" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div> */}
      {/* Bottom-left: leaf */}
      <div className="absolute bottom-12 left-20 text-[#8BE324] opacity-70">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <path d="M4 32C4 32 8 10 28 4C28 4 30 22 4 32z" stroke="currentColor" strokeWidth="2.2"/>
          <line x1="4" y1="32" x2="20" y2="16" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>
      {/* Bottom-right: sparkle */}
      <div className="absolute bottom-10 right-20 text-[#3A7D6B] opacity-60">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M20 4v32M4 20h32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          <path d="M8 8l24 24M32 8L8 32" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
      </div>

      {/* Brand pill */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-2 mb-3"
      >
        <div className="flex items-center gap-2 border border-[#E0E0E0] bg-white rounded-full px-4 py-2 shadow-sm">
          <span className="text-[15px] font-bold text-[#1A1A1A] tracking-tight">PurelyStore</span>
          <div className="w-6 h-6 rounded-full bg-[#8BE324] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M6 2l4 4-4 4" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-[13px] text-[#9B9B9B] mb-7"
      >
        Demo login &amp; register experience (no backend).
      </motion.p>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="w-full max-w-[440px] bg-white rounded-2xl border border-[#EFEFEF] shadow-sm px-8 py-10"
      >
        <h1 className="text-[28px] font-bold text-[#1A1A1A] mb-1">Log in</h1>
        <p className="text-[13px] text-[#9B9B9B] mb-7 leading-snug">
          Frontend demo only — no credentials are checked or stored.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#1A1A1A]">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] text-[14px] text-[#1A1A1A] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#8BE324] focus:ring-2 focus:ring-[#8BE324]/20 transition-all"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[#1A1A1A]">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#E0E0E0] text-[14px] text-[#1A1A1A] placeholder:text-[#BBBBBB] focus:outline-none focus:border-[#8BE324] focus:ring-2 focus:ring-[#8BE324]/20 transition-all"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#8BE324] text-[#1A1A1A] text-[15px] font-semibold hover:bg-[#7DD41A] active:scale-[0.98] transition-all duration-200 mt-1"
          >
            Sign in
          </button>
        </form>

        {/* Footer links */}
        <p className="text-center text-[13px] text-[#9B9B9B] mt-6">
          No account yet?{" "}
          <Link href="/register" className="text-[#6BBD2A] font-semibold hover:underline">
            Register
          </Link>
        </p>
        <p className="text-center mt-3">
          <Link href="/" className="text-[13px] text-[#9B9B9B] hover:text-[#1A1A1A] transition-colors">
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
