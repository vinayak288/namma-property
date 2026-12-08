"use client";

import React from "react";
import Link from "next/link";
import { PlusCircle, Sparkles } from "lucide-react";

export default function FloatingPostButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40 sm:hidden">
      <Link
        href="/post-property"
        className="flex items-center gap-2 px-4 py-3 rounded-full bg-gradient-to-r from-brand-orange to-amber-500 text-brand-navy font-black text-sm shadow-2xl border-2 border-white animate-bounce-subtle"
      >
        <PlusCircle className="w-5 h-5 text-brand-navy" />
        <span>Post Property</span>
        <span className="bg-brand-navy text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
          FREE
        </span>
      </Link>
    </div>
  );
}
