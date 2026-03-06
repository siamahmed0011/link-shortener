"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Link2,
  Loader2,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMsg(error.message);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,#020617,#030712,#020617)]" />

      <motion.div
        className="pointer-events-none absolute -left-16 top-0 -z-10 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl"
        animate={{ x: [0, 28, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="pointer-events-none absolute right-0 top-16 -z-10 h-80 w-80 rounded-full bg-violet-500/10 blur-3xl"
        animate={{ x: [0, -24, 0], y: [0, 24, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_20px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:grid-cols-2"
        >
          {/* Left panel */}
          <div className="hidden border-r border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-10 lg:flex lg:flex-col lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: -3 }}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg"
                >
                  <Link2 className="h-5 w-5 text-slate-950" />
                </motion.div>

                <div>
                  <p className="text-sm text-white/55">Link Shortener SaaS</p>
                  <h1 className="text-2xl font-extrabold tracking-tight">Lnkly</h1>
                </div>
              </div>

              <div className="mt-14 max-w-md">
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">
                  Welcome back
                </p>
                <h2 className="mt-4 text-4xl font-black leading-tight">
                  Sign in and continue managing your links
                </h2>
                <p className="mt-5 text-base leading-8 text-white/60">
                  Access your dashboard, manage short links, and continue with a clean,
                  modern, and professional product experience.
                </p>
              </div>
            </div>

            <div className="grid gap-3">
              {[
                "Modern dashboard access",
                "Professional login experience",
                "Fast and secure sign in",
              ].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 4 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/70"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right panel */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-8 lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 shadow-lg">
                    <Link2 className="h-5 w-5 text-slate-950" />
                  </div>
                  <div>
                    <p className="text-sm text-white/55">Link Shortener</p>
                    <h1 className="text-2xl font-extrabold tracking-tight">MovieBuzz</h1>
                  </div>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Welcome back
                </div>

                <h2 className="mt-4 text-3xl font-black tracking-tight">
                  Login to your account
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/60">
                  Enter your email and password to continue to your dashboard.
                </p>
              </motion.div>

              <motion.form
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-8 space-y-4"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Email address
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition focus-within:border-cyan-400/40">
                    <Mail className="h-4 w-4 text-white/40" />
                    <input
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-white/75">
                    Password
                  </label>
                  <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition focus-within:border-cyan-400/40">
                    <Lock className="h-4 w-4 text-white/40" />
                    <input
                      className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                      type="password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-sm text-white/55">
                    <input type="checkbox" className="rounded border-white/20 bg-transparent" />
                    Remember me
                  </label>

                  <Link
                    href="/register"
                    className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
                  >
                    Create account
                  </Link>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Logging in...
                    </>
                  ) : (
                    <>
                      Login
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </motion.button>
              </motion.form>

              {msg && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-200"
                >
                  {msg}
                </motion.div>
              )}

              <p className="mt-6 text-sm text-white/55">
                New here?{" "}
                <Link
                  className="font-medium text-cyan-300 transition hover:text-cyan-200"
                  href="/register"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}