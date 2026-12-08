"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Building2, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth, DEMO_USERS } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, signInWithGoogle, resetPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResetMode, setIsResetMode] = useState(false);
  const [resetMessage, setResetMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    try {
      const res = await login(email, password, rememberMe);
      if (res.success) {
        if (email.includes("admin") || email.includes("vinayak")) {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
      } else {
        setErrorMsg(res.error || "Invalid email or password.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Sign in failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Please enter your email address.");
      return;
    }
    const res = await resetPassword(email);
    setResetMessage(res.message);
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 py-16">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-slate-200/80 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange text-white flex items-center justify-center mx-auto shadow-lg">
              <Building2 className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-black text-brand-navy">
              Sign In to Namma Property
            </h1>
            <p className="text-xs text-slate-500">
              Access your saved favorites, inquiries, and properties in Hubli & Dharwad.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
              {errorMsg}
            </div>
          )}

          {isResetMode ? (
            <form onSubmit={handleReset} className="space-y-4">
              {resetMessage ? (
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs space-y-2">
                  <p className="font-bold">Reset Link Dispatched</p>
                  <p>{resetMessage}</p>
                  <button
                    type="button"
                    onClick={() => setIsResetMode(false)}
                    className="text-brand-blue font-bold hover:underline block pt-2"
                  >
                    Back to Sign In
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    />
                  </div>
                  <div className="flex justify-between items-center pt-2">
                    <button
                      type="button"
                      onClick={() => setIsResetMode(false)}
                      className="text-xs text-slate-500 hover:text-brand-navy"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-brand-navy text-white font-bold text-xs shadow-md"
                    >
                      Send Reset Instructions
                    </button>
                  </div>
                </>
              )}
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Google Button */}
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="w-full py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center justify-center my-3">
                <span className="w-full border-t border-slate-200"></span>
                <span className="px-3 bg-white text-[11px] font-bold text-slate-400 uppercase tracking-wider relative">
                  Or with credentials
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="patil@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700 uppercase">
                    Password *
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsResetMode(true)}
                    className="text-[11px] text-brand-blue hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center text-xs text-slate-600">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-brand-navy"
                  />
                  <span>Remember me on this browser</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
              >
                <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            Do not have an account?{" "}
            <Link href="/signup" className="text-brand-orange font-bold hover:underline">
              Register now (Free)
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
