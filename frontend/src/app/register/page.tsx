"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      await register(name, email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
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
              Create account
            </h2>
            <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
              Start your productivity journey today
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

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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
                  placeholder="John Doe"
                />
              </div>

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

              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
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
                  {isLoading ? "Creating account..." : "Create Account"}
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
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium transition-colors hover:opacity-80"
                style={{ color: "var(--accent)" }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Decorative */}
      <div
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
        style={{ background: "var(--bg-surface)" }}
      >
        {/* Gradient orbs */}
        <div
          className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full opacity-30"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full opacity-20"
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
            Join thousands of professionals who organize their work with
            TaskFlow.
          </p>

          {/* Feature list */}
          <div className="mt-12 space-y-4 animate-slide-up delay-200">
            {[
              "Secure authentication",
              "Task management",
              "Beautiful interface",
            ].map((feature, i) => (
              <div
                key={feature}
                className="flex items-center gap-3"
                style={{ animationDelay: `${200 + i * 100}ms` }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "var(--accent)" }}
                />
                <span style={{ color: "var(--text-secondary)" }}>
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
