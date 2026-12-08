"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Scale, ArrowRight, Trash2 } from "lucide-react";
import { usePropertyState } from "@/lib/property-context";

export default function CompareDrawer() {
  const { comparedProperties, removeFromCompare, clearCompare } = usePropertyState();

  if (comparedProperties.length === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 bg-brand-navy text-white shadow-2xl border-t border-white/10 px-4 py-3 transform transition-transform animate-in slide-in-from-bottom">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left header */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-brand-blue text-white">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-sm">Compare Properties ({comparedProperties.length}/4)</h4>
            <p className="text-xs text-slate-300">Compare price, BHK, amenities side-by-side</p>
          </div>
        </div>

        {/* Selected Property Thumbnails */}
        <div className="flex items-center gap-2 overflow-x-auto max-w-full py-1">
          {comparedProperties.map((prop) => (
            <div
              key={prop.id}
              className="relative flex items-center gap-2 bg-white/10 rounded-xl p-1.5 pr-3 border border-white/10 shrink-0"
            >
              <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0">
                <Image
                  src={prop.images[0] || "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=200"}
                  alt={prop.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-left text-xs">
                <p className="font-bold truncate max-w-[100px] text-white">{prop.title}</p>
                <p className="text-[11px] text-brand-orange font-semibold">₹{prop.price.toLocaleString("en-IN")}</p>
              </div>
              <button
                onClick={() => removeFromCompare(prop.id)}
                className="ml-1 p-1 rounded-full hover:bg-white/20 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={clearCompare}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 px-2 py-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear
          </button>

          <Link
            href="/compare"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-orange to-amber-500 text-brand-navy font-bold text-xs shadow-md hover:shadow-lg transition"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
