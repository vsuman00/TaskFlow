"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Decorative */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{ background: "var(--bg-surface)" }}
      >
        {/* Gradient orbs */}
        <div
          className="absolute top-1/4 -left-20 w-96 h-96 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, var(--accent-hover) 0%, transparent 70%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-16">
          <h1
            className="text-6xl font-bold mb-6 animate-slide-up"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Task<span style={{ color: "var(--accent)" }}>Flow</span>
          </h1>
          <p
            className="text-xl opacity-60 max-w-md animate-slide-up delay-100"
            style={{ color: "var(--text-secondary)" }}
          >
            A beautifully crafted task management experience. Organize your work
            with precision and style.
          </p>

          {/* Decorative lines */}
          <div className="mt-16 space-y-4 animate-slide-up delay-200">
            <div
              className="h-px w-48"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent), transparent)",
              }}
            />
            <div
              className="h-px w-32"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent-hover), transparent)",
              }}
            />
            <div
              className="h-px w-20"
              style={{
                background:
                  "linear-gradient(90deg, var(--accent), transparent)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div
        className="flex-1 flex items-center justify-center px-6 py-12"
        style={{ background: "var(--bg-deep)" }}
      >
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-12">
            <h1
              className="text-4xl font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Task<span style={{ color: "var(--accent)" }}>Flow</span>
            </h1>
          </div>

          <div className="animate-slide-up">
            <h2
              className="text-3xl font-semibold mb-2"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Welcome back
            </h2>
            <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
              Enter your credentials to access your account
            </p>

            {error && (
              <div
                className="mb-6 p-4 rounded-lg animate-slide-down"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                }}
              >
                <p style={{ color: "var(--error)" }}>{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg transition-all duration-200"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg transition-all duration-200"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border)",
                    color: "var(--text-primary)",
                  }}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--accent)")
                  }
                  onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-lg font-semibold transition-all duration-200 relative overflow-hidden group"
                style={{
                  background: "var(--accent)",
                  color: "var(--bg-deep)",
                }}
              >
                <span className="relative z-10">
                  {isLoading ? "Signing in..." : "Sign In"}
                </span>
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: "var(--accent-hover)" }}
                />
              </button>
            </form>

            <p
              className="mt-8 text-center"
              style={{ color: "var(--text-secondary)" }}
            >
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium transition-colors hover:opacity-80"
                style={{ color: "var(--accent)" }}
              >
                Create one
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
