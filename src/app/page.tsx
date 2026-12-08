"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Home,
  Users,
  Compass,
  Zap,
  PhoneCall,
  Clock,
  Star,
  Award,
  Search,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSearch from "@/components/HeroSearch";
import PropertyCard from "@/components/PropertyCard";
import EnquiryModal from "@/components/EnquiryModal";
import CompareDrawer from "@/components/CompareDrawer";
import FloatingPostButton from "@/components/FloatingPostButton";
import { getProperties, getLocations } from "@/lib/db";
import { Property, LocationItem } from "@/types";

export default function HomePage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [selectedEnquiryProperty, setSelectedEnquiryProperty] = useState<Property | null>(null);

  useEffect(() => {
    async function loadData() {
      const allProps = await getProperties();
      setProperties(allProps);
      setLocations(getLocations());
    }
    loadData();
  }, []);

  const featuredProperties = properties.filter((p) => p.is_featured);
  const rentalHouses = properties.filter((p) => p.category === "house" || p.category === "flat" || p.category === "independent_house");
  const pgAccommodations = properties.filter((p) => p.category === "pg");
  const boysHostels = properties.filter((p) => p.category === "boys_hostel");
  const girlsHostels = properties.filter((p) => p.category === "girls_hostel");
  const commercialProps = properties.filter((p) => p.category === "commercial" || p.category === "shop" || p.category === "office");

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative bg-gradient-to-br from-brand-navy via-[#10223B] to-[#0A1626] text-white pt-16 pb-28 sm:pb-36 px-4 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center space-y-6 relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-brand-orange" />
            <span>Dedicated Real Estate Marketplace for Hubli & Dharwad</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight max-w-4xl mx-auto leading-tight">
            Find Your Perfect Space in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-amber-400 to-yellow-300">
              Hubli & Dharwad
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Discover verified rental homes, PGs, hostels and commercial properties near you. Connect directly with owners with zero brokerage hassle.
          </p>

          {/* City Quick Pills */}
          <div className="flex flex-wrap justify-center items-center gap-3 pt-2">
            <Link
              href="/properties?city=Hubli"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-bold text-white transition flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-brand-orange" />
              <span>Explore Hubli (10 Localities)</span>
            </Link>
            <Link
              href="/properties?city=Dharwad"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-bold text-white transition flex items-center gap-1.5"
            >
              <MapPin className="w-3.5 h-3.5 text-brand-blue" />
              <span>Explore Dharwad (8 Localities)</span>
            </Link>
            <Link
              href="/properties?category=boys_hostel"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-xs font-bold text-amber-300 transition"
            >
              Student PGs & Hostels
            </Link>
          </div>

          {/* Key Metrics Ribbon */}
          <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black text-white">500+</p>
              <p className="text-xs text-slate-300">Active Verified Listings</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black text-brand-orange">18</p>
              <p className="text-xs text-slate-300">Hubli-Dharwad Localities</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black text-white">0%</p>
              <p className="text-xs text-slate-300">Brokerage Option</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <p className="text-2xl sm:text-3xl font-black text-emerald-400">100%</p>
              <p className="text-xs text-slate-300">Owner Contact Privacy</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LARGE PROPERTY SEARCH COMPONENT */}
      <HeroSearch />

      {/* 3. POPULAR LOCATIONS SECTION */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
              Twin Cities Prime Zones
            </span>
            <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
              Popular Localities in Hubli & Dharwad
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Find rentals, student hostels, and commercial hubs near your college, office or highway.
            </p>
          </div>
          <Link
            href="/properties"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-navy transition"
          >
            <span>View all 18 localities</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {locations.slice(0, 6).map((loc) => (
            <Link
              key={loc.id}
              href={`/properties?city=${loc.city}&locality=${encodeURIComponent(loc.name)}`}
              className="group relative h-48 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 border border-slate-200"
            >
              <Image
                src={loc.image_url || "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600"}
                alt={loc.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-black/40 px-2 py-0.5 rounded-full inline-block mb-1">
                  {loc.city}
                </span>
                <h3 className="font-black text-base leading-tight group-hover:text-brand-orange transition">
                  {loc.name}
                </h3>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  {loc.property_count || 20}+ properties
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PROPERTIES */}
      <section className="py-16 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-amber-100 text-brand-darkOrange">
                  <Sparkles className="w-4 h-4" />
                </span>
                <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                  Hand-Picked Listings
                </span>
              </div>
              <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
                Featured Properties
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Verified prime properties in Hubli & Dharwad with high tenant demand.
              </p>
            </div>
            <Link
              href="/properties?featured=true"
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-navy transition"
            >
              <span>Explore all featured</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProperties.slice(0, 3).map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onEnquire={(p) => setSelectedEnquiryProperty(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOUSES & APARTMENTS FOR RENT */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
              Family & Executive Stays
            </span>
            <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
              Houses & Flats for Rent
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Independent houses and gated community flats across Hubli and Dharwad.
            </p>
          </div>
          <Link
            href="/properties?category=flat"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-navy transition"
          >
            <span>View all rental homes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rentalHouses.slice(0, 3).map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onEnquire={(p) => setSelectedEnquiryProperty(p)}
            />
          ))}
        </div>
      </section>

      {/* 6. PG ACCOMMODATIONS & STUDENT HOSTELS */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                Student & Professional Living
              </span>
              <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
                PG Accommodations & Hostels
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Clean, safe accommodations near BVB (KLE Tech), SDM Medical, and Karnataka University.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-4 md:mt-0">
              <Link
                href="/properties?category=boys_hostel"
                className="px-3.5 py-1.5 rounded-xl bg-blue-100 text-brand-blue font-bold text-xs hover:bg-blue-200 transition"
              >
                Boys Hostels
              </Link>
              <Link
                href="/properties?category=girls_hostel"
                className="px-3.5 py-1.5 rounded-xl bg-purple-100 text-purple-700 font-bold text-xs hover:bg-purple-200 transition"
              >
                Girls Hostels
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...girlsHostels, ...boysHostels, ...pgAccommodations].slice(0, 3).map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                onEnquire={(p) => setSelectedEnquiryProperty(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 7. COMMERCIAL SPACES */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
              Business & Retail Hubs
            </span>
            <h2 className="text-3xl font-black text-brand-navy tracking-tight mt-1">
              Commercial Spaces & Offices
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Prime showrooms, retail shops, and corporate offices on Gokul Road, Deshpande Nagar, and Jubilee Circle.
            </p>
          </div>
          <Link
            href="/properties?category=commercial"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-navy transition"
          >
            <span>View all commercial spaces</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commercialProps.slice(0, 3).map((prop) => (
            <PropertyCard
              key={prop.id}
              property={prop}
              onEnquire={(p) => setSelectedEnquiryProperty(p)}
            />
          ))}
        </div>
      </section>

      {/* 8. WHY CHOOSE NAMMA PROPERTY */}
      <section className="py-20 bg-brand-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">
              Our Core Promise
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
              Why Choose Namma Property?
            </h2>
            <p className="text-sm text-slate-300">
              Unlike generic national portals, Namma Property is built ground-up specifically for the Hubli-Dharwad twin city community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue flex items-center justify-center text-white shadow-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">100% Verified Local Owners</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                All property listings pass through admin verification checks to prevent duplicate, fake, or broker-spam listings.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-brand-orange flex items-center justify-center text-brand-navy shadow-lg">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Deep Local Locality Knowledge</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Search precisely by landmarks: BVB campus, SDM Hospital, Unkal Lake, Vidyagiri, Keshwapur market and more.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 flex items-center justify-center text-white shadow-lg">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Direct WhatsApp & Call Connect</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                No middleman brokers taking heavy commissions. Contact the owner directly via verified WhatsApp or phone call.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center text-white shadow-lg">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-white">Student & Family Friendly</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Dedicated search filters for boys/girls PGs, veg food options, attached bathrooms, gate closing times and rules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. HOW IT WORKS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
            Simple 3-Step Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
            How Namma Property Works
          </h2>
          <p className="text-sm text-slate-500">
            Whether you are looking for your next home or listing your space to rent out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4 p-6 rounded-3xl bg-white border border-slate-200/80 shadow-card">
            <div className="w-16 h-16 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center mx-auto text-xl font-black">
              1
            </div>
            <h3 className="text-lg font-bold text-brand-navy">Search by Hubli-Dharwad Locality</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Filter by Vidyanagar, Saptapur, budget, BHK, or student PG amenities to find matching properties instantly.
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-3xl bg-white border border-slate-200/80 shadow-card">
            <div className="w-16 h-16 rounded-full bg-brand-orange/15 text-brand-orange flex items-center justify-center mx-auto text-xl font-black">
              2
            </div>
            <h3 className="text-lg font-bold text-brand-navy">Check Real Photos & Verified Specs</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Inspect HD photos, exact water supply hours, power backup status, parking, and security deposit details.
            </p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-3xl bg-white border border-slate-200/80 shadow-card">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-black">
              3
            </div>
            <h3 className="text-lg font-bold text-brand-navy">Connect Directly & Move In</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Chat on WhatsApp or schedule a visit. Finalize your rental agreement with complete peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* 10. LIST YOUR PROPERTY CTA BANNER */}
      <section className="py-12 px-4 max-w-7xl mx-auto w-full">
        <div className="relative rounded-3xl bg-gradient-to-r from-brand-navy via-[#1B365D] to-brand-blue p-8 sm:p-12 text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="bg-brand-orange text-brand-navy text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Landlords & PG Operators
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Have a House, Flat, PG or Commercial Space to Rent?
            </h2>
            <p className="text-sm text-slate-200">
              List your property on Namma Property in less than 3 minutes. Reach thousands of verified tenants and students across Hubli and Dharwad.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" /> Free standard listing
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" /> Zero agent fees
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-orange" /> Verified tenant enquiries
              </span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href="/post-property"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-brand-orange to-amber-500 text-brand-navy font-black text-sm shadow-xl hover:shadow-brand-glow transition text-center"
            >
              Post Your Property Free
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition text-center"
            >
              View Owner Plans
            </Link>
          </div>
        </div>
      </section>

      {/* 11. LOCAL TESTIMONIALS */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-wider">
              Community Voices
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
              Loved by Tenants & Owners in the Twin Cities
            </h2>
            <p className="text-sm text-slate-500">
              Here is what students, families, and property owners in Hubli-Dharwad have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-3xl bg-brand-offwhite border border-slate-200 space-y-4">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                &ldquo;As an engineering student at KLE Tech (BVB), finding a good boys PG with Wi-Fi and proper North Karnataka food was tough. Found my Vidyanagar PG on Namma Property in 20 minutes!&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                <div className="w-10 h-10 rounded-full bg-brand-blue/20 text-brand-blue font-bold flex items-center justify-center text-xs">
                  SK
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-navy">Sumeet K.</h4>
                  <p className="text-[11px] text-slate-500">BVB College Student, Vidyanagar</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-brand-offwhite border border-slate-200 space-y-4">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                &ldquo;I have 2 independent flats in Keshwapur. Listed them with Namma Property and both got genuine family tenants without paying 1-month brokerage to middlemen brokers. Excellent platform!&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                <div className="w-10 h-10 rounded-full bg-brand-orange/20 text-brand-darkOrange font-bold flex items-center justify-center text-xs">
                  GH
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-navy">Girish Hiremath</h4>
                  <p className="text-[11px] text-slate-500">Property Owner, Keshwapur Hubli</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-brand-offwhite border border-slate-200 space-y-4">
              <div className="flex text-amber-400 gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed italic">
                &ldquo;We relocated from Bengaluru to Dharwad for university. Namma Property showed us verified homes near Malmaddi with exact distances to stations and schools. Highly recommended!&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-xs">
                  VJ
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-navy">Vandana Joshi</h4>
                  <p className="text-[11px] text-slate-500">Tenant, Malmaddi Dharwad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />

      {/* Interactive Floating CTAs & Modals */}
      <CompareDrawer />
      <FloatingPostButton />

      {selectedEnquiryProperty && (
        <EnquiryModal
          property={selectedEnquiryProperty}
          isOpen={Boolean(selectedEnquiryProperty)}
          onClose={() => setSelectedEnquiryProperty(null)}
        />
      )}
    </div>
  );
}
