"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function HomePage() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--bg-deep)" }}
      >
        <div
          className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
          style={{
            borderColor: "var(--accent)",
            borderTopColor: "transparent",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: "var(--bg-deep)" }}
    >
      {/* Background gradient orbs */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, var(--accent-hover) 0%, transparent 70%)",
        }}
      />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <h1
          className="text-2xl font-bold"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Task<span style={{ color: "var(--accent)" }}>Flow</span>
        </h1>
        <div className="flex items-center gap-4">
          {user ? (
            <Link
              href="/dashboard"
              className="px-5 py-2 rounded-lg font-medium transition-all hover:opacity-90"
              style={{ background: "var(--accent)", color: "var(--bg-deep)" }}
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-5 py-2 rounded-lg font-medium transition-all hover:opacity-80"
                style={{ color: "var(--text-secondary)" }}
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-5 py-2 rounded-lg font-medium transition-all hover:opacity-90"
                style={{ background: "var(--accent)", color: "var(--bg-deep)" }}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 pt-24 pb-32">
        <div className="max-w-3xl">
          <h2
            className="text-6xl md:text-7xl font-bold leading-tight mb-6 animate-slide-up"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Organize your work,{" "}
            <span style={{ color: "var(--accent)" }}>beautifully</span>.
          </h2>
          <p
            className="text-xl mb-10 max-w-xl animate-slide-up delay-100"
            style={{ color: "var(--text-secondary)" }}
          >
            TaskFlow is a modern task management app designed for professionals
            who value both productivity and aesthetics.
          </p>
          <div className="flex flex-wrap gap-4 animate-slide-up delay-200">
            {user ? (
              <Link
                href="/dashboard"
                className="px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
                style={{ background: "var(--accent)", color: "var(--bg-deep)" }}
              >
                Check your tasks →
              </Link>
            ) : (
              <>
                <Link
                  href="/register"
                  className="px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
                  style={{
                    background: "var(--accent)",
                    color: "var(--bg-deep)",
                  }}
                >
                  Start for free →
                </Link>
                <Link
                  href="/login"
                  className="px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:opacity-80"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-32 grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Secure",
              desc: "JWT authentication with encrypted passwords",
              icon: "🔐",
            },
            {
              title: "Organized",
              desc: "Create, update and track tasks effortlessly",
              icon: "📋",
            },
            {
              title: "Beautiful",
              desc: "A stunning interface you will love to use",
              icon: "✨",
            },
          ].map((feature, i) => (
            <div
              key={feature.title}
              className="p-6 rounded-xl transition-all hover:scale-[1.02] animate-slide-up"
              style={{
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
                animationDelay: `${300 + i * 100}ms`,
              }}
            >
              <span className="text-3xl mb-4 block">{feature.icon}</span>
              <h3
                className="text-xl font-semibold mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {feature.title}
              </h3>
              <p style={{ color: "var(--text-secondary)" }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 border-t py-8 text-center"
        style={{ borderColor: "var(--border)" }}
      >
        <p style={{ color: "var(--text-muted)" }}>
          Built with Next.js, Express, and MongoDB
        </p>
      </footer>
    </div>
  );
}
