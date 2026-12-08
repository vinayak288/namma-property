"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Building2,
  Home,
  CheckCircle2,
  ShieldCheck,
  ChevronRight,
  Filter,
  Phone,
  MessageCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { getProperties } from "@/lib/db";
import { Property, City, PropertyCategory } from "@/types";

export interface SeoLandingConfig {
  title: string;
  metaH1: string;
  subtitle: string;
  city: City;
  category?: PropertyCategory | "all_rent" | "all_lease";
  localities: string[];
  canonicalUrl: string;
  averageRentText: string;
  introDescription: string;
  faqs: { question: string; answer: string }[];
  popularFeatures: string[];
}

export default function SeoLandingPage({ config }: { config: SeoLandingConfig }) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedLocality, setSelectedLocality] = useState<string>("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilteredProperties() {
      setLoading(true);
      const all = await getProperties({ city: config.city });

      let filtered = all;

      if (config.category === "all_rent") {
        filtered = filtered.filter((p) => p.listing_type === "rent");
      } else if (config.category === "all_lease") {
        filtered = filtered.filter((p) => p.listing_type === "lease" || p.price > 15000);
      } else if (config.category === "pg") {
        filtered = filtered.filter((p) => p.category === "pg");
      } else if (config.category === "hostel") {
        filtered = filtered.filter(
          (p) =>
            p.category === "hostel" ||
            p.category === "boys_hostel" ||
            p.category === "girls_hostel" ||
            p.category === "pg"
        );
      } else if (config.category) {
        filtered = filtered.filter((p) => p.category === config.category);
      }

      setProperties(filtered);
      setLoading(false);
    }
    loadFilteredProperties();
  }, [config]);

  const displayedProperties =
    selectedLocality === "All"
      ? properties
      : properties.filter((p) => p.locality.toLowerCase() === selectedLocality.toLowerCase());

  // JSON-LD Schemas for Search Engines
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: displayedProperties.slice(0, 10).map((prop, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "RealEstateListing",
        name: prop.title,
        url: `https://www.nammaproperty.in/properties/${prop.id}`,
        image: prop.images[0],
        price: prop.price,
        priceCurrency: "INR",
        address: {
          "@type": "PostalAddress",
          addressLocality: prop.locality,
          addressRegion: prop.city,
          addressCountry: "IN",
        },
      },
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: config.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.nammaproperty.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: config.city,
        item: `https://www.nammaproperty.in/properties?city=${config.city}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: config.metaH1,
        item: `https://www.nammaproperty.in${config.canonicalUrl}`,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      {/* Inject Search Engine JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      {/* Hero / Header Section */}
      <section className="bg-gradient-to-r from-brand-navy via-[#10223B] to-[#1E3A5F] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300">
            <Link href="/" className="hover:text-brand-orange transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <Link href={`/properties?city=${config.city}`} className="hover:text-brand-orange transition">
              {config.city} Properties
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-brand-orange font-bold truncate">{config.metaH1}</span>
          </nav>

          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider border border-white/10">
              <Sparkles className="w-3.5 h-3.5" /> 100% Verified Direct Landlord Listings
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
              {config.metaH1}
            </h1>
            <p className="text-sm sm:text-base text-slate-200">{config.subtitle}</p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Zero Brokerage Direct Contact
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-4 h-4 text-brand-orange" /> Verified Real Photographs
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-xl border border-white/10">
              <Info className="w-4 h-4 text-brand-blue" /> {config.averageRentText}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
        {/* Locality Quick Filter Pills */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
          <span className="text-xs font-black text-slate-400 uppercase tracking-wider block">
            Filter by Popular {config.city} Neighborhoods:
          </span>
          <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1">
            <button
              onClick={() => setSelectedLocality("All")}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                selectedLocality === "All"
                  ? "bg-brand-navy text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All {config.city} ({properties.length})
            </button>
            {config.localities.map((loc) => {
              const count = properties.filter((p) => p.locality.toLowerCase() === loc.toLowerCase()).length;
              return (
                <button
                  key={loc}
                  onClick={() => setSelectedLocality(loc)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                    selectedLocality.toLowerCase() === loc.toLowerCase()
                      ? "bg-brand-navy text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {loc} {count > 0 && `(${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Property Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-brand-navy">
              Available Properties in {selectedLocality === "All" ? config.city : selectedLocality}
            </h2>
            <span className="text-xs font-bold text-slate-500">
              Showing {displayedProperties.length} verified listings
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-80 bg-white rounded-3xl animate-pulse border border-slate-200" />
              ))}
            </div>
          ) : displayedProperties.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto" />
              <h3 className="text-base font-bold text-slate-800">No properties in this locality right now</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Are you a landlord in {selectedLocality}? Be the first to list your property and get direct calls from tenants!
              </p>
              <Link
                href="/post-property"
                className="inline-block px-5 py-2.5 rounded-xl bg-brand-orange text-brand-navy font-bold text-xs shadow-md"
              >
                POST YOUR PROPERTY FREE
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          )}
        </div>

        {/* SEO Editorial / Local Guide Section */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-brand-navy">
              About Living & Renting in {config.city}: Local Neighborhood Insights
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {config.introDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            {config.popularFeatures.map((feat, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span className="text-xs font-bold text-slate-800">{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs Section with FAQPage Schema */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-brand-orange" />
            <h2 className="text-xl sm:text-2xl font-black text-brand-navy">
              Frequently Asked Questions (FAQs)
            </h2>
          </div>

          <div className="space-y-4">
            {config.faqs.map((faq, index) => (
              <div key={index} className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <h3 className="font-bold text-sm text-brand-navy">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Landlord Call to Action */}
        <section className="bg-gradient-to-r from-brand-navy to-brand-blue rounded-3xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h3 className="text-2xl font-black">Own a house, flat or PG in {config.city}?</h3>
            <p className="text-xs sm:text-sm text-slate-200">
              List on Namma Property in under 3 minutes with real photos. Reach genuine tenants without paying high broker commission.
            </p>
          </div>
          <Link
            href="/post-property"
            className="px-6 py-3.5 rounded-2xl bg-brand-orange text-brand-navy font-black text-xs sm:text-sm hover:bg-amber-400 transition shadow-lg shrink-0 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" /> POST YOUR PROPERTY FREE
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}