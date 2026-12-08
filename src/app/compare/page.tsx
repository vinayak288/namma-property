"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Scale,
  X,
  Trash2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Building2,
  MapPin,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePropertyState } from "@/lib/property-context";

export default function ComparePage() {
  const { comparedProperties, removeFromCompare, clearCompare } = usePropertyState();

  return (
    <div className="min-h-screen flex flex-col bg-brand-offwhite">
      <Navbar />

      <div className="bg-brand-navy text-white py-10 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-black">Compare Properties Side-by-Side</h1>
            <p className="text-xs text-slate-300">
              Evaluating {comparedProperties.length} properties in Hubli & Dharwad.
            </p>
          </div>

          {comparedProperties.length > 0 && (
            <button
              onClick={clearCompare}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          )}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-1">
        {comparedProperties.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center max-w-md mx-auto border border-slate-200 shadow-sm space-y-4">
            <Scale className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No properties selected to compare</h3>
            <p className="text-xs text-slate-500">
              Click the scale icon (⚖️) on any property card to compare features, prices, and locations side-by-side.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand-navy text-white text-xs font-bold"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="p-4 w-44 font-bold text-slate-400 uppercase">Features</th>
                  {comparedProperties.map((prop) => (
                    <th key={prop.id} className="p-4 min-w-[240px] align-top">
                      <div className="space-y-2">
                        <div className="relative h-32 w-full rounded-xl overflow-hidden">
                          <Image
                            src={prop.images[0] || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400"}
                            alt={prop.title}
                            fill
                            className="object-cover"
                          />
                          <button
                            onClick={() => removeFromCompare(prop.id)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 hover:bg-rose-600 text-white transition"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4 className="font-bold text-slate-900 line-clamp-1">{prop.title}</h4>
                        <Link
                          href={`/properties/${prop.id}`}
                          className="text-brand-blue font-bold flex items-center gap-1 hover:underline text-[11px]"
                        >
                          View Details <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 font-bold text-slate-500">Monthly Rent</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 font-black text-brand-navy text-sm">
                      ₹{p.price.toLocaleString("en-IN")}/mo
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Security Deposit</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 text-slate-700 font-semibold">
                      ₹{p.security_deposit.toLocaleString("en-IN")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">City & Locality</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 font-bold text-slate-800">
                      {p.locality}, {p.city}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Bedrooms / BHK</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 font-semibold text-slate-700">
                      {p.bedrooms > 0 ? `${p.bedrooms} BHK` : "Studio/Open"}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Furnishing</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 capitalize text-slate-700 font-medium">
                      {p.furnishing}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Super Built-up Area</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 text-slate-700 font-medium">
                      {p.super_builtup_area} sq.ft
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Water Supply</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 capitalize text-slate-700 font-medium">
                      {p.water_supply.replace(/_/g, " ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Power Backup</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 capitalize text-slate-700 font-medium">
                      {p.electricity_status.replace(/_/g, " ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Parking</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4 capitalize text-slate-700 font-medium">
                      {p.parking.replace(/_/g, " ")}
                    </td>
                  ))}
                </tr>

                <tr>
                  <td className="p-4 font-bold text-slate-500">Verified by Platform</td>
                  {comparedProperties.map((p) => (
                    <td key={p.id} className="p-4">
                      {p.is_verified ? (
                        <span className="flex items-center gap-1 text-emerald-600 font-bold">
                          <CheckCircle2 className="w-4 h-4" /> Yes
                        </span>
                      ) : (
                        <span className="text-slate-400">Standard</span>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
