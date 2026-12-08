"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  Map as MapIcon,
  X,
  RotateCcw,
  ShieldCheck,
  Building2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import EnquiryModal from "@/components/EnquiryModal";
import CompareDrawer from "@/components/CompareDrawer";
import { getProperties, getLocations } from "@/lib/db";
import { Property, LocationItem } from "@/types";

function PropertiesSearchContent() {
  const searchParams = useSearchParams();

  const [properties, setProperties] = useState<Property[]>([]);
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [selectedEnquiryProperty, setSelectedEnquiryProperty] = useState<Property | null>(null);

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [city, setCity] = useState(searchParams.get("city") || "All");
  const [locality, setLocality] = useState(searchParams.get("locality") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [bedrooms, setBedrooms] = useState(searchParams.get("bedrooms") || "");
  const [furnishing, setFurnishing] = useState(searchParams.get("furnishing") || "");
  const [pgGender, setPgGender] = useState("");
  const [foodOnly, setFoodOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const allProps = await getProperties();
      setProperties(allProps);
      setLocations(getLocations());
    }
    fetchData();
  }, []);

  // Update when URL params change
  useEffect(() => {
    const urlCity = searchParams.get("city");
    if (urlCity) setCity(urlCity);
    const urlLoc = searchParams.get("locality");
    if (urlLoc) setLocality(urlLoc);
    const urlCat = searchParams.get("category");
    if (urlCat) setCategory(urlCat);
  }, [searchParams]);

  const filteredProperties = useMemo(() => {
    return properties
      .filter((p) => {
        // City
        if (city !== "All" && p.city.toLowerCase() !== city.toLowerCase()) return false;
        // Locality
        if (locality && p.locality.toLowerCase() !== locality.toLowerCase()) return false;
        // Category
        if (category) {
          if (category === "pg") {
            if (p.category !== "pg" && p.category !== "boys_hostel" && p.category !== "girls_hostel") return false;
          } else if (category === "commercial") {
            if (p.category !== "commercial" && p.category !== "shop" && p.category !== "office") return false;
          } else if (p.category !== category) {
            return false;
          }
        }
        // Min / Max Price
        if (minPrice && p.price < Number(minPrice)) return false;
        if (maxPrice && p.price > Number(maxPrice)) return false;
        // Bedrooms
        if (bedrooms && p.bedrooms !== Number(bedrooms)) return false;
        // Furnishing
        if (furnishing && p.furnishing !== furnishing) return false;
        // PG Gender
        if (pgGender && p.pg_details && p.pg_details.gender_type !== pgGender) return false;
        // Food
        if (foodOnly && (!p.pg_details || !p.pg_details.food_included)) return false;
        // Verified
        if (verifiedOnly && !p.is_verified) return false;
        // Search Query (Text search across title, locality, address)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matches =
            p.title.toLowerCase().includes(q) ||
            p.locality.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.address.toLowerCase().includes(q);
          if (!matches) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price_low") return a.price - b.price;
        if (sortBy === "price_high") return b.price - a.price;
        if (sortBy === "views") return b.views_count - a.views_count;
        // newest
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [
    properties,
    city,
    locality,
    category,
    minPrice,
    maxPrice,
    bedrooms,
    furnishing,
    pgGender,
    foodOnly,
    verifiedOnly,
    searchQuery,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setCity("All");
    setLocality("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setBedrooms("");
    setFurnishing("");
    setPgGender("");
    setFoodOnly(false);
    setVerifiedOnly(false);
    setSortBy("newest");
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* Search Header Banner */}
      <div className="bg-brand-navy text-white py-8 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Properties in Hubli & Dharwad
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Showing {filteredProperties.length} verified listings in {city === "All" ? "Twin Cities" : city}
            </p>
          </div>

          {/* Search Input Bar */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by college, street, or locality..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/10 text-white placeholder-slate-400 border border-white/20 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* =========================================
              DESKTOP FILTER SIDEBAR
          ========================================== */}
          <aside className="hidden lg:block w-72 shrink-0 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-card sticky top-28 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="font-bold text-sm text-brand-navy flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-brand-blue" /> Filters
              </span>
              <button
                onClick={resetFilters}
                className="text-xs text-brand-orange font-semibold hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* City Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">City</label>
              <div className="grid grid-cols-3 gap-1.5">
                {["All", "Hubli", "Dharwad"].map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      setCity(c);
                      setLocality("");
                    }}
                    className={`py-2 text-xs font-bold rounded-xl border transition ${
                      city === c
                        ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Locality Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Locality</label>
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue font-medium"
              >
                <option value="">All Localities</option>
                {locations
                  .filter((l) => city === "All" || l.city.toLowerCase() === city.toLowerCase())
                  .map((l) => (
                    <option key={l.id} value={l.name}>
                      {l.name} ({l.city})
                    </option>
                  ))}
              </select>
            </div>

            {/* Property Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Property Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue font-medium"
              >
                <option value="">All Categories</option>
                <option value="flat">Apartments & Flats</option>
                <option value="independent_house">Independent Houses</option>
                <option value="house">Villas & Bungalows</option>
                <option value="pg">PG Accommodations</option>
                <option value="boys_hostel">Boys Hostels</option>
                <option value="girls_hostel">Girls Hostels</option>
                <option value="commercial">Commercial & Retail</option>
                <option value="office">Office Spaces</option>
              </select>
            </div>

            {/* Budget Range */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Max Budget (₹/mo)</label>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue font-medium"
              >
                <option value="">Any Amount</option>
                <option value="7000">Up to ₹7,000</option>
                <option value="12000">Up to ₹12,000</option>
                <option value="20000">Up to ₹20,000</option>
                <option value="35000">Up to ₹35,000</option>
                <option value="60000">Up to ₹60,000</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Bedrooms</label>
              <div className="grid grid-cols-4 gap-1">
                {["1", "2", "3", "4"].map((b) => (
                  <button
                    key={b}
                    onClick={() => setBedrooms(bedrooms === b ? "" : b)}
                    className={`py-1.5 text-xs font-bold rounded-lg border transition ${
                      bedrooms === b
                        ? "bg-brand-blue text-white border-brand-blue"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {b} BHK
                  </button>
                ))}
              </div>
            </div>

            {/* Furnishing */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Furnishing</label>
              <select
                value={furnishing}
                onChange={(e) => setFurnishing(e.target.value)}
                className="w-full text-xs py-2.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue font-medium"
              >
                <option value="">Any Furnishing</option>
                <option value="furnished">Fully Furnished</option>
                <option value="semi-furnished">Semi-Furnished</option>
                <option value="unfurnished">Unfurnished</option>
              </select>
            </div>

            {/* PG / Hostel specific filters */}
            {(category === "pg" || category === "boys_hostel" || category === "girls_hostel") && (
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <label className="text-xs font-bold text-purple-700 uppercase tracking-wider">PG Filters</label>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={foodOnly}
                      onChange={(e) => setFoodOnly(e.target.checked)}
                      className="rounded text-brand-blue focus:ring-brand-blue"
                    />
                    <span>Food Included (Veg/Non-Veg)</span>
                  </label>
                </div>
              </div>
            )}

            {/* Verification Tag */}
            <div className="pt-3 border-t border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-emerald-800">
                <input
                  type="checkbox"
                  checked={verifiedOnly}
                  onChange={(e) => setVerifiedOnly(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500"
                />
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verified Properties Only
                </span>
              </label>
            </div>
          </aside>

          {/* =========================================
              RESULTS AREA
          ========================================== */}
          <main className="flex-1 w-full space-y-6">
            {/* Top Filter & View Bar */}
            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Mobile Filter Toggle */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden w-full sm:w-auto px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <SlidersHorizontal className="w-4 h-4" /> Filters & Locality
              </button>

              {/* Active Pills */}
              <div className="hidden sm:flex flex-wrap items-center gap-2 text-xs">
                {city !== "All" && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold flex items-center gap-1">
                    City: {city}
                    <button onClick={() => setCity("All")}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {locality && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold flex items-center gap-1">
                    Locality: {locality}
                    <button onClick={() => setLocality("")}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {category && (
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold flex items-center gap-1">
                    Type: {category}
                    <button onClick={() => setCategory("")}><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>

              {/* View Switcher & Sorting */}
              <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="py-1 px-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 font-semibold text-xs focus:outline-none"
                  >
                    <option value="newest">Newest First</option>
                    <option value="price_low">Price: Low to High</option>
                    <option value="price_high">Price: High to Low</option>
                    <option value="views">Most Viewed</option>
                  </select>
                </div>

                <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === "grid" ? "bg-white text-brand-navy shadow-sm" : "text-slate-500 hover:text-brand-navy"
                    }`}
                    title="Grid View"
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === "list" ? "bg-white text-brand-navy shadow-sm" : "text-slate-500 hover:text-brand-navy"
                    }`}
                    title="List View"
                  >
                    <List className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("map")}
                    className={`p-1.5 rounded-lg transition ${
                      viewMode === "map" ? "bg-white text-brand-navy shadow-sm" : "text-slate-500 hover:text-brand-navy"
                    }`}
                    title="Map View"
                  >
                    <MapIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile Filter Modal/Drawer */}
            {showMobileFilters && (
              <div className="lg:hidden bg-white rounded-3xl p-6 border border-slate-200 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-bold text-sm">Refine Search</h3>
                  <button onClick={() => setShowMobileFilters(false)}>
                    <X className="w-5 h-5 text-slate-500" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">City</label>
                    <div className="grid grid-cols-3 gap-1">
                      {["All", "Hubli", "Dharwad"].map((c) => (
                        <button
                          key={c}
                          onClick={() => {
                            setCity(c);
                            setLocality("");
                          }}
                          className={`py-1.5 rounded-lg font-bold border ${
                            city === c ? "bg-brand-navy text-white" : "border-slate-200 text-slate-700"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Locality</label>
                    <select
                      value={locality}
                      onChange={(e) => setLocality(e.target.value)}
                      className="w-full p-2 bg-slate-50 border rounded-lg"
                    >
                      <option value="">All Localities</option>
                      {locations.map((l) => (
                        <option key={l.id} value={l.name}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2 flex gap-2">
                    <button
                      onClick={resetFilters}
                      className="w-1/2 py-2 rounded-xl border border-slate-200 font-semibold"
                    >
                      Reset
                    </button>
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="w-1/2 py-2 rounded-xl bg-brand-navy text-white font-bold"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* MAP VIEW TAB */}
            {viewMode === "map" && (
              <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-card p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-brand-navy">
                    Hubli & Dharwad Map Coordinates View
                  </h3>
                  <span className="text-xs text-slate-500">
                    Showing {filteredProperties.length} pins
                  </span>
                </div>

                {/* Interactive OpenStreetMap Container */}
                <div className="relative w-full h-96 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <iframe
                    title="Hubli Dharwad Properties Map"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=74.9500%2C15.3000%2C75.2000%2C15.5200&layer=mapnik&marker=${
                      filteredProperties[0]?.latitude || 15.3647
                    }%2C${filteredProperties[0]?.longitude || 75.1240}`}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-semibold shadow-md text-brand-navy border border-slate-200">
                    📍 Centered on Hubli-Dharwad Corridor
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {filteredProperties.slice(0, 3).map((p) => (
                    <div key={p.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                      <p className="font-bold text-slate-900 truncate">{p.title}</p>
                      <p className="text-brand-orange font-bold">₹{p.price.toLocaleString("en-IN")}/mo</p>
                      <p className="text-slate-500">{p.locality}, {p.city}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LIST OR GRID VIEW */}
            {viewMode !== "map" && (
              <>
                {filteredProperties.length === 0 ? (
                  <div className="bg-white rounded-3xl p-12 text-center space-y-4 border border-slate-200 shadow-sm">
                    <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                      <Building2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">No matching properties found</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Try broadening your filters, choosing &apos;All Localities&apos;, or resetting your budget range.
                    </p>
                    <button
                      onClick={resetFilters}
                      className="px-6 py-2.5 rounded-xl bg-brand-navy text-white text-xs font-bold shadow-md hover:bg-brand-blue transition"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6"
                        : "flex flex-col space-y-4"
                    }
                  >
                    {filteredProperties.map((prop) => (
                      <PropertyCard
                        key={prop.id}
                        property={prop}
                        onEnquire={(p) => setSelectedEnquiryProperty(p)}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      <Footer />
      <CompareDrawer />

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

export default function PropertiesSearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-brand-offwhite">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full border-4 border-brand-navy border-t-brand-orange animate-spin mx-auto" />
            <p className="text-xs font-bold text-slate-600">Loading Hubli & Dharwad Properties...</p>
          </div>
        </div>
      }
    >
      <PropertiesSearchContent />
    </Suspense>
  );
}
