"use client";

import { motion } from "framer-motion";
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 },
  }),
};
const fadeIn = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

const slideUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.75 },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-72px)] flex items-center overflow-hidden bg-[#F8F7F3]">
      {/* Subtle dot-grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #2d2d2d 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-12 lg:px-20 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* ── Left column ── */}
          <div className="flex flex-col gap-7 max-w-[560px]">
            {/* Eyebrow */}
            <motion.p
              variants={fadeUp}
              custom={0}
              initial="hidden"
              animate="show"
              className="text-[15px] font-semibold tracking-[0.2em] uppercase text-[#6BBD2A]"
            >
              Natural Skincare
            </motion.p>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="show"
              className="font-extrabold text-[#1A1A1A] leading-[1.05]"
              style={{ fontSize: "3.5rem", fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Glow from within <br />
              with our skincare
              essentials
            </motion.h1>

            {/* Body */}
            <motion.p
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="show"
              className="text-[#6B6B6B] text-base md:text-[17px] leading-relaxed max-w-[440px]"
            >
              Gentle formulas, visible results — curated for calm, balanced
              skin and a routine you will actually enjoy.
            </motion.p>

            {/* CTA row */}
            <motion.div
              variants={fadeUp}
              custom={3}
              initial="hidden"
              animate="show"
              className="flex items-center gap-5 pt-1"
            >
              <a
                href="#shop"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#8BE324] text-[#1A1A1A] text-sm font-semibold tracking-wide hover:bg-[#7DD41A] active:scale-[0.97] transition-all duration-200 shadow-sm"
              >
                Shop now
              </a>
            </motion.div>
          </div>

          {/* ── Right column — image card ── */}
          <div className="relative flex justify-center lg:justify-end">
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="show"
              className="relative w-full max-w-[440px] aspect-[1] rounded-[2rem] overflow-hidden"
            >
              {/* Image — using a placeholder gradient that evokes the warm editorial photo */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-[#C8A87A] via-[#A07850] to-[#7A5C38]"
                style={{
                  backgroundImage:
                    "url('image/landing.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              {/* Overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

              {/* Floating "Best Sellers" card */}
              <motion.div
                variants={slideUp}
                initial="hidden"
                animate="show"
                className="absolute bottom-6 left-6 right-6"
              >
                <div className="bg-white/90 backdrop-blur-md rounded-2xl px-5 py-4 shadow-lg border border-white/60">
                  <p className="text-[10px] font-bold tracking-[0.18em] text-[#9B9B9B] uppercase mb-3">
                    Our Best Sellers
                  </p>
                  {/* <div className="flex items-center gap-3">
                    {["#D4A574", "#8BE324", "#C8907A"].map((color, i) => (
                      <div
                        key={i}
                        className="w-10 h-10 rounded-xl flex-shrink-0 border border-black/10"
                        style={{ background: color }}
                      />
                    ))}
                    <div className="ml-1">
                      <p className="text-[13px] font-semibold text-[#1A1A1A] leading-tight">
                        Glow Essentials Kit
                      </p>
                      <p className="text-[12px] text-[#9B9B9B] mt-0.5">From $29.00</p>
                    </div>
                    <a
                      href="#shop"
                      className="ml-auto flex-shrink-0 w-8 h-8 rounded-full bg-[#8BE324] flex items-center justify-center hover:bg-[#7DD41A] transition-colors"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7h10M7 2l5 5-5 5" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div> */}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
