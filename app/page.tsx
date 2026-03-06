"use client";
import { Variants } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Link2,
  Menu,
  QrCode,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

const features = [
  {
    title: "Link Shortening",
    description: "Turn long URLs into clean, professional short links in seconds.",
    icon: Link2,
  },
  {
    title: "Custom Branding",
    description: "Create shareable links that match your product and brand identity.",
    icon: Globe,
  },
  {
    title: "QR Code Ready",
    description: "Generate QR-ready links for faster sharing across digital and print.",
    icon: QrCode,
  },
  {
    title: "Secure Experience",
    description: "Deliver a reliable and polished link experience your users can trust.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Performance",
    description: "Built with a lightweight interface for a smooth and modern workflow.",
    icon: Zap,
  },
  {
    title: "Business Ready",
    description: "Designed for creators, teams, startups, and growing businesses.",
    icon: Sparkles,
  },
];

const highlights = [
  "Clean and modern interface",
  "Professional product presentation",
  "Responsive across all devices",
  "Built to impress clients instantly",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const staggerWrap = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,#020617,#030712,#020617)]" />

      <motion.div
        className="pointer-events-none absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute right-0 top-20 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute bottom-0 left-1/3 -z-10 h-72 w-72 rounded-full bg-emerald-400/5 blur-3xl"
        animate={{ x: [0, 15, 0], y: [0, -20, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Navbar */}
        <header className="sticky top-0 z-50 pt-5">
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -3 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg"
                >
                  <Link2 className="h-5 w-5 text-slate-950" />
                </motion.div>

                <div className="leading-tight">
                  <p className="text-sm text-white/55">Link Shortener</p>
                  <h1 className="text-2xl font-extrabold tracking-tight">MovieBuzz</h1>
                </div>
              </Link>

              <nav className="hidden items-center gap-7 md:flex">
                <a href="#features" className="text-sm text-white/70 transition hover:text-white">
                  Features
                </a>
                <a href="#preview" className="text-sm text-white/70 transition hover:text-white">
                  Preview
                </a>
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-medium text-white/90 transition hover:bg-white/[0.08]"
                >
                  Dashboard
                </Link>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              </nav>

              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>

            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 md:hidden"
              >
                <a href="#features" className="text-sm text-white/80">
                  Features
                </a>
                <a href="#preview" className="text-sm text-white/80">
                  Preview
                </a>
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-center text-sm"
                >
                  Dashboard
                </Link>
                <Link
                  href="/login"
                  className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-3 text-center text-sm font-semibold text-slate-950"
                >
                  Get Started
                </Link>
              </motion.div>
            )}
          </motion.div>
        </header>

        {/* Hero */}
        <section className="py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              variants={staggerWrap}
              initial="hidden"
              animate="show"
              className="max-w-2xl"
            >
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200"
              >
                <Sparkles className="h-4 w-4" />
                Modern link management platform
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl"
              >
                A smarter way to{" "}
                <span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">
                  shorten, manage,
                </span>{" "}
                and share links
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="mt-5 max-w-xl text-base leading-8 text-white/65 sm:text-lg"
              >
                Create clean short links, present them professionally, and manage everything from a
                modern dashboard built for real products.
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_35px_rgba(34,211,238,0.18)]"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/dashboard"
                    className="rounded-xl border border-white/10 bg-white/[0.05] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                  >
                    Open Dashboard
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div
                variants={staggerWrap}
                className="mt-8 grid gap-3 sm:grid-cols-2"
              >
                {highlights.map((item) => (
                  <motion.div
                    key={item}
                    variants={fadeUp}
                    whileHover={{ y: -3 }}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    <span className="text-sm text-white/75">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Preview card */}
            <motion.div
              id="preview"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
              className="relative"
            >
              <motion.div
                className="absolute -left-8 top-8 h-24 w-24 rounded-full bg-violet-500/15 blur-3xl"
                animate={{ x: [0, 8, 0], y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -right-8 bottom-8 h-28 w-28 rounded-full bg-cyan-400/15 blur-3xl"
                animate={{ x: [0, -10, 0], y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.35)]"
              >
                <div className="rounded-[24px] border border-white/10 bg-[#08111f] p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white/45">Product Preview</p>
                      <h3 className="mt-1 text-2xl font-bold">Minimal. Clean. Professional.</h3>
                    </div>

                    <div className="flex gap-2">
                      <span className="h-3 w-3 rounded-full bg-red-400/80" />
                      <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                      <span className="h-3 w-3 rounded-full bg-green-400/80" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <motion.div
                      whileHover={{ y: -3 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <p className="text-sm text-white/45">Short Link</p>
                      <p className="mt-2 text-xl font-bold text-cyan-300">
                        lnkly.app/product-launch
                      </p>
                    </motion.div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <motion.div
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                          <Link2 className="h-5 w-5 text-cyan-300" />
                        </div>
                        <h4 className="mt-4 text-lg font-semibold">Professional Links</h4>
                        <p className="mt-2 text-sm leading-7 text-white/60">
                          Clean presentation for a more premium product feel.
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -4, scale: 1.01 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10">
                          <ShieldCheck className="h-5 w-5 text-violet-300" />
                        </div>
                        <h4 className="mt-4 text-lg font-semibold">Trusted Experience</h4>
                        <p className="mt-2 text-sm leading-7 text-white/60">
                          Designed to look polished, stable, and product-ready.
                        </p>
                      </motion.div>
                    </div>

                    <motion.div
                      whileHover={{ y: -2 }}
                      className="rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/10 to-cyan-400/10 p-4"
                    >
                      <p className="text-sm text-white/45">Why this works</p>
                      <p className="mt-2 text-sm leading-7 text-white/70">
                        Clean layout, smaller cards, sharper spacing, and no unnecessary charts or
                        visual clutter.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/70">
              <Sparkles className="h-4 w-4 text-violet-300" />
              Core Features
            </div>

            <h3 className="mt-5 text-3xl font-black tracking-tight sm:text-4xl">
              Built for a modern SaaS experience
            </h3>

            <p className="mt-4 text-base leading-8 text-white/60 sm:text-lg">
              Everything you need for a cleaner, more professional homepage presentation.
            </p>
          </motion.div>

          <motion.div
            variants={staggerWrap}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <h4 className="text-lg font-semibold">{feature.title}</h4>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-white/60">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-cyan-400/10 to-emerald-400/10 px-6 py-14 text-center shadow-[0_20px_80px_rgba(0,0,0,0.28)] sm:px-10"
          >
            <h3 className="text-3xl font-black tracking-tight sm:text-5xl">
              Start creating short links with confidence
            </h3>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              Give your product a cleaner first impression with a professional homepage that looks
              modern, polished, and ready for clients.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-white/10 bg-white/[0.05] px-6 py-3 text-sm font-medium text-white transition hover:bg-white/[0.08]"
                >
                  Explore Dashboard
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h4 className="text-xl font-bold">MovieBuzz</h4>
              <p className="mt-2 text-sm text-white/50">
                A modern link shortener with a premium SaaS presentation.
              </p>
            </div>

            <div className="flex flex-wrap gap-5 text-sm text-white/50">
              <a href="#features" className="transition hover:text-white">
                Features
              </a>
              <a href="#preview" className="transition hover:text-white">
                Preview
              </a>
              <Link href="/dashboard" className="transition hover:text-white">
                Dashboard
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}