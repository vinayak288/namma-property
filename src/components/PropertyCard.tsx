"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Scale,
  Utensils,
  Wifi,
} from "lucide-react";
import { Property } from "@/types";
import { usePropertyState } from "@/lib/property-context";

interface PropertyCardProps {
  property: Property;
  onEnquire?: (property: Property) => void;
}

export default function PropertyCard({ property, onEnquire }: PropertyCardProps) {
  const { favorites, toggleFavorite, addToCompare, comparedProperties } = usePropertyState();

  const isFav = favorites.includes(property.id);
  const isCompared = comparedProperties.some((p) => p.id === property.id);

  // Format price in Indian Rupee format
  const formatPrice = (price: number) => {
    if (price >= 10000000) {
      return `₹${(price / 10000000).toFixed(2)} Cr`;
    }
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(2)} Lakh`;
    }
    return `₹${price.toLocaleString("en-IN")}`;
  };

  const imageSrc = property.images && property.images.length > 0
    ? property.images[0]
    : "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&auto=format&fit=crop&q=80";

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Image & Badges */}
        <div className="relative h-56 w-full overflow-hidden bg-slate-100">
          <Link href={`/properties/${property.id}`} className="block w-full h-full">
            <Image
              src={imageSrc}
              alt={property.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </Link>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

          {/* Badges top left */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none">
            {property.is_featured && (
              <span className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-brand-orange text-brand-navy font-black text-[11px] px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> Featured
              </span>
            )}
            {property.is_verified && (
              <span className="flex items-center gap-1 bg-emerald-600 text-white font-bold text-[11px] px-2.5 py-1 rounded-full shadow-md">
                <ShieldCheck className="w-3 h-3" /> Verified
              </span>
            )}
            <span className="bg-brand-navy/90 text-white font-semibold text-[11px] px-2.5 py-1 rounded-full backdrop-blur-sm">
              {property.city}
            </span>
          </div>

          {/* Top Right Quick Actions */}
          <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
            {/* Compare Toggle */}
            <button
              onClick={(e) => {
                e.preventDefault();
                addToCompare(property);
              }}
              title="Add to Compare"
              className={`p-2 rounded-full backdrop-blur-md transition ${
                isCompared
                  ? "bg-brand-blue text-white shadow-lg"
                  : "bg-white/80 hover:bg-white text-slate-700"
              }`}
            >
              <Scale className="w-4 h-4" />
            </button>

            {/* Favorite Toggle */}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(property.id);
              }}
              title={isFav ? "Remove from Favorites" : "Save to Favorites"}
              className={`p-2 rounded-full backdrop-blur-md transition ${
                isFav
                  ? "bg-rose-500 text-white shadow-lg"
                  : "bg-white/80 hover:bg-white text-slate-700 hover:text-rose-500"
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? "fill-white" : ""}`} />
            </button>
          </div>

          {/* Price Tag Bottom Left */}
          <div className="absolute bottom-3 left-3 text-white z-10 pointer-events-none">
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black tracking-tight drop-shadow-md">
                {formatPrice(property.price)}
              </span>
              <span className="text-xs text-slate-200 font-medium">
                {property.listing_type === "sale" ? "" : "/ month"}
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-3">
          {/* Location */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <MapPin className="w-3.5 h-3.5 text-brand-orange shrink-0" />
            <span className="truncate">
              {property.locality}, {property.city}
            </span>
          </div>

          {/* Title */}
          <Link href={`/properties/${property.id}`} className="block">
            <h3 className="font-bold text-slate-900 group-hover:text-brand-blue transition line-clamp-1 text-base">
              {property.title}
            </h3>
          </Link>

          {/* Specs / Meta Information */}
          <div className="flex items-center gap-3 pt-2 pb-1 border-t border-slate-100 text-xs font-medium text-slate-600">
            {property.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <BedDouble className="w-3.5 h-3.5 text-slate-400" />
                {property.bedrooms} BHK
              </span>
            )}
            {property.bathrooms > 0 && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-slate-400" />
                {property.bathrooms} Bath
              </span>
            )}
            <span className="flex items-center gap-1">
              <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
              {property.super_builtup_area} sq.ft
            </span>
          </div>

          {/* PG specific tag if applicable */}
          {property.pg_details && (
            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-semibold">
              <span className="px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 capitalize">
                {property.pg_details.gender_type} Stay
              </span>
              {property.pg_details.food_included && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-800">
                  <Utensils className="w-3 h-3 text-brand-orange" /> Food Included
                </span>
              )}
              {property.pg_details.wifi_available && (
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-brand-blue">
                  <Wifi className="w-3 h-3" /> Wi-Fi
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Card Action Buttons (Direct Landlord Connect) */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2 border-t border-slate-100 mt-2">
        {property.owner_whatsapp ? (
          <a
            href={`https://wa.me/${property.owner_whatsapp.replace(/[^0-9]/g, "")}?text=Hi,%20I%20am%20interested%20in%20your%20property%20on%20Namma%20Property:%20${encodeURIComponent(property.title)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
            WhatsApp
          </a>
        ) : (
          <button
            onClick={() => onEnquire ? onEnquire(property) : null}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Enquire
          </button>
        )}

        <a
          href={`tel:${property.owner_phone}`}
          className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-brand-navy hover:bg-brand-blue text-white text-xs font-bold shadow-sm transition"
        >
          <Phone className="w-3.5 h-3.5 text-brand-orange" />
          Call Owner
        </a>
      </div>
    </div>
  );
}
