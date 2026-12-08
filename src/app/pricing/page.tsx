"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  IndianRupee,
  Lock,
  ArrowRight,
  Building2,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { getListingPlans, recordPayment } from "@/lib/db";
import { ListingPlan } from "@/types";

export default function PricingPage() {
  const { user } = useAuth();
  const [plans, setPlans] = useState<ListingPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<ListingPlan | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    setPlans(getListingPlans());
  }, []);

  const handlePayWithRazorpay = async (plan: ListingPlan) => {
    if (plan.price === 0) {
      alert("Standard Free Listing is activated by default when you post a property.");
      return;
    }

    setSelectedPlan(plan);
    setIsProcessing(true);

    // Call server to create an order
    try {
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: plan.price,
          planId: plan.id,
          planName: plan.name,
          userId: user?.id || "guest-owner",
        }),
      });

      const orderData = await res.json();

      // Simulate Razorpay checkout modal
      setTimeout(() => {
        // Record payment in database
        recordPayment({
          id: `pay-${Date.now()}`,
          user_id: user?.id || "owner-1",
          plan_id: plan.id,
          plan_name: plan.name,
          amount: plan.price,
          currency: "INR",
          razorpay_order_id: orderData.orderId || `order_${Date.now()}`,
          razorpay_payment_id: `pay_rzp_${Date.now()}`,
          status: "captured",
          payment_method: "upi",
          created_at: new Date().toISOString(),
        });

        setIsProcessing(false);
        setPaymentSuccess(true);
      }, 1500);
    } catch (e) {
      console.error("Payment error:", e);
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-brand-navy text-white py-16 px-4 border-b border-white/10 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <span className="bg-brand-orange text-brand-navy text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Owner & Landlord Plans
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Rent Out Faster in Hubli & Dharwad
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Get your home, hostel, or commercial space in front of thousands of active tenants and students.
          </p>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex-1">
        {paymentSuccess ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 text-center max-w-xl mx-auto border border-slate-200 shadow-2xl space-y-6">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-brand-navy">Payment Verified Successfully!</h2>
              <p className="text-sm text-slate-600">
                Your <strong>{selectedPlan?.name}</strong> plan is now active. Your listing has been promoted and will receive priority placement across Hubli-Dharwad searches.
              </p>
            </div>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-brand-navy text-white font-bold text-xs"
              >
                Go to Owner Dashboard
              </Link>
              <Link
                href="/post-property"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-brand-orange text-brand-navy font-bold text-xs"
              >
                Post Your Property
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {plans.map((plan) => {
              const isPopular = plan.is_featured;
              return (
                <div
                  key={plan.id}
                  className={`relative bg-white rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 ${
                    isPopular
                      ? "border-brand-orange shadow-card-hover ring-2 ring-brand-orange/20"
                      : "border-slate-200/80 shadow-card hover:shadow-card-hover"
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-orange to-amber-500 text-brand-navy text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Most Popular
                    </div>
                  )}

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{plan.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{plan.description}</p>
                    </div>

                    <div className="flex items-baseline gap-1 border-y border-slate-100 py-4">
                      <span className="text-4xl font-black text-brand-navy">₹{plan.price}</span>
                      <span className="text-xs text-slate-400 font-semibold">/ {plan.validity_days} days</span>
                    </div>

                    <ul className="space-y-3 text-xs text-slate-700">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8">
                    <button
                      onClick={() => handlePayWithRazorpay(plan)}
                      disabled={isProcessing}
                      className={`w-full py-3.5 px-4 rounded-2xl font-black text-xs transition flex items-center justify-center gap-2 shadow-md ${
                        plan.price === 0
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-800"
                          : isPopular
                          ? "bg-gradient-to-r from-brand-orange to-amber-500 hover:from-amber-500 hover:to-brand-orange text-brand-navy"
                          : "bg-brand-navy hover:bg-brand-blue text-white"
                      }`}
                    >
                      {isProcessing && selectedPlan?.id === plan.id ? (
                        <span>Connecting Razorpay...</span>
                      ) : plan.price === 0 ? (
                        <span>Included Free</span>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Pay with UPI / Cards</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Local Business Advertising Banner */}
        <div className="mt-16 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
              Local Business Promotion
            </span>
            <h3 className="text-xl font-bold text-brand-navy">
              Advertise Your Packers, Painters, or Home Service in Hubli-Dharwad
            </h3>
            <p className="text-xs text-slate-500 max-w-xl">
              Display banner advertisements to thousands of people who are actively moving homes in Hubli & Dharwad. Managed directly in our platform control room.
            </p>
          </div>
          <a
            href="mailto:ads@nammaproperty.com?subject=Hubli%20Dharwad%20Local%20Advertising%20Inquiry"
            className="px-6 py-3 rounded-2xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-blue transition shrink-0"
          >
            Inquire for Ad Rates
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
}
