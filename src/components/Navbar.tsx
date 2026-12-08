"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Home,
  PlusCircle,
  Heart,
  Scale,
  Shield,
  User,
  LogOut,
  LogIn,
  UserPlus,
  Menu,
  X,
  Phone,
  Sparkles,
  MapPin,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { usePropertyState } from "@/lib/property-context";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const pathname = usePathname();
  const { user, role, switchDemoRole, logout, openAuthModal } = useAuth();
  const { favorites, comparedProperties } = usePropertyState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Explore Properties", href: "/properties" },
    { label: "PGs in Hubli-Dharwad", href: "/pg-in-hubli" },
    { label: "Hostels", href: "/hostels-in-hubli" },
    { label: "Rent Houses", href: "/rent-in-hubli" },
    { label: "Pricing & Plans", href: "/pricing" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-brand-navy border-b border-white/10 shadow-lg backdrop-blur-md">
        {/* Top Bar for Hubli-Dharwad Local Support */}
        <div className="hidden md:flex justify-between items-center px-6 py-1.5 text-xs text-slate-300 border-b border-white/5 bg-black/20">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5 text-brand-orange font-medium">
              <MapPin className="w-3.5 h-3.5" />
              Hubli & Dharwad Dedicated Real Estate Marketplace
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">Vidyanagar • Keshwapur • Saptapur • Malmaddi • SDM Area</span>
          </div>
          <div className="flex items-center space-x-4">
            <a href="tel:+917676663029" className="flex items-center gap-1 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-brand-orange" />
              Local Helpline: +91 76766 63029
            </a>
            <span>•</span>
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> 100% Verified Local Owners
            </span>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white shadow-brand-glow group-hover:scale-105 transition-transform">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl font-black tracking-tight text-white font-sans">
                    NAMMA <span className="text-brand-orange">PROPERTY</span>
                  </span>
                  <span className="bg-white/10 text-[10px] text-amber-300 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                    Hubli-Dharwad
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                  Find Your Space. Find Your Home.
                </p>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden xl:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? "text-brand-orange bg-white/10 shadow-inner"
                        : "text-slate-200 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons & Profile Controls */}
            <div className="hidden sm:flex items-center space-x-3">
              {/* Compare Badge */}
              <Link
                href="/compare"
                className="relative p-2.5 rounded-xl bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition border border-white/5"
                title="Compare Properties"
              >
                <Scale className="w-4 h-4" />
                {comparedProperties.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-blue text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-brand-navy">
                    {comparedProperties.length}
                  </span>
                )}
              </Link>

              {/* Favorites Badge */}
              <Link
                href="/dashboard?tab=favorites"
                className="relative p-2.5 rounded-xl bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition border border-white/5"
                title="Saved Favorites"
              >
                <Heart className="w-4 h-4 text-rose-400" />
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-brand-navy">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Quick Persona Switcher */}
              <div className="relative">
                <button
                  onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-brand-blue/20 to-brand-orange/20 border border-white/10 text-xs font-semibold text-slate-200 hover:border-brand-orange/50 transition"
                  title="Switch Persona"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                  <span className="hidden md:inline">Role:</span>
                  <span className="text-amber-400 capitalize font-bold">{role.replace("_", " ")}</span>
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </button>

                {roleDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-brand-navy border border-white/15 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2">
                    <div className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-white/10">
                      Select User Persona
                    </div>
                    <button
                      onClick={() => {
                        switchDemoRole("seeker");
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-white/10 transition ${
                        role === "seeker" ? "text-brand-orange font-bold" : "text-slate-300"
                      }`}
                    >
                      <span>Property Seeker (Tenant)</span>
                      {role === "seeker" && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => {
                        switchDemoRole("owner");
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-white/10 transition ${
                        role === "owner" ? "text-brand-orange font-bold" : "text-slate-300"
                      }`}
                    >
                      <span>Property Owner (House/Flat)</span>
                      {role === "owner" && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => {
                        switchDemoRole("pg_hostel_owner");
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-white/10 transition ${
                        role === "pg_hostel_owner" ? "text-brand-orange font-bold" : "text-slate-300"
                      }`}
                    >
                      <span>PG / Hostel Operator</span>
                      {role === "pg_hostel_owner" && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => {
                        switchDemoRole("admin");
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-white/10 transition ${
                        role === "admin" ? "text-brand-orange font-bold" : "text-slate-300"
                      }`}
                    >
                      <span>Admin (Vinayak S Naregal)</span>
                      {role === "admin" && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>

              {/* User Auth Buttons or Profile Dropdown */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2 p-1.5 pl-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 text-xs font-semibold transition"
                  >
                    <div className="w-6 h-6 rounded-lg bg-brand-orange text-brand-navy font-black text-xs flex items-center justify-center">
                      {user.full_name?.charAt(0) || "U"}
                    </div>
                    <span className="max-w-[100px] truncate">{user.full_name.split(" ")[0]}</span>
                    <ChevronDown className="w-3 h-3 text-slate-400" />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white text-slate-800 shadow-2xl py-2 z-50 border border-slate-200 animate-in fade-in">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="font-bold text-xs truncate text-brand-navy">{user.full_name}</p>
                        <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                      </div>

                      {role === "admin" ? (
                        <Link
                          href="/admin"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs hover:bg-slate-50 font-bold text-purple-700"
                        >
                          <Shield className="w-4 h-4" /> Admin Portal
                        </Link>
                      ) : (
                        <Link
                          href="/dashboard"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-xs hover:bg-slate-50 font-semibold"
                        >
                          <User className="w-4 h-4 text-brand-blue" /> Dashboard
                        </Link>
                      )}

                      <Link
                        href="/dashboard?tab=enquiries"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs hover:bg-slate-50"
                      >
                        Enquiries History
                      </Link>

                      <button
                        onClick={() => {
                          logout();
                          setUserMenuOpen(false);
                        }}
                        className="w-full text-left flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 font-semibold border-t border-slate-100 mt-1"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openAuthModal("signin")}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-200 hover:text-white hover:bg-white/10 transition"
                  >
                    <LogIn className="w-3.5 h-3.5 text-brand-orange" />
                    Sign In
                  </button>
                  <button
                    onClick={() => openAuthModal("signup")}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition border border-white/15"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-amber-400" />
                    Sign Up
                  </button>
                </div>
              )}

              {/* POST YOUR PROPERTY (PROMINENT CTA) */}
              <Link
                href="/post-property"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-orange to-amber-500 hover:from-amber-500 hover:to-brand-orange text-brand-navy font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-brand-glow transition transform hover:-translate-y-0.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>POST YOUR PROPERTY</span>
                <span className="bg-brand-navy text-white text-[9px] px-1.5 py-0.5 rounded font-black">
                  FREE
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex sm:hidden items-center space-x-2">
              <Link
                href="/post-property"
                className="px-3 py-1.5 rounded-lg bg-brand-orange text-brand-navy font-black text-[11px] uppercase tracking-wider"
              >
                POST PROPERTY
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-white/10 bg-brand-navy px-4 pt-3 pb-6 space-y-3">
            {/* Mobile Auth row */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              {user ? (
                <div className="flex items-center justify-between w-full">
                  <div>
                    <p className="font-bold text-xs text-white">{user.full_name}</p>
                    <p className="text-[10px] text-amber-300 capitalize">{role.replace("_", " ")}</p>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs text-rose-400 font-bold"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 w-full">
                  <button
                    onClick={() => {
                      openAuthModal("signin");
                      setMobileMenuOpen(false);
                    }}
                    className="py-2 text-center text-xs font-bold rounded-lg bg-white/10 text-white"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      openAuthModal("signup");
                      setMobileMenuOpen(false);
                    }}
                    className="py-2 text-center text-xs font-bold rounded-lg bg-brand-orange text-brand-navy"
                  >
                    Sign Up
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-xs font-semibold text-slate-200 hover:bg-white/10"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-2 flex flex-col space-y-2">
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold"
              >
                My Dashboard
              </Link>
              {role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                >
                  Admin Control Room
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Global Auth Modal */}
      <AuthModal />
    </>
  );
}
