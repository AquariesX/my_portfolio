"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Loader2, Lock, Mail } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }

      router.replace("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-night text-gray-100 grid-bg">
      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <section className="w-full max-w-md rounded-2xl border border-[rgba(137,233,0,0.18)] bg-night-100/95 p-6 sm:p-8 shadow-2xl shadow-black/40">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-kiwi/30 bg-kiwi/10 text-kiwi kiwi-glow">
              <Lock size={22} />
            </div>
            <p
              className="text-xs uppercase tracking-[0.22em] text-kiwi/80"
              style={{ fontFamily: "var(--font-jetbrains), monospace" }}
            >
              Admin Access
            </p>
            <h1 className="mt-3 text-2xl font-bold text-white">
              Sign in to dashboard
            </h1>
            <p className="mt-2 text-sm text-ash">
              Authenticate with your configured admin credentials.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-gray-300">
                Email
              </span>
              <span className="flex items-center gap-3 rounded-xl border border-[rgba(137,233,0,0.18)] bg-night px-4 py-3 text-ash transition focus-within:border-kiwi/60">
                <Mail size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  required
                  autoComplete="email"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-ash/50"
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-gray-300">
                Password
              </span>
              <span className="flex items-center gap-3 rounded-xl border border-[rgba(137,233,0,0.18)] bg-night px-4 py-3 text-ash transition focus-within:border-kiwi/60">
                <Lock size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                  autoComplete="current-password"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-ash/50"
                />
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-500/35 bg-red-500/10 p-3 text-xs text-red-300"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-kiwi px-4 py-3 text-sm font-semibold text-night transition hover:bg-kiwi-light kiwi-glow-hover disabled:opacity-60 cursor-pointer"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <div className="mt-6 border-t border-[rgba(137,233,0,0.12)] pt-4 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-ash hover:text-kiwi transition-colors"
            >
              <ArrowLeft size={13} />
              Back to portfolio
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
