"use client";

import React, { useState } from "react";
import {
  X,
  User,
  Mail,
  Phone,
  Lock,
  CheckCircle2,
  AlertCircle,
  Building2,
  Search,
  Sparkles,
  ArrowRight,
  Shield,
  Home,
} from "lucide-react";
import { useAuth, DEMO_USERS } from "@/lib/auth-context";
import { UserRole } from "@/types";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalTab,
    login,
    signup,
    signInWithGoogle,
    resetPassword,
  } = useAuth();

  const [activeTab, setActiveTab] = useState<"signin" | "signup">(authModalTab || "signin");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [resetSuccessMessage, setResetSuccessMessage] = useState("");

  // Sign In fields
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // Sign Up fields
  const [fullName, setFullName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedRole, setSelectedRole] = useState<UserRole>("owner");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // UI state
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync tab with context if opened with a specific tab
  React.useEffect(() => {
    if (authModalTab) {
      setActiveTab(authModalTab);
      setIsForgotPassword(false);
      setErrorMessage("");
    }
  }, [authModalTab]);

  if (!isAuthModalOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const res = await login(signInEmail, signInPassword, rememberMe);
      if (res.success) {
        closeAuthModal();
      } else {
        setErrorMessage(res.error || "Invalid credentials. Please verify your email and password.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected error occurred during sign in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please ensure both passwords are identical.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }

    if (mobileNumber.replace(/[^0-9]/g, "").length < 10) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await signup(signUpEmail, password, fullName, selectedRole, mobileNumber);
      if (res.success) {
        closeAuthModal();
      } else {
        setErrorMessage(res.error || "Unable to complete registration. Please try again.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Sign up failed. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInEmail) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }

    setIsSubmitting(true);
    const res = await resetPassword(signInEmail);
    setIsSubmitting(false);
    setResetSuccessMessage(res.message);
  };

  const handleQuickDemoLogin = async (userRole: UserRole) => {
    const demo = DEMO_USERS[userRole];
    await login(demo.email, "password123");
    closeAuthModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/70 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-brand-navy via-[#10223B] to-[#1E3A5F] p-6 text-white relative">
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white shadow-lg">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-white">
                  NAMMA <span className="text-brand-orange">PROPERTY</span>
                </span>
                <span className="text-[10px] bg-white/15 text-amber-300 px-1.5 py-0.5 rounded font-bold">
                  Hubli-Dharwad
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Find Your Space. Find Your Home.
              </p>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="grid grid-cols-2 bg-black/25 p-1 rounded-2xl mt-5 border border-white/10">
            <button
              onClick={() => {
                setActiveTab("signin");
                setIsForgotPassword(false);
                setErrorMessage("");
              }}
              className={`py-2 text-xs font-bold rounded-xl transition ${
                activeTab === "signin"
                  ? "bg-white text-brand-navy shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setActiveTab("signup");
                setIsForgotPassword(false);
                setErrorMessage("");
              }}
              className={`py-2 text-xs font-bold rounded-xl transition ${
                activeTab === "signup"
                  ? "bg-white text-brand-navy shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Create Account (Sign Up)
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-5 flex-1">
          {errorMessage && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-2xl text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* =========================================
              FORGOT PASSWORD SCREEN
          ========================================== */}
          {isForgotPassword ? (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="text-center space-y-1">
                <h3 className="font-bold text-base text-brand-navy">Reset Your Password</h3>
                <p className="text-xs text-slate-500">
                  Enter your registered email address to receive secure recovery instructions.
                </p>
              </div>

              {resetSuccessMessage ? (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-800 space-y-2">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Instructions Dispatched</span>
                  </div>
                  <p>{resetSuccessMessage}</p>
                  <button
                    type="button"
                    onClick={() => setIsForgotPassword(false)}
                    className="mt-2 text-brand-blue font-bold hover:underline"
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
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        placeholder="yourname@example.com"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setIsForgotPassword(false)}
                      className="text-xs text-slate-500 hover:text-brand-navy font-semibold"
                    >
                      ← Back to Sign In
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-6 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold shadow-md hover:bg-brand-blue transition disabled:opacity-50"
                    >
                      {isSubmitting ? "Sending..." : "Send Reset Link"}
                    </button>
                  </div>
                </>
              )}
            </form>
          ) : activeTab === "signin" ? (
            /* =========================================
                SIGN IN FORM
            ========================================== */
            <form onSubmit={handleSignIn} className="space-y-4">
              {/* Google One-Click Button */}
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="w-full py-3 px-4 rounded-2xl border border-slate-200 hover:bg-slate-50 transition flex items-center justify-center gap-3 text-xs font-bold text-slate-700 shadow-sm"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>

              <div className="relative flex items-center justify-center my-2">
                <span className="w-full border-t border-slate-200"></span>
                <span className="px-3 bg-white text-[11px] font-bold text-slate-400 uppercase tracking-wider relative">
                  Or with email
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
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="patil@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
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
                    onClick={() => setIsForgotPassword(true)}
                    className="text-[11px] text-brand-blue hover:underline font-semibold"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="password"
                    required
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-600">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded text-brand-navy focus:ring-brand-blue"
                  />
                  <span>Remember this session</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-2xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? "Signing In..." : "Sign In to Account"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Quick Persona Logins for instant review/testing */}
              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] text-slate-400 font-bold uppercase tracking-wider block mb-2 text-center">
                  1-Click Test Personas
                </span>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("admin")}
                    className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 font-bold text-left"
                  >
                    👑 Vinayak S Naregal
                    <span className="block text-[10px] text-purple-700 font-normal">Super Admin</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("owner")}
                    className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-bold text-left"
                  >
                    🏡 Basavaraj Patil
                    <span className="block text-[10px] text-amber-700 font-normal">Property Owner</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("pg_hostel_owner")}
                    className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 font-bold text-left"
                  >
                    🏢 C. Patil
                    <span className="block text-[10px] text-blue-700 font-normal">PG/Hostel Owner</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin("seeker")}
                    className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold text-left"
                  >
                    🔍 Kavya Bellad
                    <span className="block text-[10px] text-emerald-700 font-normal">Property Seeker</span>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* =========================================
                SIGN UP FORM
            ========================================== */
            <form onSubmit={handleSignUp} className="space-y-4">
              {/* Account Type Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                  I Want To Register As: *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("owner")}
                    className={`p-3 rounded-2xl border text-center transition ${
                      selectedRole === "owner"
                        ? "bg-brand-navy text-white border-brand-navy shadow-md"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Home className="w-5 h-5 mx-auto mb-1 text-brand-orange" />
                    <span className="text-xs font-bold block">House Owner</span>
                    <span className="text-[10px] text-slate-400 block">Rent/Lease</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRole("pg_hostel_owner")}
                    className={`p-3 rounded-2xl border text-center transition ${
                      selectedRole === "pg_hostel_owner"
                        ? "bg-brand-navy text-white border-brand-navy shadow-md"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Building2 className="w-5 h-5 mx-auto mb-1 text-amber-400" />
                    <span className="text-xs font-bold block">PG / Hostel</span>
                    <span className="text-[10px] text-slate-400 block">Operator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRole("seeker")}
                    className={`p-3 rounded-2xl border text-center transition ${
                      selectedRole === "seeker"
                        ? "bg-brand-navy text-white border-brand-navy shadow-md"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Search className="w-5 h-5 mx-auto mb-1 text-brand-blue" />
                    <span className="text-xs font-bold block">Seeker</span>
                    <span className="text-[10px] text-slate-400 block">Buyer/Tenant</span>
                  </button>
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ramesh Bellad"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                  />
                </div>
              </div>

              {/* Email & Mobile Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      value={signUpEmail}
                      onChange={(e) => setSignUpEmail(e.target.value)}
                      placeholder="ramesh@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Mobile Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="98450 12345"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>
                </div>
              </div>

              {/* Google Sign In option */}
              <button
                type="button"
                onClick={() => signInWithGoogle(selectedRole)}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition flex items-center justify-center gap-2 text-xs font-bold text-slate-700 shadow-sm mt-1"
              >
                <span>Or Sign Up with Google</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-orange to-amber-500 hover:from-amber-500 hover:to-brand-orange text-brand-navy font-black text-sm shadow-lg hover:shadow-brand-glow transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>{isSubmitting ? "Creating Your Account..." : "Complete Registration"}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-center text-slate-400">
                By registering, you agree to Namma Property Terms & Privacy Policies.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
