"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Heart,
  Share2,
  ShieldCheck,
  Building2,
  BedDouble,
  Bath,
  Maximize2,
  Calendar,
  IndianRupee,
  Phone,
  MessageCircle,
  Flag,
  CheckCircle2,
  Sparkles,
  Utensils,
  Wifi,
  Clock,
  Scale,
  ArrowLeft,
  ChevronRight,
  Car,
  Droplets,
  Zap,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import EnquiryModal from "@/components/EnquiryModal";
import CompareDrawer from "@/components/CompareDrawer";
import { getPropertyById, getProperties, submitReport } from "@/lib/db";
import { usePropertyState } from "@/lib/property-context";
import { Property, PropertyReport } from "@/types";

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const propertyId = params?.id as string;

  const { favorites, toggleFavorite, addToCompare, addRecentlyViewed } = usePropertyState();

  const [property, setProperty] = useState<Property | null>(null);
  const [similarProperties, setSimilarProperties] = useState<Property[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState<PropertyReport["reason"]>("fake_listing");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    async function loadProperty() {
      if (!propertyId) return;
      const prop = await getPropertyById(propertyId);
      if (prop) {
        setProperty(prop);
        addRecentlyViewed(prop);
        if (typeof document !== "undefined") {
          document.title = `${prop.title} in ${prop.locality}, ${prop.city} | Namma Property`;
        }

        // Fetch similar properties in same city or category
        const all = await getProperties();
        const similar = all.filter(
          (p) => p.id !== prop.id && (p.city === prop.city || p.category === prop.category)
        );
        setSimilarProperties(similar.slice(0, 3));
      }
    }
    loadProperty();
  }, [propertyId]);

  if (!property) {
    return (
      <div className="min-h-screen flex flex-col bg-brand-offwhite">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <Building2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-800">Loading Property Details...</h2>
          <p className="text-xs text-slate-500">Checking Hubli-Dharwad records...</p>
        </div>
        <Footer />
      </div>
    );
  }

  const isFav = favorites.includes(property.id);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReport({
      property_id: property.id,
      property_title: property.title,
      reporter_name: "Anonymous User",
      reporter_email: "user@nammaproperty.com",
      reason: reportReason,
      details: reportDetails,
    });
    setReportSubmitted(true);
    setTimeout(() => {
      setReportSubmitted(false);
      setIsReportOpen(false);
    }, 2500);
  };

  const images = property.images && property.images.length > 0
    ? property.images
    : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200"];

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            name: property.title,
            description: property.description,
            image: property.images,
            url: `https://www.nammaproperty.in/properties/${property.id}`,
            datePosted: property.created_at,
            offers: {
              "@type": "Offer",
              price: property.price,
              priceCurrency: "INR",
              availability: "https://schema.org/InStock",
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: property.address,
              addressLocality: property.locality,
              addressRegion: property.city,
              postalCode: property.pincode,
              addressCountry: "IN",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: property.latitude,
              longitude: property.longitude,
            },
          }),
        }}
      />
      <Navbar />

      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5 truncate">
            <Link href="/" className="hover:text-brand-blue font-medium">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/properties" className="hover:text-brand-blue font-medium">Properties</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href={`/properties?city=${property.city}`} className="hover:text-brand-blue font-medium">{property.city}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-bold truncate max-w-[200px]">{property.locality}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold"
            >
              <Share2 className="w-3.5 h-3.5 text-brand-blue" />
              <span>{copiedLink ? "Link Copied!" : "Share"}</span>
            </button>
            <button
              onClick={() => toggleFavorite(property.id)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border transition font-semibold ${
                isFav
                  ? "bg-rose-50 border-rose-200 text-rose-600"
                  : "border-slate-200 hover:bg-slate-50 text-slate-700"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-rose-600 text-rose-600" : ""}`} />
              <span>{isFav ? "Saved" : "Save"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8 flex-1">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-brand-navy text-white text-xs font-bold uppercase tracking-wider">
                {property.city}
              </span>
              <span className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold capitalize">
                {property.category.replace("_", " ")}
              </span>
              {property.is_verified && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Verified by Namma Property
                </span>
              )}
              {property.is_featured && (
                <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-brand-orange" /> Featured
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-navy tracking-tight">
              {property.title}
            </h1>

            <p className="flex items-center gap-1.5 text-sm text-slate-600 font-medium">
              <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
              <span>{property.address}, {property.locality}, {property.city} - {property.pincode}</span>
            </p>
          </div>

          {/* Pricing Highlight Card */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-card text-left md:text-right shrink-0">
            <div className="flex md:flex-col items-baseline md:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Monthly Rent</p>
                <p className="text-3xl sm:text-4xl font-black text-brand-navy">
                  ₹{property.price.toLocaleString("en-IN")}
                </p>
              </div>
              <p className="text-xs font-medium text-slate-500">
                Deposit: ₹{property.security_deposit.toLocaleString("en-IN")}
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE GALLERY */}
        <div className="space-y-4">
          <div className="relative h-80 sm:h-[480px] w-full rounded-3xl overflow-hidden shadow-card border border-slate-200">
            <Image
              src={images[selectedImageIndex] || images[0]}
              alt={property.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-xl">
              Photo {selectedImageIndex + 1} of {images.length}
            </div>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-24 h-20 rounded-2xl overflow-hidden shrink-0 border-2 transition ${
                    selectedImageIndex === idx ? "border-brand-orange scale-102" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="Thumbnail" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* DETAILS GRID & OWNER SIDEBAR */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Details, Specifications, Amenities, PG rules */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Specs Overview */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white rounded-3xl border border-slate-200/80 shadow-sm">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
                  <BedDouble className="w-3.5 h-3.5 text-brand-blue" /> Bedrooms
                </span>
                <p className="text-base font-bold text-slate-900">{property.bedrooms > 0 ? `${property.bedrooms} BHK` : "Studio/Open"}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 text-brand-blue" /> Bathrooms
                </span>
                <p className="text-base font-bold text-slate-900">{property.bathrooms} Bath</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
                  <Maximize2 className="w-3.5 h-3.5 text-brand-blue" /> Super Area
                </span>
                <p className="text-base font-bold text-slate-900">{property.super_builtup_area} sq.ft</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-brand-blue" /> Available From
                </span>
                <p className="text-base font-bold text-slate-900">{property.available_from || "Immediate"}</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-brand-navy">About this Property</h3>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            {/* PG & HOSTEL SPECIFIC SECTION */}
            {property.pg_details && (
              <div className="bg-purple-50/60 p-6 sm:p-8 rounded-3xl border border-purple-200/80 space-y-6">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-700" />
                  <h3 className="text-lg font-bold text-purple-950">PG & Hostel Accommodation Specs</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-purple-100">
                    <p className="text-xs text-slate-400 font-semibold">Gender Type</p>
                    <p className="text-sm font-bold text-purple-900 capitalize mt-1">
                      {property.pg_details.gender_type} Accommodation
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-purple-100">
                    <p className="text-xs text-slate-400 font-semibold">Food Availability</p>
                    <p className="text-sm font-bold text-purple-900 capitalize mt-1">
                      {property.pg_details.food_included ? `${property.pg_details.food_type.replace(/_/g, " ")} Included` : "Self Cooking / Mess"}
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-purple-100">
                    <p className="text-xs text-slate-400 font-semibold">Gate Closing Time</p>
                    <p className="text-sm font-bold text-purple-900 mt-1">
                      {property.pg_details.gate_closing_time || "10:00 PM"}
                    </p>
                  </div>
                </div>

                {/* Sharing Pricing Table */}
                <div className="bg-white rounded-2xl p-4 border border-purple-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900 mb-3">Room Sharing Monthly Tariff</h4>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {property.pg_details.single_sharing_price && (
                      <div className="p-3 bg-purple-50/80 rounded-xl">
                        <p className="text-slate-500 font-medium">Single Room</p>
                        <p className="text-base font-black text-purple-900 mt-1">₹{property.pg_details.single_sharing_price.toLocaleString("en-IN")}</p>
                      </div>
                    )}
                    {property.pg_details.double_sharing_price && (
                      <div className="p-3 bg-purple-50/80 rounded-xl">
                        <p className="text-slate-500 font-medium">Double Sharing</p>
                        <p className="text-base font-black text-purple-900 mt-1">₹{property.pg_details.double_sharing_price.toLocaleString("en-IN")}</p>
                      </div>
                    )}
                    {property.pg_details.triple_sharing_price && (
                      <div className="p-3 bg-purple-50/80 rounded-xl">
                        <p className="text-slate-500 font-medium">Triple Sharing</p>
                        <p className="text-base font-black text-purple-900 mt-1">₹{property.pg_details.triple_sharing_price.toLocaleString("en-IN")}</p>
                      </div>
                    )}
                  </div>
                </div>

                {property.pg_details.house_rules && (
                  <div className="text-xs text-slate-700 bg-white p-4 rounded-2xl border border-purple-100">
                    <span className="font-bold text-purple-900 block mb-1">Hostel Rules & Notice:</span>
                    {property.pg_details.house_rules} (Notice period: {property.pg_details.notice_period_days} days)
                  </div>
                )}
              </div>
            )}

            {/* Amenities Grid */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-brand-navy">Amenities & Facilities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {property.amenities.map((amenity, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Infrastructure (Water, Power, Parking) */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-brand-navy">Essential Infrastructure</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-1">
                  <span className="font-bold text-blue-900 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-blue-600" /> Water Supply
                  </span>
                  <p className="text-slate-600 capitalize">{property.water_supply.replace(/_/g, " ")}</p>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-1">
                  <span className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-600" /> Electricity & Power
                  </span>
                  <p className="text-slate-600 capitalize">{property.electricity_status.replace(/_/g, " ")}</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-100/60 border border-slate-200 space-y-1">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-slate-700" /> Parking Available
                  </span>
                  <p className="text-slate-600 capitalize">{property.parking.replace(/_/g, " ")}</p>
                </div>
              </div>
            </div>

            {/* Location Map (OpenStreetMap) */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-brand-navy">Location Map</h3>
                <span className="text-xs text-slate-500">
                  {property.locality}, {property.city}
                </span>
              </div>
              <div className="w-full h-72 rounded-2xl overflow-hidden border border-slate-200">
                <iframe
                  title="Property Location"
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.longitude - 0.02}%2C${property.latitude - 0.02}%2C${property.longitude + 0.02}%2C${property.latitude + 0.02}&layer=mapnik&marker=${property.latitude}%2C${property.longitude}`}
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Owner Card & Direct Actions */}
          <div className="space-y-6">
            {/* Owner Contact Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-card sticky top-28 space-y-6">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange text-white font-black text-xl flex items-center justify-center shadow-md">
                  {property.owner_name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-black text-base text-brand-navy">{property.owner_name}</h3>
                  <p className="text-xs text-slate-500">Property Owner (Verified)</p>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Identity Checked
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {property.owner_whatsapp && (
                  <a
                    href={`https://wa.me/${property.owner_whatsapp.replace(/[^0-9]/g, "")}?text=Hi%20${encodeURIComponent(property.owner_name)},%20I%20saw%20your%20property%20listing%20on%20Namma%20Property:%20${encodeURIComponent(property.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}

                <a
                  href={`tel:${property.owner_phone}`}
                  className="w-full py-3.5 px-4 rounded-2xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
                >
                  <Phone className="w-5 h-5 text-brand-orange" />
                  <span>Call {property.owner_phone}</span>
                </a>

                <button
                  onClick={() => setIsEnquiryOpen(true)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition"
                >
                  Send Schedule Visit Message
                </button>
              </div>

              {/* Privacy Notice */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-500 leading-relaxed">
                🔒 Namma Property protects both parties. Never transfer token deposits before physically inspecting the property and meeting the owner.
              </div>

              {/* Report Listing Trigger */}
              <div className="text-center pt-2">
                <button
                  onClick={() => setIsReportOpen(true)}
                  className="text-xs text-slate-400 hover:text-rose-600 font-medium inline-flex items-center gap-1 transition"
                >
                  <Flag className="w-3.5 h-3.5" /> Report Incorrect / Fake Listing
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SIMILAR PROPERTIES SECTION */}
        {similarProperties.length > 0 && (
          <section className="pt-12 border-t border-slate-200 space-y-6">
            <h2 className="text-2xl font-black text-brand-navy">
              Similar Properties in {property.city}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((simProp) => (
                <PropertyCard key={simProp.id} property={simProp} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <CompareDrawer />

      {/* Enquiry Modal */}
      <EnquiryModal
        property={property}
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />

      {/* Report Modal */}
      {isReportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Report this Listing</h3>
            <p className="text-xs text-slate-500">
              Help keep Hubli-Dharwad real estate clean and genuine. Our admins review reports within 1 hour.
            </p>

            {reportSubmitted ? (
              <div className="p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <p className="font-bold text-slate-900">Report Received</p>
                <p className="text-xs text-slate-500">Thank you for keeping Namma Property trustworthy.</p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Reason</label>
                  <select
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value as PropertyReport["reason"])}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl text-xs font-semibold"
                  >
                    <option value="fake_listing">Fake or misleading listing</option>
                    <option value="already_rented">Property is already rented out</option>
                    <option value="wrong_price">Price or deposit is wrong</option>
                    <option value="broker_posing_as_owner">Broker posing as genuine owner</option>
                    <option value="other">Other issue</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Details</label>
                  <textarea
                    rows={3}
                    required
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder="Describe what is incorrect about this listing..."
                    className="w-full p-3 bg-slate-50 border rounded-xl text-xs"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsReportOpen(false)}
                    className="px-4 py-2 border rounded-xl text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold shadow-md"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
