import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Hostels in Dharwad | Boys & Girls Student Hostels with Mess",
  description:
    "Find student and working hostels in Dharwad near Karnatak University, SDM College, Saptapur, and Malmaddi. Verified hostels with nutritious food, Wi-Fi, and 24/7 security. Direct warden contacts.",
  keywords:
    "hostels in Dharwad, boys hostel in Dharwad, girls hostel in Dharwad, student hostel near SDM Dharwad, KUD campus hostels Dharwad",
  alternates: {
    canonical: "/hostels-in-dharwad",
  },
  openGraph: {
    title: "Student Hostels in Dharwad | Namma Property",
    description: "Find safe, quiet, academic-friendly hostels in Dharwad with mess facilities.",
    url: "https://www.nammaproperty.in/hostels-in-dharwad",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Student Hostels in Dharwad",
  metaH1: "Boys & Girls Hostels in Dharwad",
  subtitle:
    "Disciplined, secure student hostels close to KUD, SDM, Agricultural University (UAS), and Saptapur libraries.",
  city: "Dharwad",
  category: "hostel",
  localities: [
    "Saptapur",
    "Malmaddi",
    "Kalyan Nagar",
    "Narayanpur",
    "Kelageri",
    "Gandhi Nagar",
  ],
  canonicalUrl: "/hostels-in-dharwad",
  averageRentText: "Monthly Fees: ₹3,800 – ₹7,000 (Mess Included)",
  introDescription:
    "Known across Karnataka as Vidyakashi (the City of Learning), Dharwad attracts tens of thousands of scholars every academic year. Our platform lists safe, audited private student hostels located strategically near university libraries, study lounges, and bus routes.",
  popularFeatures: [
    "Walking Distance to KUD & Saptapur Coaching Hubs",
    "Wholesome Traditional North Karnataka Mess Food",
    "CCTV Security & Resident Warden Support",
  ],
  faqs: [
    {
      question: "Are there girls hostels in Dharwad with strict security?",
      answer:
        "Yes, our listings feature verified girls hostels in Saptapur and Kalyan Nagar equipped with biometric gate logs, female wardens, 24/7 CCTV surveillance, and visitor verification.",
    },
    {
      question: "Is pure vegetarian food available in Dharwad hostels?",
      answer:
        "Many hostels in Dharwad offer dedicated pure-vegetarian mess options featuring traditional Jowar roti, pulses, and freshly prepared local Karnataka cuisine.",
    },
    {
      question: "Are short-term stays permitted for exam periods?",
      answer:
        "Several hostels offer flexible monthly or exam-term packages for students preparing for competitive tests. Contact the hostel owner directly via our listing page.",
    },
  ],
};

export default function HostelsInDharwadPage() {
  return <SeoLandingPage config={config} />;
}