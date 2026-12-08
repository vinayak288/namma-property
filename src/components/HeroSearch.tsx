"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  Home,
  IndianRupee,
  BedDouble,
  SlidersHorizontal,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function HeroSearch() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<string>("rent");
  const [city, setCity] = useState<string>("All");
  const [locality, setLocality] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [maxBudget, setMaxBudget] = useState<string>("");
  const [bedrooms, setBedrooms] = useState<string>("");
  const [furnishing, setFurnishing] = useState<string>("");

  const tabs = [
    { id: "rent", label: "Rent" },
    { id: "pg", label: "PG / Co-Living" },
    { id: "hostel", label: "Hostel (Boys/Girls)" },
    { id: "commercial", label: "Commercial / Office" },
    { id: "buy", label: "Buy" },
    { id: "lease", label: "Lease" },
  ];

  const localitiesByCity: Record<string, string[]> = {
    Hubli: [
      "Vidyanagar",
      "Keshwapur",
      "Deshpande Nagar",
      "Gokul Road",
      "Navanagar",
      "Unkal",
      "Shirur Park",
      "Akshay Colony",
      "Old Hubli",
      "Hosur",
    ],
    Dharwad: [
      "Saptapur",
      "Malmaddi",
      "Jubilee Circle",
      "Vidyagiri",
      "SDM College area",
      "Karnataka University area",
      "Navalgund Road",
      "Gandhi Nagar",
    ],
  };

  const getAvailableLocalities = () => {
    if (city === "Hubli") return localitiesByCity.Hubli;
    if (city === "Dharwad") return localitiesByCity.Dharwad;
    return [...localitiesByCity.Hubli, ...localitiesByCity.Dharwad];
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();

    if (activeTab === "pg") {
      params.set("category", "pg");
    } else if (activeTab === "hostel") {
      params.set("category", "boys_hostel");
    } else if (activeTab === "commercial") {
      params.set("category", "commercial");
    } else if (category) {
      params.set("category", category);
    }

    if (activeTab === "buy") params.set("type", "sale");
    else if (activeTab === "lease") params.set("type", "lease");
    else params.set("type", "rent");

    if (city !== "All") params.set("city", city);
    if (locality) params.set("locality", locality);
    if (maxBudget) params.set("maxPrice", maxBudget);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (furnishing) params.set("furnishing", furnishing);

    router.push(`/properties?${params.toString()}`);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto -mt-16 sm:-mt-20 z-20 px-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden">
        {/* Search Tab Header */}
        <div className="flex overflow-x-auto no-scrollbar border-b border-slate-100 bg-slate-50/80 p-2 gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id === "pg") setCategory("pg");
                else if (tab.id === "hostel") setCategory("girls_hostel");
                else if (tab.id === "commercial") setCategory("commercial");
                else setCategory("");
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeTab === tab.id
                  ? "bg-brand-navy text-white shadow-md scale-102"
                  : "text-slate-600 hover:text-brand-navy hover:bg-slate-200/60"
              }`}
            >
              {tab.id === "pg" && <Sparkles className="w-3.5 h-3.5 text-brand-orange" />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Form Fields */}
        <form onSubmit={handleSearch} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* City & Locality */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-brand-orange" /> Location / Locality
              </label>
              <div className="flex gap-2">
                <select
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    setLocality("");
                  }}
                  className="w-1/3 text-xs sm:text-sm py-2.5 px-2 bg-slate-100 border border-slate-200 rounded-xl font-bold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  <option value="All">Both Cities</option>
                  <option value="Hubli">Hubli</option>
                  <option value="Dharwad">Dharwad</option>
                </select>

                <select
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  className="w-2/3 text-xs sm:text-sm py-2.5 px-3 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  <option value="">Select Locality (All)</option>
                  {getAvailableLocalities().map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Property Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <Home className="w-3.5 h-3.5 text-brand-blue" /> Property Type
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs sm:text-sm py-2.5 px-3 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                <option value="">All Categories</option>
                <option value="flat">Apartment / Flat</option>
                <option value="independent_house">Independent House</option>
                <option value="house">Villa / Bungalow</option>
                <option value="pg">PG Accommodation</option>
                <option value="boys_hostel">Boys Hostel</option>
                <option value="girls_hostel">Girls Hostel</option>
                <option value="commercial">Commercial Space / Shop</option>
                <option value="office">Office Space</option>
                <option value="land">Plot / Land</option>
              </select>
            </div>

            {/* Max Budget */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <IndianRupee className="w-3.5 h-3.5 text-emerald-600" /> Max Monthly Budget
              </label>
              <select
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="w-full text-xs sm:text-sm py-2.5 px-3 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue"
              >
                <option value="">Any Budget</option>
                <option value="7000">Up to ₹7,000 (Student/PG)</option>
                <option value="12000">Up to ₹12,000</option>
                <option value="20000">Up to ₹20,000 (1-2 BHK)</option>
                <option value="35000">Up to ₹35,000 (3 BHK/Luxury)</option>
                <option value="75000">Up to ₹75,000 (Commercial)</option>
                <option value="150000">Above ₹1,00,000</option>
              </select>
            </div>

            {/* Bedrooms & Furnishing */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-purple-600" /> Bedrooms / Sharing
              </label>
              <div className="flex gap-2">
                <select
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-1/2 text-xs sm:text-sm py-2.5 px-2 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  <option value="">Any BHK</option>
                  <option value="1">1 BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4+ BHK</option>
                </select>

                <select
                  value={furnishing}
                  onChange={(e) => setFurnishing(e.target.value)}
                  className="w-1/2 text-xs sm:text-sm py-2.5 px-2 bg-slate-100 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue"
                >
                  <option value="">Furnishing</option>
                  <option value="furnished">Furnished</option>
                  <option value="semi-furnished">Semi-Furnished</option>
                  <option value="unfurnished">Unfurnished</option>
                </select>
              </div>
            </div>
          </div>

          {/* Search Trigger Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Verified Phone Numbers
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-brand-orange"></span> Direct Landlord Connect
              </span>
              <span>•</span>
              <span className="hidden md:inline">Zero Brokerage Options</span>
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-brand-orange to-amber-500 hover:from-amber-500 hover:to-brand-orange text-brand-navy font-black text-base shadow-xl hover:shadow-brand-glow transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Search className="w-5 h-5 text-brand-navy" />
              <span>Search Hubli-Dharwad Properties</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
