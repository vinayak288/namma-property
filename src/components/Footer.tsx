import React from "react";
import Link from "next/link";
import { Building2, MapPin, Phone, Mail, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  const hubliLocalities = [
    "Vidyanagar",
    "Keshwapur",
    "Deshpande Nagar",
    "Gokul Road",
    "Navanagar",
    "Unkal",
    "Shirur Park",
    "Old Hubli",
    "Akshay Colony",
    "Hosur",
  ];

  const dharwadLocalities = [
    "Saptapur",
    "Malmaddi",
    "Jubilee Circle",
    "Vidyagiri",
    "SDM College area",
    "Karnataka University area",
    "Navalgund Road",
    "Gandhi Nagar",
  ];

  return (
    <footer className="bg-brand-navy text-slate-300 pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-blue to-brand-orange flex items-center justify-center text-white shadow-lg">
                <Building2 className="w-7 h-7" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight text-white">
                  NAMMA <span className="text-brand-orange">PROPERTY</span>
                </span>
                <p className="text-xs text-amber-300/90 font-medium">
                  Find Your Space. Find Your Home.
                </p>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Hubli and Dharwad&apos;s premier dedicated real estate marketplace. Connecting genuine homeowners, students, families, and businesses across the Twin Cities with zero hassle and verified listings.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>Regional Office: 3rd Floor, Marvel Artisa, Shirur Park Road, Vidyanagar, Hubli - 580021</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="tel:+917676663029" className="hover:text-white transition">+91 76766 63029 (Vinayak S Naregal)</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-orange shrink-0" />
                <a href="mailto:vinayaknaregal7777@gmail.com" className="hover:text-white transition">vinayaknaregal7777@gmail.com</a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Registered under Karnataka Real Estate Platform Standards</span>
            </div>
          </div>

          {/* Hubli Localities */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-orange"></span>
              Hubli Localities
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {hubliLocalities.map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/properties?city=Hubli&locality=${encodeURIComponent(loc)}`}
                    className="hover:text-brand-orange transition flex items-center gap-1"
                  >
                    <span>Rent in {loc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Dharwad Localities */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
              Dharwad Localities
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {dharwadLocalities.map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/properties?city=Dharwad&locality=${encodeURIComponent(loc)}`}
                    className="hover:text-brand-orange transition flex items-center gap-1"
                  >
                    <span>Rent in {loc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories & High-Traffic SEO Pages */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Explore Popular Searches
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/rent-in-hubli" className="hover:text-brand-orange transition">
                  Houses for Rent in Hubli
                </Link>
              </li>
              <li>
                <Link href="/rent-in-dharwad" className="hover:text-brand-orange transition">
                  Houses for Rent in Dharwad
                </Link>
              </li>
              <li>
                <Link href="/pg-in-hubli" className="hover:text-brand-orange transition">
                  PG in Hubli (with Food)
                </Link>
              </li>
              <li>
                <Link href="/pg-in-dharwad" className="hover:text-brand-orange transition">
                  PG in Dharwad (near KUD/SDM)
                </Link>
              </li>
              <li>
                <Link href="/hostels-in-hubli" className="hover:text-brand-orange transition">
                  Boys & Girls Hostels in Hubli
                </Link>
              </li>
              <li>
                <Link href="/hostels-in-dharwad" className="hover:text-brand-orange transition">
                  Hostels in Dharwad
                </Link>
              </li>
              <li>
                <Link href="/lease-properties-in-hubli" className="hover:text-brand-orange transition">
                  Properties for Lease in Hubli
                </Link>
              </li>
              <li>
                <Link href="/lease-properties-in-dharwad" className="hover:text-brand-orange transition">
                  Properties for Lease in Dharwad
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-brand-orange font-semibold hover:underline">
                  List Your Property (Pricing)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Kannada Cultural Note & Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p className="flex items-center gap-1">
            © {new Date().getFullYear()} Namma Property Hubli-Dharwad. Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for the Twin Cities.
          </p>
          <div className="flex items-center space-x-6 text-slate-400">
            <span className="text-amber-300 font-medium">ನಮ್ಮ ಹುಬ್ಬಳ್ಳಿ • ನಮ್ಮ ಧಾರವಾಡ</span>
            <Link href="/pricing" className="hover:underline">Pricing</Link>
            <Link href="/admin" className="hover:underline">Admin Portal</Link>
            <a href="#top" className="hover:text-white">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
