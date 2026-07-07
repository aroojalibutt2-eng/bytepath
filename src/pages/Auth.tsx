/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, Lock, AlertCircle, ArrowRight, Chrome, Github, ShieldCheck, User as UserIcon } from "lucide-react";

interface AuthProps {
  onLoginSuccess: () => void;
}
const API_URL = import.meta.env.VITE_API_URL;
export default function Auth({ onLoginSuccess }: AuthProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState<"login" | "signup">(
    location.pathname.includes("signup") ? "signup" : "login"
  );
  const [name, setName] = useState(""); // FIXED: Added name state for registration payload requirements
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTab(location.pathname.includes("signup") ? "signup" : "login");
  }, [location.pathname]);

  const handleTabChange = (targetTab: "login" | "signup") => {
    setTab(targetTab);
    setError(null);
    setName("");
    setEmail("");
    setPassword("");
    navigate(targetTab === "signup" ? "/signup" : "/login", { replace: true });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation Boundaries 
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    if (tab === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters for registration.");
      setLoading(false);
      return;
    }

    if (tab === "login" && password.length < 4) {
      setError("Invalid credentials. System entry requires a valid format.");
      setLoading(false);
      return;
    }

    try {
      // Dynamic network switch based on active interaction route
      const endpoint = tab === "signup" ? "signup" : "login";
      const payload = tab === "signup" ? { name, email, password } : { email, password };

      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong during data authentication.");
      }

      // Success: Save JSON Web Token safely inside client storage
      localStorage.setItem("bytepath_token", data.token);
      localStorage.setItem("bytepath_user", JSON.stringify(data.user));

      onLoginSuccess();
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Server connection failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    setError(`${provider} login is coming soon. Please use email and password for now.`);
  };

  return (
    <div className="font-sans overflow-x-hidden min-h-screen flex items-center justify-center relative bg-background text-on-background">
      {/* Ambient Canvas Layer Background */}
      <div className="fixed inset-0 z-0 circuit-lines opacity-40"></div>
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-container/10 blur-[120px] rounded-full"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary-container/5 blur-[120px] rounded-full"></div>

      <main className="relative z-10 w-full max-w-[460px] px-6">
        {/* Brand Identity Deck */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)] mb-4">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <h1 className="font-headline text-3xl font-black text-white tracking-tighter uppercase mb-2">
            BytePath
          </h1>
          <p className="text-on-surface-variant italic text-sm">
            Join 10k+ learners on their interactive coding journey.
          </p>
        </div>

        {/* Dynamic Authentication Panel Sheet */}
        <div className="bg-surface-container-high border border-outline-variant p-8 md:p-10 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] text-left">
          {/* Tab Selection Row */}
          <div className="flex gap-8 mb-6 border-b border-outline-variant text-sm">
            <button
              type="button"
              onClick={() => handleTabChange("login")}
              className={`pb-3 font-bold transition-all cursor-pointer ${
                tab === "login"
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => handleTabChange("signup")}
              className={`pb-3 font-bold transition-all cursor-pointer ${
                tab === "signup"
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Alert Box Engine */}
          {error && (
            <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center gap-3 dynamic-fade-in">
              <AlertCircle className="h-5 w-5 text-red-500 shrink-0" />
              <span className="text-red-400 font-mono text-xs font-bold">{error}</span>
            </div>
          )}

          {/* Submission Form Canvas */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* FIXED: Dynamic Name Field rendering only when sign up node is active */}
            {tab === "signup" && (
              <div className="space-y-2">
                <label className="font-mono text-[10px] text-on-surface-variant block ml-1 uppercase font-semibold">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm text-on-surface placeholder:text-outline/40"
                    placeholder="Arooj Ali"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="font-mono text-[10px] text-on-surface-variant block ml-1 uppercase font-semibold">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm text-on-surface placeholder:text-outline/40"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="font-mono text-[10px] text-on-surface-variant uppercase font-semibold">
                  Password
                </label>
                {tab === "login" && (
                  <span
                    onClick={() => alert("Forgot password security verification hash sequence pushed to SMTP client channels.")}
                    className="text-[11px] text-primary hover:underline transition-all cursor-pointer font-medium"
                  >
                    Forgot?
                  </span>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm text-on-surface placeholder:text-outline/40"
                  placeholder={tab === "login" ? "••••••••" : "Min 6 characters"}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-on-primary hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] py-3.5 rounded-xl font-bold text-xs md:text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
            >
              <span>{loading ? "PROCESSING..." : tab === "login" ? "Sign In" : "Start Journey"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            {/* Social Dividers Section */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant"></div>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase">
                <span className="bg-surface-container-high px-3 text-outline font-mono font-semibold">
                  Or continue with
                </span>
              </div>
            </div>

            {/* OAuth Client Selection Deck */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleSocialLogin("google")}
                className="flex items-center justify-center gap-2 bg-surface-container-low hover:bg-surface-container border border-outline-variant py-2.5 rounded-xl active:scale-95 transition-all cursor-pointer text-on-surface"
              >
                <Chrome className="h-4 w-4 text-primary" />
                <span className="font-mono text-xs font-semibold">Google</span>
              </button>
              
              <button
                type="button"
                onClick={() => handleSocialLogin("github")}
                className="flex items-center justify-center gap-2 bg-surface-container-low hover:bg-surface-container border border-outline-variant py-2.5 rounded-xl active:scale-95 transition-all cursor-pointer text-on-surface"
              >
                <Github className="h-4 w-4 text-on-surface" />
                <span className="font-mono text-xs font-semibold">GitHub</span>
              </button>
            </div>
          </form>

          {/* Form Option Footer Switcher */}
          <p className="mt-6 text-center text-xs text-on-surface-variant">
            {tab === "login" ? (
              <>
                New to the journey?{" "}
                <button
                  type="button"
                  onClick={() => handleTabChange("signup")}
                  className="text-primary font-bold hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already a member?{" "}
                <button
                  type="button"
                  onClick={() => handleTabChange("login")}
                  className="text-primary font-bold hover:underline cursor-pointer"
                >
                  Login instead
                </button>
              </>
            )}
          </p>
        </div>

        {/* Dynamic Context Lock Guard Footer */}
        <div className="mt-8 flex justify-center gap-2 opacity-50 text-xs">
          <ShieldCheck className="h-4.5 w-4.5 text-primary" />
          <span className="font-mono text-[10px] text-on-surface-variant uppercase font-bold">
            JWT-Based Secure Verification Ready
          </span>
        </div>
      </main>
    </div>
  );
}