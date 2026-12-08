"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Building2,
  MapPin,
  IndianRupee,
  Home,
  CheckCircle2,
  Upload,
  Plus,
  Trash2,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Info,
  Star,
  FileImage,
  Loader2,
  Wifi,
  Utensils,
  Droplets,
  Zap,
  Car,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { createProperty } from "@/lib/db";
import { HUBLI_DHARWAD_LOCATIONS } from "@/lib/locations-data";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { PropertyCategory, FurnishingStatus, City } from "@/types";

interface UploadedImageItem {
  id: string;
  url: string;
  name: string;
  size: string;
  isCover: boolean;
}

export default function PostPropertyPage() {
  const router = useRouter();
  const { user, role } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successPropertyId, setSuccessPropertyId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<PropertyCategory>("flat");
  const [listingType, setListingType] = useState<"rent" | "lease" | "sale">("rent");
  const [city, setCity] = useState<City>("Hubli");
  const [locality, setLocality] = useState("Vidyanagar");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("580021");
  const [price, setPrice] = useState("");
  const [securityDeposit, setSecurityDeposit] = useState("");
  const [maintenance, setMaintenance] = useState("");
  const [bedrooms, setBedrooms] = useState("2");
  const [bathrooms, setBathrooms] = useState("2");
  const [furnishing, setFurnishing] = useState<FurnishingStatus>("semi-furnished");
  const [area, setArea] = useState("1200");
  const [availableFrom, setAvailableFrom] = useState("Immediate");
  const [parking, setParking] = useState<"car_and_bike" | "car_only" | "bike_only" | "none">("car_and_bike");
  const [waterSupply, setWaterSupply] = useState<"24_hours" | "corporation_and_borewell" | "corporation_only" | "borewell_only">("24_hours");
  const [electricity, setElectricity] = useState<"no_powercut" | "rare_powercut" | "backup_available">("backup_available");
  const [description, setDescription] = useState("");

  // Owner details
  const [ownerName, setOwnerName] = useState(user?.full_name || "Vinayak S Naregal");
  const [ownerPhone, setOwnerPhone] = useState(user?.phone || "+91 76766 63029");
  const [ownerEmail, setOwnerEmail] = useState(user?.email || "vinayaknaregal7777@gmail.com");
  const [ownerWhatsapp, setOwnerWhatsapp] = useState(user?.phone || "+91 76766 63029");

  // PG & Hostel Specific
  const [pgGender, setPgGender] = useState<"boys" | "girls" | "co-living">("boys");
  const [foodIncluded, setFoodIncluded] = useState(true);
  const [foodType, setFoodType] = useState<"veg_only" | "veg_and_non_veg" | "no_food">("veg_only");
  const [singlePrice, setSinglePrice] = useState("8500");
  const [doublePrice, setDoublePrice] = useState("6500");
  const [triplePrice, setTriplePrice] = useState("5500");
  const [gateClosingTime, setGateClosingTime] = useState("10:00 PM");
  const [acAvailable, setAcAvailable] = useState(false);
  const [wifiAvailable, setWifiAvailable] = useState(true);
  const [laundryAvailable, setLaundryAvailable] = useState(true);
  const [attachedBath, setAttachedBath] = useState(true);
  const [houseRules, setHouseRules] = useState("Quiet study environment. No smoking. Guests allowed in visitor lounge.");

  // REAL PHOTO UPLOADS STATE
  const [uploadedImages, setUploadedImages] = useState<UploadedImageItem[]>([
    {
      id: "img-init-1",
      url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop&q=80",
      name: "Living_Room_Front.jpg",
      size: "1.4 MB",
      isCover: true,
    },
    {
      id: "img-init-2",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80",
      name: "Master_Bedroom.jpg",
      size: "1.8 MB",
      isCover: false,
    },
  ]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [externalUrlInput, setExternalUrlInput] = useState("");

  const isPGOrHostel = category === "pg" || category === "boys_hostel" || category === "girls_hostel";

  // File Upload Handlers
  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(10);

    const validExtensions = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    const newItems: UploadedImageItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!validExtensions.includes(file.type)) {
        alert(`File "${file.name}" is not a valid JPG, PNG, or WebP image.`);
        continue;
      }

      setUploadProgress(Math.round(20 + (i / files.length) * 60));

      // Attempt Supabase Storage Upload if configured
      let imageUrl = "";
      if (isSupabaseConfigured && supabase) {
        try {
          const fileExt = file.name.split(".").pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
          const { data, error } = await supabase.storage
            .from("property-images")
            .upload(`properties/${fileName}`, file);

          if (!error && data) {
            const { data: pubData } = supabase.storage
              .from("property-images")
              .getPublicUrl(data.path);
            imageUrl = pubData.publicUrl;
          }
        } catch (storageErr) {
          console.warn("Storage upload fallback to data URL:", storageErr);
        }
      }

      // Fallback to high-resolution local Data URL
      if (!imageUrl) {
        imageUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(file);
        });
      }

      const sizeStr = file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(file.size / 1024)} KB`;

      newItems.push({
        id: `img-${Date.now()}-${i}`,
        url: imageUrl,
        name: file.name,
        size: sizeStr,
        isCover: uploadedImages.length === 0 && newItems.length === 0,
      });
    }

    setUploadProgress(100);
    setTimeout(() => {
      setUploadedImages((prev) => [...prev, ...newItems]);
      setIsUploading(false);
      setUploadProgress(0);
    }, 400);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      handleFilesSelected(e.dataTransfer.files);
    }
  };

  const handleDeleteImage = (id: string) => {
    setUploadedImages((prev) => {
      const filtered = prev.filter((img) => img.id !== id);
      if (filtered.length > 0 && !filtered.some((img) => img.isCover)) {
        filtered[0].isCover = true;
      }
      return filtered;
    });
  };

  const handleSetCover = (id: string) => {
    setUploadedImages((prev) =>
      prev.map((img) => ({
        ...img,
        isCover: img.id === id,
      }))
    );
  };

  const handleAddExternalUrl = () => {
    if (externalUrlInput.trim()) {
      setUploadedImages((prev) => [
        ...prev,
        {
          id: `img-url-${Date.now()}`,
          url: externalUrlInput.trim(),
          name: "Direct_URL_Photo.jpg",
          size: "Web URL",
          isCover: prev.length === 0,
        },
      ]);
      setExternalUrlInput("");
    }
  };

  const handleApplyPresetPack = (packType: string) => {
    let samplePhotos: string[] = [];
    if (packType === "house") {
      samplePhotos = [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&auto=format&fit=crop&q=80",
      ];
    } else if (packType === "pg") {
      samplePhotos = [
        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&auto=format&fit=crop&q=80",
      ];
    } else {
      samplePhotos = [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&auto=format&fit=crop&q=80",
      ];
    }

    const items: UploadedImageItem[] = samplePhotos.map((url, i) => ({
      id: `pack-${Date.now()}-${i}`,
      url,
      name: `Hubli_Property_Sample_${i + 1}.jpg`,
      size: "1.2 MB",
      isCover: i === 0,
    }));
    setUploadedImages(items);
  };

  const handleSubmit = async (isDraft = false) => {
    setIsSubmitting(true);

    try {
      const selectedLoc = HUBLI_DHARWAD_LOCATIONS.find((l) => l.name === locality) || HUBLI_DHARWAD_LOCATIONS[0];

      // Sort images so cover image is index 0
      const sortedImages = [...uploadedImages].sort((a, b) => (b.isCover ? 1 : 0) - (a.isCover ? 1 : 0));
      const finalImageUrls = sortedImages.map((item) => item.url);

      const newProp = await createProperty({
        owner_id: user?.id || "owner-1",
        title: title || `${bedrooms} BHK ${category.replace("_", " ")} in ${locality}, ${city}`,
        slug: `${category}-${locality}-${city}-${Date.now()}`.toLowerCase(),
        description: description || "Well-ventilated, Vaastu compliant property in prime locality of Hubli-Dharwad. Contact owner directly for immediate occupancy.",
        category,
        listing_type: listingType,
        price: Number(price) || 15000,
        security_deposit: Number(securityDeposit) || 50000,
        maintenance_charges: Number(maintenance) || 1000,
        city,
        locality,
        address: address || `Near Main Road, ${locality}, ${city}`,
        pincode,
        latitude: selectedLoc.latitude,
        longitude: selectedLoc.longitude,
        bedrooms: Number(bedrooms) || 0,
        bathrooms: Number(bathrooms) || 1,
        furnishing,
        super_builtup_area: Number(area) || 1000,
        available_from: availableFrom,
        parking,
        water_supply: waterSupply,
        electricity_status: electricity,
        owner_name: ownerName,
        owner_phone: ownerPhone,
        owner_email: ownerEmail,
        owner_whatsapp: ownerWhatsapp,
        status: isDraft ? "draft" : "pending_approval",
        is_featured: false,
        is_premium: false,
        is_verified: false,
        images: finalImageUrls.length > 0 ? finalImageUrls : ["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200"],
        amenities: ["Power Backup", "24/7 Water", "Covered Parking", "CCTV Security"],
        pg_details: isPGOrHostel
          ? {
              property_id: "",
              gender_type: pgGender,
              room_sharing_options: ["single", "double", "triple"],
              single_sharing_price: Number(singlePrice) || undefined,
              double_sharing_price: Number(doublePrice) || undefined,
              triple_sharing_price: Number(triplePrice) || undefined,
              food_included: foodIncluded,
              food_type: foodType,
              gate_closing_time: gateClosingTime,
              notice_period_days: 30,
              ac_available: acAvailable,
              wifi_available: wifiAvailable,
              laundry_available: laundryAvailable,
              attached_bathroom: attachedBath,
              target_occupants: "both",
              house_rules: houseRules,
            }
          : undefined,
      });

      setSuccessPropertyId(newProp.id);
    } catch (err) {
      console.error("Submission failed:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-brand-navy via-[#10223B] to-[#1E3A5F] text-white py-12 px-4 border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <span className="text-xs font-black text-brand-navy uppercase tracking-wider bg-brand-orange px-3.5 py-1 rounded-full shadow-md">
            Direct Owner Portal • Zero Brokerage
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            POST YOUR PROPERTY
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            List your house, apartment, PG, hostel, or commercial space in Hubli & Dharwad. Reach thousands of genuine tenants directly.
          </p>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-10 w-full flex-1">
        {successPropertyId ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200/80 shadow-2xl space-y-6 animate-in zoom-in-95">
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                Listing Status: PENDING ADMIN APPROVAL
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-brand-navy pt-2">
                Property Submitted Successfully!
              </h2>
              <p className="text-sm text-slate-600 max-w-lg mx-auto">
                Thank you! Your property information and {uploadedImages.length} photographs have been securely stored.
                Platform Administrator <strong>Vinayak S Naregal</strong> has been notified to verify the listing.
                It will appear publicly across Hubli & Dharwad search results once approved.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 max-w-md mx-auto flex items-center gap-3 text-left">
              <ShieldCheck className="w-6 h-6 text-brand-blue shrink-0" />
              <div>
                <p className="font-bold text-slate-900">Track In Real-Time</p>
                <p className="text-slate-500">You can view its live review status anytime from your Property Owner Dashboard.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => router.push(`/properties/${successPropertyId}`)}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-brand-navy text-white text-xs font-bold shadow-md hover:bg-brand-blue transition"
              >
                Preview My Listing
              </button>
              <button
                onClick={() => router.push("/dashboard")}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition"
              >
                Go to Owner Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-card overflow-hidden">
            {/* Step Indicators */}
            <div className="grid grid-cols-4 border-b border-slate-100 bg-slate-50/50 text-xs font-bold text-center">
              <div className={`p-4 border-r border-slate-100 ${step === 1 ? "bg-white text-brand-navy border-b-2 border-b-brand-orange" : "text-slate-400"}`}>
                1. Basic Info
              </div>
              <div className={`p-4 border-r border-slate-100 ${step === 2 ? "bg-white text-brand-navy border-b-2 border-b-brand-orange" : "text-slate-400"}`}>
                2. Location & Specs
              </div>
              <div className={`p-4 border-r border-slate-100 ${step === 3 ? "bg-white text-brand-navy border-b-2 border-b-brand-orange" : "text-slate-400"}`}>
                3. Real Photographs ({uploadedImages.length})
              </div>
              <div className={`p-4 ${step === 4 ? "bg-white text-brand-navy border-b-2 border-b-brand-orange" : "text-slate-400"}`}>
                4. Review & Submit
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-6">
              {/* =========================================
                  STEP 1: BASIC INFO & PRICING
              ========================================== */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">Basic Property Information</h3>
                    <p className="text-xs text-slate-500">Select what type of space you are listing in Hubli or Dharwad.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Listing Purpose *
                      </label>
                      <select
                        value={listingType}
                        onChange={(e) => setListingType(e.target.value as any)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      >
                        <option value="rent">Rent (Monthly)</option>
                        <option value="lease">Lease (Long Term)</option>
                        <option value="sale">Sell (Full Property)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Property Category *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      >
                        <option value="flat">Apartment / Flat</option>
                        <option value="house">Independent Bungalow / Villa</option>
                        <option value="independent_house">Independent House</option>
                        <option value="pg">PG Accommodation</option>
                        <option value="boys_hostel">Boys Hostel</option>
                        <option value="girls_hostel">Girls Hostel</option>
                        <option value="commercial">Commercial Showroom / Shop</option>
                        <option value="office">Office Space</option>
                        <option value="land">Plot / Land</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Property Name / Title *
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Spacious 2 BHK Luxury Flat near BVB College, Vidyanagar"
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Monthly Rent (₹) *
                      </label>
                      <input
                        type="number"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="18000"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Security Deposit (₹) *
                      </label>
                      <input
                        type="number"
                        value={securityDeposit}
                        onChange={(e) => setSecurityDeposit(e.target.value)}
                        placeholder="70000"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Maintenance Charges (₹/mo)
                      </label>
                      <input
                        type="number"
                        value={maintenance}
                        onChange={(e) => setMaintenance(e.target.value)}
                        placeholder="1500"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs flex items-center gap-2 shadow-md transition"
                    >
                      <span>Continue to Location & Specs</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* =========================================
                  STEP 2: LOCATION & SPECS
              ========================================== */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">Location & Property Dimensions</h3>
                    <p className="text-xs text-slate-500">Exact locality in Hubli or Dharwad.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        City *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value as City);
                          setLocality(e.target.value === "Hubli" ? "Vidyanagar" : "Saptapur");
                        }}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      >
                        <option value="Hubli">Hubli</option>
                        <option value="Dharwad">Dharwad</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Locality *
                      </label>
                      <select
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      >
                        {HUBLI_DHARWAD_LOCATIONS.filter((l) => l.city === city).map((l) => (
                          <option key={l.id} value={l.name}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Complete Address & Landmark *
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. Flat 302, Green Meadows, Behind KLE Tech Campus Road"
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bedrooms</label>
                      <select
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                      >
                        <option value="1">1 BHK</option>
                        <option value="2">2 BHK</option>
                        <option value="3">3 BHK</option>
                        <option value="4">4+ BHK</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Bathrooms</label>
                      <select
                        value={bathrooms}
                        onChange={(e) => setBathrooms(e.target.value)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                      >
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Furnishing</label>
                      <select
                        value={furnishing}
                        onChange={(e) => setFurnishing(e.target.value as any)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold"
                      >
                        <option value="furnished">Fully Furnished</option>
                        <option value="semi-furnished">Semi-Furnished</option>
                        <option value="unfurnished">Unfurnished</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Property Size (sq.ft)</label>
                      <input
                        type="number"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="1250"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Available Date</label>
                      <input
                        type="text"
                        value={availableFrom}
                        onChange={(e) => setAvailableFrom(e.target.value)}
                        placeholder="Immediate / 2026-12-01"
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Water Availability</label>
                      <select
                        value={waterSupply}
                        onChange={(e) => setWaterSupply(e.target.value as any)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                      >
                        <option value="24_hours">24 Hours Water</option>
                        <option value="corporation_and_borewell">Corporation & Borewell</option>
                        <option value="corporation_only">HDMC Corporation Only</option>
                        <option value="borewell_only">Borewell Only</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Parking</label>
                      <select
                        value={parking}
                        onChange={(e) => setParking(e.target.value as any)}
                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                      >
                        <option value="car_and_bike">Car & Bike Parking</option>
                        <option value="car_only">Car Only</option>
                        <option value="bike_only">Bike Only</option>
                        <option value="none">No Dedicated Parking</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs flex items-center gap-2 shadow-md"
                    >
                      <span>Continue to Real Photographs</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* =========================================
                  STEP 3: REAL PHOTOGRAPHS & PG/HOSTEL EXTRAS
              ========================================== */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">Upload Real Property Photographs</h3>
                    <p className="text-xs text-slate-500">
                      Upload clear photos (JPG, PNG, WebP) of your property. Drag & drop or browse from your device.
                    </p>
                  </div>

                  {/* DRAG AND DROP ZONE */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
                      isDragging
                        ? "border-brand-orange bg-amber-50/50 scale-[1.01]"
                        : "border-slate-300 hover:border-brand-blue bg-slate-50/60"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/jpg"
                      onChange={(e) => handleFilesSelected(e.target.files)}
                      className="hidden"
                    />

                    <div className="space-y-3">
                      <div className="w-16 h-16 rounded-full bg-brand-navy/10 text-brand-navy flex items-center justify-center mx-auto">
                        <Upload className="w-8 h-8 text-brand-blue" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">
                          Drag and drop property images here, or <span className="text-brand-blue underline">browse files</span>
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          Supported formats: JPG, PNG, WebP • Maximum 10MB per file
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> High-Resolution & Mobile Photos Allowed
                      </div>
                    </div>
                  </div>

                  {/* Upload Progress Bar */}
                  {isUploading && (
                    <div className="space-y-1.5 p-4 bg-blue-50 rounded-2xl border border-blue-200">
                      <div className="flex justify-between text-xs font-bold text-brand-navy">
                        <span className="flex items-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading real photographs...
                        </span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-blue-200 overflow-hidden">
                        <div
                          className="h-full bg-brand-blue transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Or External URL Option */}
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <label className="text-xs font-bold text-slate-700 uppercase block">
                      Add Direct Photo URL (Optional)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={externalUrlInput}
                        onChange={(e) => setExternalUrlInput(e.target.value)}
                        placeholder="https://images.example.com/property.jpg"
                        className="flex-1 p-2.5 bg-white border border-slate-200 rounded-xl text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleAddExternalUrl}
                        className="px-4 py-2 bg-brand-navy text-white text-xs font-bold rounded-xl hover:bg-brand-blue transition"
                      >
                        Add URL
                      </button>
                    </div>

                    {/* Sample Photo Bundles */}
                    <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400 font-semibold text-[11px]">Quick Samples:</span>
                      <button
                        type="button"
                        onClick={() => handleApplyPresetPack("house")}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold hover:bg-slate-100"
                      >
                        2BHK House Pack
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPresetPack("pg")}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold hover:bg-slate-100"
                      >
                        Student PG Pack
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyPresetPack("commercial")}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-bold hover:bg-slate-100"
                      >
                        Commercial Showroom Pack
                      </button>
                    </div>
                  </div>

                  {/* Uploaded Photographs Grid with Cover Selection & Delete */}
                  {uploadedImages.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-700 uppercase">
                          Selected Photographs ({uploadedImages.length})
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Click star to select the Cover Image shown in search cards
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {uploadedImages.map((img) => (
                          <div
                            key={img.id}
                            className={`relative rounded-2xl overflow-hidden border-2 bg-slate-100 group ${
                              img.isCover ? "border-brand-orange ring-2 ring-brand-orange/30" : "border-slate-200"
                            }`}
                          >
                            <div className="relative h-32 w-full">
                              <Image src={img.url} alt={img.name} fill className="object-cover" />
                            </div>

                            {/* Cover Badge */}
                            {img.isCover && (
                              <span className="absolute top-2 left-2 bg-brand-orange text-brand-navy text-[10px] font-black px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                                <Star className="w-3 h-3 fill-brand-navy" /> Cover
                              </span>
                            )}

                            {/* Controls on Hover */}
                            <div className="p-2 bg-white flex items-center justify-between text-xs">
                              <button
                                type="button"
                                onClick={() => handleSetCover(img.id)}
                                title="Set as Cover Image"
                                className={`text-[11px] font-bold transition ${
                                  img.isCover ? "text-brand-orange" : "text-slate-400 hover:text-brand-navy"
                                }`}
                              >
                                {img.isCover ? "Primary" : "Set Cover"}
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteImage(img.id)}
                                title="Delete Image"
                                className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PG & Hostel Specific Fields */}
                  {isPGOrHostel && (
                    <div className="p-5 bg-purple-50 rounded-2xl border border-purple-200 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-purple-900">
                        PG & Hostel Specific Configuration
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Gender</label>
                          <select
                            value={pgGender}
                            onChange={(e) => setPgGender(e.target.value as any)}
                            className="w-full p-2.5 bg-white border rounded-xl"
                          >
                            <option value="boys">Boys Only</option>
                            <option value="girls">Girls Only</option>
                            <option value="co-living">Co-Living</option>
                          </select>
                        </div>

                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Food Policy</label>
                          <select
                            value={foodType}
                            onChange={(e) => setFoodType(e.target.value as any)}
                            className="w-full p-2.5 bg-white border rounded-xl"
                          >
                            <option value="veg_only">Pure Veg Food Included</option>
                            <option value="veg_and_non_veg">Veg & Non-Veg Included</option>
                            <option value="no_food">No Food Provided</option>
                          </select>
                        </div>

                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Gate Closing Time</label>
                          <input
                            type="text"
                            value={gateClosingTime}
                            onChange={(e) => setGateClosingTime(e.target.value)}
                            placeholder="10:00 PM"
                            className="w-full p-2.5 bg-white border rounded-xl"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-xs pt-2">
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Single Sharing (₹/mo)</label>
                          <input
                            type="number"
                            value={singlePrice}
                            onChange={(e) => setSinglePrice(e.target.value)}
                            className="w-full p-2.5 bg-white border rounded-xl font-bold"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Double Sharing (₹/mo)</label>
                          <input
                            type="number"
                            value={doublePrice}
                            onChange={(e) => setDoublePrice(e.target.value)}
                            className="w-full p-2.5 bg-white border rounded-xl font-bold"
                          />
                        </div>
                        <div>
                          <label className="font-bold text-slate-700 block mb-1">Triple Sharing (₹/mo)</label>
                          <input
                            type="number"
                            value={triplePrice}
                            onChange={(e) => setTriplePrice(e.target.value)}
                            className="w-full p-2.5 bg-white border rounded-xl font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Detailed Description *
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Mention proximity to colleges (BVB, SDM, KUD), bus stand, railway station, market, water timings..."
                      className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue"
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs flex items-center gap-2"
                    >
                      <ArrowLeft className="w-4 h-4" /> Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-6 py-3 rounded-xl bg-brand-navy hover:bg-brand-blue text-white font-bold text-xs flex items-center gap-2 shadow-md"
                    >
                      <span>Review Listing</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* =========================================
                  STEP 4: REVIEW & SUBMIT
              ========================================== */}
              {step === 4 && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-navy">Review & Verification Confirmation</h3>
                    <p className="text-xs text-slate-500">
                      Confirm your details before submitting to the administrator approval queue.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 text-xs">
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-slate-500 font-medium">Property Category:</span>
                      <span className="font-bold text-slate-900 capitalize">{category.replace("_", " ")} ({listingType})</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-slate-500 font-medium">Location:</span>
                      <span className="font-bold text-slate-900">{locality}, {city} ({address})</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-slate-500 font-medium">Rent & Deposit:</span>
                      <span className="font-bold text-brand-navy">
                        ₹{Number(price).toLocaleString("en-IN")}/mo (Deposit: ₹{Number(securityDeposit).toLocaleString("en-IN")})
                      </span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-slate-500 font-medium">Photographs Uploaded:</span>
                      <span className="font-bold text-emerald-700">{uploadedImages.length} Real Photographs Attached</span>
                    </div>
                    <div className="flex justify-between pb-3 border-b">
                      <span className="text-slate-500 font-medium">Owner Contact:</span>
                      <span className="font-bold text-slate-900">{ownerName} ({ownerPhone})</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
                    <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Pending Approval Process</p>
                      <p className="text-amber-800/90 mt-0.5">
                        After submitting, the listing status is set to <strong>PENDING</strong>. Platform Administrator (Vinayak S Naregal) is immediately notified to review the details and photos. The listing becomes publicly visible immediately upon approval.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4 border-t">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                    >
                      Edit Photographs
                    </button>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => handleSubmit(true)}
                        className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs"
                      >
                        Save Draft
                      </button>

                      <button
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => handleSubmit(false)}
                        className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-orange to-amber-500 hover:from-amber-500 hover:to-brand-orange text-brand-navy font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-brand-glow transition"
                      >
                        {isSubmitting ? "Submitting to Admin..." : "Submit Property Listing"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
