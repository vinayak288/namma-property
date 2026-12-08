"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Shield,
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  IndianRupee,
  AlertTriangle,
  MapPin,
  Tag,
  BarChart3,
  Settings,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Sparkles,
  Search,
  Filter,
  DollarSign,
  Flag,
  Megaphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import {
  getProperties,
  updatePropertyStatus,
  deleteProperty,
  getEnquiries,
  getListingPlans,
  updatePlanPrice,
  getPayments,
  getReports,
  getLocations,
  addLocation,
} from "@/lib/db";
import { Property, ListingPlan, PaymentRecord, PropertyReport, LocationItem } from "@/types";

export default function AdminDashboardPage() {
  const { user, role, switchDemoRole } = useAuth();

  const [activeSection, setActiveSection] = useState<
    "overview" | "approvals" | "properties" | "pricing" | "payments" | "reports" | "localities" | "settings"
  >("overview");

  const [properties, setProperties] = useState<Property[]>([]);
  const [plans, setPlans] = useState<ListingPlan[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [reports, setReports] = useState<PropertyReport[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [actionSuccessMessage, setActionSuccessMessage] = useState<string | null>(null);

  // New Locality Form
  const [newLocName, setNewLocName] = useState("");
  const [newLocCity, setNewLocCity] = useState<"Hubli" | "Dharwad">("Hubli");
  const [newLocPincode, setNewLocPincode] = useState("580021");

  useEffect(() => {
    async function refreshData() {
      const allProps = await getProperties({ status: "all" });
      setProperties(allProps);
      setPlans(getListingPlans());
      setPayments(getPayments());
      setReports(getReports());
      setLocations(getLocations());
    }
    refreshData();
  }, []);

  const showNotification = (msg: string) => {
    setActionSuccessMessage(msg);
    setTimeout(() => setActionSuccessMessage(null), 3000);
  };

  const handleApprove = async (id: string) => {
    await updatePropertyStatus(id, "approved");
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "approved" } : p))
    );
    showNotification("Listing successfully approved and published!");
  };

  const handleReject = async (id: string) => {
    const reason = prompt("Enter rejection reason for owner:", "Does not meet photo quality or address verification standards.");
    if (reason) {
      await updatePropertyStatus(id, "rejected", reason);
      setProperties((prev) =>
        prev.map((p) => (p.id === id ? { ...p, status: "rejected", rejection_reason: reason } : p))
      );
      showNotification("Listing marked as rejected with feedback sent to owner.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to permanently remove this property?")) {
      await deleteProperty(id);
      setProperties((prev) => prev.filter((p) => p.id !== id));
      showNotification("Listing removed permanently.");
    }
  };

  const handlePriceUpdate = (planId: string, currentPrice: number) => {
    const val = prompt("Enter new price in INR:", currentPrice.toString());
    if (val && !isNaN(Number(val))) {
      const updated = updatePlanPrice(planId, Number(val));
      if (updated) {
        setPlans([...getListingPlans()]);
        showNotification(`Price updated to ₹${val} for ${updated.name}`);
      }
    }
  };

  const handleAddLocality = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLocName.trim()) return;

    const loc: LocationItem = {
      id: `${newLocCity.toLowerCase()}-${newLocName.toLowerCase().replace(/\s+/g, "-")}`,
      name: newLocName.trim(),
      city: newLocCity,
      pincode: newLocPincode,
      latitude: newLocCity === "Hubli" ? 15.3647 : 15.4522,
      longitude: newLocCity === "Hubli" ? 75.1240 : 75.0068,
      is_popular: true,
      property_count: 0,
    };
    addLocation(loc);
    setLocations([...getLocations()]);
    setNewLocName("");
    showNotification(`New locality '${loc.name}' added to ${newLocCity} directory!`);
  };

  // Metrics
  const totalProperties = properties.length;
  const activeProperties = properties.filter((p) => p.status === "approved").length;
  const pendingApprovals = properties.filter((p) => p.status === "pending_approval").length;
  const rejectedProperties = properties.filter((p) => p.status === "rejected").length;
  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* Admin Top Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-brand-navy to-purple-900 text-white py-8 px-4 border-b border-purple-800 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight">Platform Owner Command Center</h1>
                <span className="bg-purple-500/30 text-purple-200 border border-purple-400/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  Super Admin
                </span>
              </div>
              <p className="text-xs text-purple-200">
                Administrator: <strong className="text-amber-300">Vinayak S Naregal</strong> • vinayaknaregal7777@gmail.com • +91 76766 63029
              </p>
            </div>
          </div>

          {/* Quick Persona Notice */}
          {role !== "admin" && (
            <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-400/40 px-3 py-1.5 rounded-xl text-xs text-amber-200">
              <span>Restricted to Administrator</span>
            </div>
          )}
        </div>
      </div>

      {role !== "admin" ? (
        <div className="max-w-xl mx-auto my-16 p-8 bg-white rounded-3xl border border-slate-200 shadow-lg text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black text-brand-navy">Administrator Access Required</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            You are currently signed in with the <strong>{role}</strong> role. Only platform administrator{" "}
            <strong>Vinayak S Naregal</strong> can approve listings, manage users, or view platform financials.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-xl bg-brand-navy text-white font-bold text-xs hover:bg-brand-blue transition"
            >
              Go to My Dashboard
            </Link>
            <Link
              href="/login"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition"
            >
              Sign In as Admin
            </Link>
          </div>
        </div>
      ) : (
      <>

      {/* Success Alert Toast */}
      {actionSuccessMessage && (
        <div className="fixed top-24 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold animate-in slide-in-from-top-4">
          <CheckCircle2 className="w-4 h-4" />
          <span>{actionSuccessMessage}</span>
        </div>
      )}

      {/* Main Admin Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 border-b border-slate-200 pb-4 mb-8">
          {[
            { id: "overview", label: "Overview Metrics", icon: BarChart3 },
            { id: "approvals", label: `Approvals Queue (${pendingApprovals})`, icon: Clock, badge: pendingApprovals > 0 },
            { id: "properties", label: "Manage All Listings", icon: Building2 },
            { id: "pricing", label: "Monetization & Plans", icon: DollarSign },
            { id: "payments", label: "Payment History", icon: IndianRupee },
            { id: "reports", label: `Reports (${reports.length})`, icon: Flag },
            { id: "localities", label: "Localities (Hubli/Dharwad)", icon: MapPin },
            { id: "settings", label: "Platform Settings", icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-2 shrink-0 ${
                  isActive
                    ? "bg-purple-900 text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-amber-400" : "text-slate-400"}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        {/* 1. OVERVIEW METRICS */}
        {activeSection === "overview" && (
          <div className="space-y-8">
            {/* Top Stat Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Listings</span>
                <p className="text-3xl font-black text-brand-navy">{totalProperties}</p>
                <p className="text-xs text-slate-500 flex items-center gap-1">
                  <span className="text-emerald-600 font-bold">{activeProperties} Active</span> • {pendingApprovals} Pending
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</span>
                <p className="text-3xl font-black text-emerald-600">₹{totalRevenue.toLocaleString("en-IN")}</p>
                <p className="text-xs text-slate-500">{payments.length} Razorpay Transactions</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending Approvals</span>
                <p className="text-3xl font-black text-amber-500">{pendingApprovals}</p>
                <p className="text-xs text-slate-500">Awaiting identity check</p>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Localities</span>
                <p className="text-3xl font-black text-purple-700">{locations.length}</p>
                <p className="text-xs text-slate-500">Hubli & Dharwad combined</p>
              </div>
            </div>

            {/* Quick Actions & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-brand-navy">High Priority Tasks</h3>
                {pendingApprovals > 0 ? (
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-xs text-amber-900">{pendingApprovals} listings awaiting approval</p>
                      <p className="text-[11px] text-amber-700">Review address and owner credentials to publish.</p>
                    </div>
                    <button
                      onClick={() => setActiveSection("approvals")}
                      className="px-3 py-1.5 bg-amber-500 text-brand-navy font-bold text-xs rounded-xl shadow-sm"
                    >
                      Review Now
                    </button>
                  </div>
                ) : (
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    All property submissions are currently reviewed and approved!
                  </div>
                )}
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="font-bold text-base text-brand-navy">Monetization Snapshot</h3>
                <div className="space-y-2 text-xs">
                  {plans.map((plan) => (
                    <div key={plan.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <span className="font-bold text-slate-800">{plan.name}</span>
                      <span className="font-black text-brand-navy">₹{plan.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. APPROVALS QUEUE */}
        {activeSection === "approvals" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Property Approval Queue</h2>
              <p className="text-xs text-slate-500">
                Owners submit properties here before they go live on Namma Property. Approve or reject with reason.
              </p>
            </div>

            {properties.filter((p) => p.status === "pending_approval").length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h3 className="font-bold text-base text-slate-800">No Pending Approvals!</h3>
                <p className="text-xs text-slate-500">Every property submission is up to date.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {properties
                  .filter((p) => p.status === "pending_approval")
                  .map((prop) => (
                    <div
                      key={prop.id}
                      className="bg-white p-6 rounded-3xl border border-amber-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-slate-200">
                          <Image
                            src={prop.images[0] || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=300"}
                            alt={prop.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold uppercase">
                              Needs Verification
                            </span>
                            <span className="text-xs text-slate-400">• {prop.city}</span>
                          </div>
                          <h4 className="font-bold text-sm text-slate-900">{prop.title}</h4>
                          <p className="text-xs text-slate-500">{prop.locality} • ₹{prop.price.toLocaleString("en-IN")}/mo</p>
                          <p className="text-xs text-slate-700">Owner: <strong>{prop.owner_name}</strong> ({prop.owner_phone})</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 w-full md:w-auto">
                        <Link
                          href={`/properties/${prop.id}`}
                          target="_blank"
                          className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50"
                        >
                          Preview Listing
                        </Link>
                        <button
                          onClick={() => handleReject(prop.id)}
                          className="px-4 py-2 rounded-xl bg-rose-50 text-rose-700 font-bold text-xs hover:bg-rose-100"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleApprove(prop.id)}
                          className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md"
                        >
                          Approve & Publish
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* 3. MANAGE ALL LISTINGS */}
        {activeSection === "properties" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-brand-navy">All Properties Database</h2>
                <p className="text-xs text-slate-500">View, edit, toggle featured, or delete listings.</p>
              </div>
              <span className="text-xs text-slate-500 font-bold">{properties.length} Total Listings</span>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                    <tr>
                      <th className="p-4">Property</th>
                      <th className="p-4">City / Locality</th>
                      <th className="p-4">Type</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {properties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-slate-50">
                        <td className="p-4">
                          <p className="font-bold text-slate-900 truncate max-w-xs">{prop.title}</p>
                          <p className="text-[11px] text-slate-400">By {prop.owner_name}</p>
                        </td>
                        <td className="p-4 font-semibold text-slate-700">
                          {prop.locality}, {prop.city}
                        </td>
                        <td className="p-4 capitalize text-slate-600">{prop.category.replace("_", " ")}</td>
                        <td className="p-4 font-bold text-brand-navy">₹{prop.price.toLocaleString("en-IN")}</td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              prop.status === "approved"
                                ? "bg-emerald-100 text-emerald-800"
                                : prop.status === "pending_approval"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-rose-100 text-rose-800"
                            }`}
                          >
                            {prop.status}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/properties/${prop.id}`}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-brand-blue"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(prop.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 4. MONETIZATION & PRICING PLANS */}
        {activeSection === "pricing" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Monetization & Listing Prices</h2>
              <p className="text-xs text-slate-500">
                You have full control over all listing fees, owner subscriptions, and spotlight pricing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2 py-0.5 rounded">
                      {plan.plan_type}
                    </span>
                    <h3 className="font-bold text-base text-slate-900">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-black text-brand-navy">₹{plan.price}</span>
                      <span className="text-xs text-slate-400">/ {plan.validity_days} days</span>
                    </div>
                    <p className="text-xs text-slate-500">{plan.description}</p>
                  </div>

                  <button
                    onClick={() => handlePriceUpdate(plan.id, plan.price)}
                    className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-center gap-1.5"
                  >
                    <Edit className="w-3.5 h-3.5" /> Edit Plan Price
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PAYMENT HISTORY */}
        {activeSection === "payments" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Payment & Transaction Records (Razorpay)</h2>
              <p className="text-xs text-slate-500">Every INR collected on the platform verified via HMAC-SHA256 signature.</p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-bold">
                  <tr>
                    <th className="p-4">Transaction ID</th>
                    <th className="p-4">Plan Name</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Method</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {payments.map((pay) => (
                    <tr key={pay.id}>
                      <td className="p-4 font-mono font-bold text-slate-800">{pay.razorpay_order_id}</td>
                      <td className="p-4 font-semibold text-slate-800">{pay.plan_name}</td>
                      <td className="p-4 font-black text-emerald-600">₹{pay.amount}</td>
                      <td className="p-4 uppercase text-slate-500">{pay.payment_method || "UPI"}</td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          {pay.status}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400">{new Date(pay.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 6. LOCALITIES MANAGEMENT */}
        {activeSection === "localities" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Manage Hubli & Dharwad Localities</h2>
              <p className="text-xs text-slate-500">Add or manage search zones across the twin cities.</p>
            </div>

            {/* Add Locality Form */}
            <form onSubmit={handleAddLocality} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 max-w-xl">
              <h3 className="font-bold text-sm text-slate-800">Add New Locality</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Locality Name</label>
                  <input
                    type="text"
                    required
                    value={newLocName}
                    onChange={(e) => setNewLocName(e.target.value)}
                    placeholder="e.g. Sattur"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">City</label>
                  <select
                    value={newLocCity}
                    onChange={(e) => setNewLocCity(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl"
                  >
                    <option value="Hubli">Hubli</option>
                    <option value="Dharwad">Dharwad</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Pincode</label>
                  <input
                    type="text"
                    value={newLocPincode}
                    onChange={(e) => setNewLocPincode(e.target.value)}
                    placeholder="580009"
                    className="w-full p-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-brand-navy text-white font-bold text-xs flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-4 h-4 text-brand-orange" /> Add to Database
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {locations.map((loc) => (
                <div key={loc.id} className="p-3 bg-white rounded-2xl border border-slate-200 text-xs">
                  <span className="text-[10px] font-bold text-purple-700 uppercase">{loc.city}</span>
                  <p className="font-bold text-slate-900 mt-0.5">{loc.name}</p>
                  <p className="text-slate-400 text-[11px]">Pin: {loc.pincode}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. PLATFORM SETTINGS */}
        {activeSection === "settings" && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-sm max-w-2xl space-y-6 text-xs">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Platform Settings</h2>
              <p className="text-xs text-slate-500">Configure global parameters and security thresholds.</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-bold text-slate-800">Require Admin Approval for Listings</p>
                  <p className="text-slate-500 text-[11px]">Prevent spam by checking all properties before publishing.</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-brand-navy" />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-bold text-slate-800">Razorpay Test Mode</p>
                  <p className="text-slate-500 text-[11px]">Process dummy UPI & card payments safely during development.</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-brand-navy" />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div>
                  <p className="font-bold text-slate-800">WhatsApp Notification Automations</p>
                  <p className="text-slate-500 text-[11px]">Alert landlords instantly on new inquiries.</p>
                </div>
                <input type="checkbox" defaultChecked className="rounded text-brand-navy" />
              </div>
            </div>
          </div>
        )}
      </div>

      </>
      )}

      <Footer />
    </div>
  );
}
