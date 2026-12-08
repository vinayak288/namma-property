"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  Heart,
  MessageCircle,
  Eye,
  PlusCircle,
  Clock,
  CheckCircle2,
  XCircle,
  Trash2,
  Sparkles,
  User,
  Shield,
  Phone,
  Mail,
  ExternalLink,
  Edit,
  Image as ImageIcon,
  ArrowUpRight,
  Search,
  Home,
  Briefcase,
  SlidersHorizontal,
  X,
  Upload,
  Star,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { useAuth } from "@/lib/auth-context";
import { usePropertyState } from "@/lib/property-context";
import {
  getProperties,
  getEnquiries,
  getSeekerEnquiries,
  deleteProperty,
  updateProperty,
} from "@/lib/db";
import { Property, Enquiry, UserRole } from "@/types";

export default function DashboardPage() {
  const { user, role, switchDemoRole } = useAuth();
  const { favorites, recentlyViewed } = usePropertyState();

  const isOwner = role === "owner" || role === "pg_hostel_owner" || role === "admin";

  const [activeTab, setActiveTab] = useState<
    "listings" | "favorites" | "enquiries" | "sent_enquiries" | "recent" | "profile"
  >(isOwner ? "listings" : "favorites");

  const [myProperties, setMyProperties] = useState<Property[]>([]);
  const [allProperties, setAllProperties] = useState<Property[]>([]);
  const [receivedEnquiries, setReceivedEnquiries] = useState<Enquiry[]>([]);
  const [sentEnquiries, setSentEnquiries] = useState<Enquiry[]>([]);

  // Editing Property State
  const [editingProp, setEditingProp] = useState<Property | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editPrice, setEditPrice] = useState("");
  const [editDeposit, setEditDeposit] = useState("");
  const [editDesc, setEditDesc] = useState("");

  // Manage Images Modal State
  const [managingImagesProp, setManagingImagesProp] = useState<Property | null>(null);
  const [newImageUrl, setNewImageUrl] = useState("");

  useEffect(() => {
    async function loadData() {
      const all = await getProperties({ status: "all" });
      setAllProperties(all);

      // Filter strictly to properties owned by the signed-in user
      const owned = all.filter(
        (p) =>
          (user?.id && p.owner_id === user.id) ||
          (user?.email && p.owner_email?.toLowerCase() === user.email.toLowerCase())
      );
      setMyProperties(owned);

      const rEnqs = await getEnquiries(user?.email || "vinayaknaregal7777@gmail.com");
      setReceivedEnquiries(rEnqs);

      const sEnqs = await getSeekerEnquiries(user?.email || user?.phone);
      setSentEnquiries(sEnqs);
    }
    loadData();
  }, [user, role]);

  const favoriteProperties = allProperties.filter((p) => favorites.includes(p.id));

  // Computed metrics for Owner Dashboard
  const totalProperties = myProperties.length;
  const activeListings = myProperties.filter((p) => p.status === "approved").length;
  const pendingListings = myProperties.filter((p) => p.status === "pending_approval").length;
  const rejectedListings = myProperties.filter((p) => p.status === "rejected").length;
  const totalViews = myProperties.reduce((sum, p) => sum + (p.views_count || 14), 0);
  const totalEnquiries = receivedEnquiries.length;

  const handleDeleteListing = async (id: string) => {
    if (confirm("Are you sure you want to delete this listing from Namma Property?")) {
      await deleteProperty(id);
      setMyProperties((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleOpenEdit = (prop: Property) => {
    setEditingProp(prop);
    setEditTitle(prop.title);
    setEditPrice(prop.price.toString());
    setEditDeposit((prop.security_deposit || 0).toString());
    setEditDesc(prop.description);
  };

  const handleSaveEdit = async () => {
    if (!editingProp) return;
    const updated = await updateProperty(editingProp.id, {
      title: editTitle,
      price: Number(editPrice) || editingProp.price,
      security_deposit: Number(editDeposit) || editingProp.security_deposit,
      description: editDesc,
    });
    if (updated) {
      setMyProperties((prev) =>
        prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p))
      );
    }
    setEditingProp(null);
  };

  const handleOpenImageManager = (prop: Property) => {
    setManagingImagesProp(prop);
  };

  const handleAddImage = async () => {
    if (!managingImagesProp || !newImageUrl.trim()) return;
    const updatedImages = [...managingImagesProp.images, newImageUrl.trim()];
    const updated = await updateProperty(managingImagesProp.id, {
      images: updatedImages,
    });
    if (updated) {
      setManagingImagesProp(updated);
      setMyProperties((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    }
    setNewImageUrl("");
  };

  const handleSetCoverImage = async (imgUrl: string) => {
    if (!managingImagesProp) return;
    const reordered = [imgUrl, ...managingImagesProp.images.filter((img) => img !== imgUrl)];
    const updated = await updateProperty(managingImagesProp.id, {
      images: reordered,
    });
    if (updated) {
      setManagingImagesProp(updated);
      setMyProperties((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    }
  };

  const handleDeleteImage = async (imgUrl: string) => {
    if (!managingImagesProp || managingImagesProp.images.length <= 1) {
      alert("A property must have at least one photograph.");
      return;
    }
    const filtered = managingImagesProp.images.filter((img) => img !== imgUrl);
    const updated = await updateProperty(managingImagesProp.id, {
      images: filtered,
    });
    if (updated) {
      setManagingImagesProp(updated);
      setMyProperties((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* Top Banner */}
      <div className="bg-gradient-to-r from-brand-navy via-[#10223B] to-[#1E3A5F] text-white py-8 px-4 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange text-white font-black text-2xl flex items-center justify-center shadow-lg">
              {user?.full_name?.charAt(0) || "U"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black">{user?.full_name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold uppercase tracking-wider text-amber-300 border border-white/10">
                  {role === "pg_hostel_owner" ? "PG/Hostel Owner" : `${role} Account`}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                {user?.email} • {user?.phone || "+91 76766 63029 (Hubli-Dharwad)"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/post-property"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-orange to-amber-500 text-brand-navy font-black text-xs shadow-md hover:shadow-lg transition transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" /> POST YOUR PROPERTY
            </Link>
            {role === "admin" && (
              <Link
                href="/admin"
                className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md transition"
              >
                Super Admin Panel
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        {/* =========================================================
            OWNER DASHBOARD OVERVIEW METRICS (When Owner/PG Owner)
        ========================================================= */}
        {isOwner && (
          <div className="mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-black text-brand-navy">Owner Business Summary</h2>
                <p className="text-xs text-slate-500">
                  Real-time status of your Hubli & Dharwad rental units, inquiries, and visibility.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs border border-emerald-200">
                  Status: Premium Verified Host
                </span>
                <Link
                  href="/pricing"
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 text-brand-navy font-bold text-xs hover:bg-amber-400 transition shadow-sm flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Upgrade Plan
                </Link>
              </div>
            </div>

            {/* 7 Required Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Total Properties</span>
                <p className="text-2xl font-black text-brand-navy mt-1">{totalProperties}</p>
                <span className="text-[10px] text-slate-500">Registered</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm bg-gradient-to-br from-white to-emerald-50/40">
                <span className="text-[10px] font-bold text-emerald-700 uppercase">Active Listings</span>
                <p className="text-2xl font-black text-emerald-600 mt-1">{activeListings}</p>
                <span className="text-[10px] text-emerald-600 font-semibold">Live & Verified</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-amber-100 shadow-sm bg-gradient-to-br from-white to-amber-50/40">
                <span className="text-[10px] font-bold text-amber-700 uppercase">Pending Review</span>
                <p className="text-2xl font-black text-amber-600 mt-1">{pendingListings}</p>
                <span className="text-[10px] text-amber-600 font-semibold">Under Admin Check</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-rose-100 shadow-sm bg-gradient-to-br from-white to-rose-50/40">
                <span className="text-[10px] font-bold text-rose-700 uppercase">Rejected</span>
                <p className="text-2xl font-black text-rose-600 mt-1">{rejectedListings}</p>
                <span className="text-[10px] text-rose-500">Need Updates</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-bold text-purple-700 uppercase">Property Views</span>
                <p className="text-2xl font-black text-purple-700 mt-1">{totalViews}</p>
                <span className="text-[10px] text-slate-500">Tenant Visits</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-[10px] font-bold text-brand-blue uppercase">Enquiries</span>
                <p className="text-2xl font-black text-brand-blue mt-1">{totalEnquiries}</p>
                <span className="text-[10px] text-slate-500">Direct Inquiries</span>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm col-span-2 sm:col-span-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Subscription</span>
                <p className="text-sm font-black text-brand-navy mt-1 truncate">Annual Pro</p>
                <span className="text-[10px] text-emerald-600 font-bold">Active till Dec 2027</span>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            PROPERTY SEEKER QUICK SEARCH HUB (When Seeker)
        ========================================================= */}
        {!isOwner && (
          <div className="mb-8 p-6 bg-white rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-black text-brand-navy">Explore Rental Properties in Hubli & Dharwad</h2>
              <p className="text-xs text-slate-500">
                Direct owner contacts, verified photos, zero brokerage on rentals, PGs & hostels.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <Link
                href="/properties?category=independent_house"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition text-center group bg-slate-50/50 hover:bg-blue-50/30"
              >
                <Home className="w-6 h-6 text-brand-navy group-hover:text-brand-blue mx-auto mb-1.5" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">Houses for Rent</span>
              </Link>

              <Link
                href="/properties?category=pg"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition text-center group bg-slate-50/50 hover:bg-blue-50/30"
              >
                <Building2 className="w-6 h-6 text-brand-navy group-hover:text-brand-blue mx-auto mb-1.5" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">PGs with Food</span>
              </Link>

              <Link
                href="/properties?category=hostel"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition text-center group bg-slate-50/50 hover:bg-blue-50/30"
              >
                <Building2 className="w-6 h-6 text-brand-navy group-hover:text-brand-blue mx-auto mb-1.5" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">Student Hostels</span>
              </Link>

              <Link
                href="/properties?category=flat"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition text-center group bg-slate-50/50 hover:bg-blue-50/30"
              >
                <Building2 className="w-6 h-6 text-brand-navy group-hover:text-brand-blue mx-auto mb-1.5" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">Apartments</span>
              </Link>

              <Link
                href="/properties?category=commercial"
                className="p-4 rounded-2xl border border-slate-200 hover:border-brand-blue hover:shadow-md transition text-center group bg-slate-50/50 hover:bg-blue-50/30"
              >
                <Briefcase className="w-6 h-6 text-brand-navy group-hover:text-brand-blue mx-auto mb-1.5" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-blue">Commercial Shops</span>
              </Link>
            </div>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 border-b border-slate-200 pb-4 mb-8">
          {isOwner && (
            <button
              onClick={() => setActiveTab("listings")}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
                activeTab === "listings"
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <Building2 className="w-4 h-4 text-brand-orange" />
              <span>My Properties ({myProperties.length})</span>
            </button>
          )}

          {isOwner && (
            <button
              onClick={() => setActiveTab("enquiries")}
              className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
                activeTab === "enquiries"
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <MessageCircle className="w-4 h-4 text-brand-blue" />
              <span>Enquiries Received ({receivedEnquiries.length})</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab("favorites")}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === "favorites"
                ? "bg-brand-navy text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Heart className="w-4 h-4 text-rose-500" />
            <span>Saved Favorites ({favoriteProperties.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("sent_enquiries")}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === "sent_enquiries"
                ? "bg-brand-navy text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>My Sent Enquiries ({sentEnquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("recent")}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === "recent"
                ? "bg-brand-navy text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Eye className="w-4 h-4 text-purple-600" />
            <span>Recently Visited ({recentlyViewed.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 shrink-0 ${
              activeTab === "profile"
                ? "bg-brand-navy text-white shadow-md"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <User className="w-4 h-4 text-emerald-600" />
            <span>Profile & Account</span>
          </button>
        </div>

        {/* =========================================================
            TAB 1: MY LISTINGS (OWNER / PG HOSTEL OWNER)
        ========================================================= */}
        {activeTab === "listings" && isOwner && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-brand-navy">Managed Properties</h2>
                <p className="text-xs text-slate-500">
                  Update rates, edit descriptions, manage real photographs, or delete listings.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/pricing"
                  className="px-4 py-2 rounded-xl bg-amber-500 text-brand-navy font-bold text-xs hover:bg-amber-400 transition flex items-center gap-1.5 shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Upgrade to Premium
                </Link>
                <Link
                  href="/post-property"
                  className="px-4 py-2 rounded-xl bg-brand-navy text-white font-bold text-xs hover:bg-brand-blue transition flex items-center gap-1.5 shadow-sm"
                >
                  <PlusCircle className="w-4 h-4 text-brand-orange" /> Add New Property
                </Link>
              </div>
            </div>

            {myProperties.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-slate-200">
                <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-base font-bold text-slate-700">No properties posted yet</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Have a house, PG, flat or shop in Hubli or Dharwad? Post your first listing for free!
                </p>
                <Link
                  href="/post-property"
                  className="inline-block px-6 py-2.5 rounded-xl bg-brand-orange text-brand-navy font-bold text-xs shadow-md"
                >
                  POST YOUR PROPERTY
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myProperties.map((prop) => (
                  <div
                    key={prop.id}
                    className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm flex flex-col justify-between hover:shadow-md transition"
                  >
                    <div>
                      <div className="relative h-48 w-full bg-slate-100">
                        <Image
                          src={prop.images[0] || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600"}
                          alt={prop.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-3 left-3">
                          {prop.status === "approved" && (
                            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold shadow-sm">
                              <CheckCircle2 className="w-3 h-3" /> Approved & Live
                            </span>
                          )}
                          {prop.status === "pending_approval" && (
                            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-brand-navy text-[10px] font-bold shadow-sm">
                              <Clock className="w-3 h-3" /> Verification Pending
                            </span>
                          )}
                          {prop.status === "rejected" && (
                            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-600 text-white text-[10px] font-bold shadow-sm">
                              <XCircle className="w-3 h-3" /> Needs Revision
                            </span>
                          )}
                          {prop.status === "draft" && (
                            <span className="px-2.5 py-1 rounded-full bg-slate-600 text-white text-[10px] font-bold">
                              Draft
                            </span>
                          )}
                        </div>

                        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-white text-[11px] font-bold flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5 text-brand-orange" />
                          <span>{prop.views_count || 14} views</span>
                        </div>
                      </div>

                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-2.5 py-0.5 rounded">
                            {prop.category.replace("_", " ")} • {prop.city}
                          </span>
                          <span className="text-xs text-slate-400">{prop.images.length} photos</span>
                        </div>
                        <h3 className="font-bold text-base text-slate-900 line-clamp-1">{prop.title}</h3>
                        <p className="text-xs text-slate-500 line-clamp-1">{prop.locality}, {prop.city}</p>
                        <div className="flex items-baseline justify-between pt-1">
                          <p className="text-lg font-black text-brand-navy">
                            ₹{prop.price.toLocaleString("en-IN")}
                            <span className="text-xs font-normal text-slate-500">/mo</span>
                          </p>
                          {prop.security_deposit ? (
                            <span className="text-[11px] text-slate-500">
                              Deposit: ₹{prop.security_deposit.toLocaleString("en-IN")}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons: Edit, Manage Images, Delete, View Public */}
                    <div className="p-4 bg-slate-50/60 border-t border-slate-100 flex flex-col gap-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleOpenEdit(prop)}
                          className="flex-1 py-1.5 px-2.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
                        >
                          <Edit className="w-3.5 h-3.5 text-brand-blue" /> Edit Property
                        </button>

                        <button
                          onClick={() => handleOpenImageManager(prop)}
                          className="flex-1 py-1.5 px-2.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 hover:bg-slate-100 transition flex items-center justify-center gap-1.5"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-purple-600" /> Manage Images
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <Link
                          href={`/properties/${prop.id}`}
                          className="text-brand-blue font-bold hover:underline flex items-center gap-1 text-[11px]"
                        >
                          <ExternalLink className="w-3 h-3" /> Public View
                        </Link>

                        <button
                          onClick={() => handleDeleteListing(prop.id)}
                          className="text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1 text-[11px] hover:bg-rose-50 px-2 py-1 rounded"
                        >
                          <Trash2 className="w-3 h-3" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 2: RECEIVED ENQUIRIES (FOR OWNER)
        ========================================================= */}
        {activeTab === "enquiries" && isOwner && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Tenant & Seeker Inquiries Received</h2>
              <p className="text-xs text-slate-500">
                Direct leads from people looking to rent your properties in Hubli & Dharwad.
              </p>
            </div>

            {receivedEnquiries.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No inquiries yet</p>
                <p className="text-xs text-slate-400">
                  When seekers contact your property through WhatsApp or Visit Schedule, leads will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {receivedEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-sm text-slate-900">{enq.sender_name}</span>
                        <span className="px-2 py-0.5 rounded bg-blue-50 text-brand-blue text-[10px] font-bold">
                          {enq.status.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-brand-navy font-bold">Listing: {enq.property_title}</p>
                      <p className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        &ldquo;{enq.message}&rdquo;
                      </p>
                      {enq.preferred_visit_date && (
                        <p className="text-[11px] text-purple-700 font-bold flex items-center gap-1">
                          📅 Scheduled Inspection Date: {enq.preferred_visit_date}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={`https://wa.me/${enq.sender_phone.replace(/[^0-9]/g, "")}?text=Hi%20${encodeURIComponent(enq.sender_name)},%20thank%20you%20for%20your%20interest%20in%20my%20property%20on%20Namma%20Property.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                      </a>
                      <a
                        href={`tel:${enq.sender_phone}`}
                        className="px-4 py-2 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                      >
                        <Phone className="w-3.5 h-3.5 text-brand-orange" /> Call {enq.sender_phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB: SENT ENQUIRIES (FOR SEEKER / TENANT HISTORY)
        ========================================================= */}
        {activeTab === "sent_enquiries" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">My Contact & Visit Inquiries</h2>
              <p className="text-xs text-slate-500">
                Track your sent visit requests and conversations with Hubli & Dharwad landlords.
              </p>
            </div>

            {sentEnquiries.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No inquiry history found</p>
                <p className="text-xs text-slate-400 mb-4">
                  When you send visit requests on any property, your logs will appear here.
                </p>
                <Link
                  href="/properties"
                  className="px-5 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold"
                >
                  Find Properties Now
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {sentEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">{enq.property_title}</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                          SENT
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">Your message: &ldquo;{enq.message}&rdquo;</p>
                      {enq.preferred_visit_date && (
                        <p className="text-xs text-brand-blue font-semibold">
                          📅 Requested Visit: {enq.preferred_visit_date}
                        </p>
                      )}
                    </div>

                    <Link
                      href={`/properties/${enq.property_id}`}
                      className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1 shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Revisit Listing
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 3: SAVED FAVORITES
        ========================================================= */}
        {activeTab === "favorites" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-brand-navy">Saved Favorite Properties</h2>
                <p className="text-xs text-slate-500">
                  Houses, PGs and apartments shortlisted for easy comparison and owner contact.
                </p>
              </div>
              <Link
                href="/compare"
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-brand-navy font-bold text-xs shadow-sm"
              >
                Compare Side-by-Side
              </Link>
            </div>

            {favoriteProperties.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Heart className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No favorite properties saved yet</p>
                <p className="text-xs text-slate-400 mb-4">
                  Click the heart icon on any Hubli or Dharwad property card to save it here.
                </p>
                <Link
                  href="/properties"
                  className="inline-block px-5 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold shadow-md hover:bg-brand-blue transition"
                >
                  Explore Verified Properties
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteProperties.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 4: RECENTLY VIEWED
        ========================================================= */}
        {activeTab === "recent" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Recently Visited Properties</h2>
              <p className="text-xs text-slate-500">Properties you inspected recently in Hubli-Dharwad.</p>
            </div>

            {recentlyViewed.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                <Eye className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700">No recently viewed properties</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentlyViewed.map((prop) => (
                  <PropertyCard key={prop.id} property={prop} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 5: PROFILE & ROLE CONTROLS (ALL 4 ROLES SUPPORTED)
        ========================================================= */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-2xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-brand-navy">Profile & Account Role</h2>
              <p className="text-xs text-slate-500">
                Manage your user persona. Seamlessly test Seeker, Owner, PG/Hostel Owner, or Admin privileges.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Full Name</label>
                <input
                  type="text"
                  readOnly
                  value={user?.full_name || "Vinayak S Naregal"}
                  className="w-full p-3 bg-slate-50 border rounded-xl font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Email Address</label>
                <input
                  type="email"
                  readOnly
                  value={user?.email || "vinayaknaregal7777@gmail.com"}
                  className="w-full p-3 bg-slate-50 border rounded-xl font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Contact Phone</label>
                <input
                  type="text"
                  readOnly
                  value={user?.phone || "+91 76766 63029"}
                  className="w-full p-3 bg-slate-50 border rounded-xl font-semibold text-slate-800"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-2">Switch Active Persona</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: "seeker", label: "Property Seeker" },
                      { id: "owner", label: "Property Owner" },
                      { id: "pg_hostel_owner", label: "PG/Hostel Owner" },
                      { id: "admin", label: "Administrator" },
                    ] as { id: UserRole; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      onClick={() => switchDemoRole(r.id)}
                      className={`p-3 rounded-xl font-bold border transition text-center ${
                        role === r.id
                          ? "bg-brand-navy text-white border-brand-navy shadow-md"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================
          MODAL: EDIT PROPERTY
      ========================================================= */}
      {editingProp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-lg text-brand-navy">Edit Property Details</h3>
              <button
                onClick={() => setEditingProp(null)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Title</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Monthly Rent (₹)</label>
                  <input
                    type="number"
                    value={editPrice}
                    onChange={(e) => setEditPrice(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Security Deposit (₹)</label>
                  <input
                    type="number"
                    value={editDeposit}
                    onChange={(e) => setEditDeposit(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Description</label>
                <textarea
                  rows={4}
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border rounded-xl"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t">
              <button
                onClick={() => setEditingProp(null)}
                className="px-4 py-2 rounded-xl text-slate-600 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-5 py-2 rounded-xl bg-brand-navy text-white font-bold text-xs shadow-md hover:bg-brand-blue"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================
          MODAL: MANAGE IMAGES
      ========================================================= */}
      {managingImagesProp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-4 animate-in zoom-in-95">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-brand-navy">Manage Photographs</h3>
                <p className="text-xs text-slate-500">{managingImagesProp.title}</p>
              </div>
              <button
                onClick={() => setManagingImagesProp(null)}
                className="p-1 rounded-full text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="Paste direct image URL (jpg, png, webp)..."
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  className="flex-1 p-2.5 bg-slate-50 border rounded-xl text-xs"
                />
                <button
                  onClick={handleAddImage}
                  className="px-4 py-2.5 rounded-xl bg-brand-navy text-white font-bold text-xs shrink-0 flex items-center gap-1"
                >
                  <PlusCircle className="w-3.5 h-3.5 text-brand-orange" /> Add
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 max-h-64 overflow-y-auto p-1">
                {managingImagesProp.images.map((img, idx) => (
                  <div
                    key={idx}
                    className="relative group h-24 rounded-xl overflow-hidden border border-slate-200"
                  >
                    <Image src={img} alt="Property" fill className="object-cover" />
                    {idx === 0 && (
                      <span className="absolute top-1 left-1 bg-amber-500 text-brand-navy text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                        Cover
                      </span>
                    )}

                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1.5">
                      {idx !== 0 && (
                        <button
                          onClick={() => handleSetCoverImage(img)}
                          title="Set as Cover Image"
                          className="p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/40"
                        >
                          <Star className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteImage(img)}
                        title="Remove Image"
                        className="p-1.5 rounded-lg bg-rose-600/80 text-white hover:bg-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t">
              <button
                onClick={() => setManagingImagesProp(null)}
                className="px-5 py-2 rounded-xl bg-brand-navy text-white font-bold text-xs"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}