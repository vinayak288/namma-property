import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Hostels in Hubli | Boys & Girls Student Hostels with Mess & Wi-Fi",
  description:
    "Discover verified boys and girls hostels in Hubli near BVB College (KLE Tech), KIMS, Vidyanagar, and Railway Station. Safe hostels with mess food, security guards, CCTV, study halls, and clean washrooms.",
  keywords:
    "hostels in Hubli, boys hostel in Hubli, girls hostel in Hubli, student hostel near BVB Hubli, budget hostel Vidyanagar Hubli",
  alternates: {
    canonical: "/hostels-in-hubli",
  },
  openGraph: {
    title: "Boys & Girls Hostels in Hubli | Verified Student Accommodations",
    description: "Verified student hostels in Hubli with hygienic mess, high security, and college proximity.",
    url: "https://www.nammaproperty.in/hostels-in-hubli",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Student Hostels in Hubli",
  metaH1: "Boys & Girls Hostels in Hubli",
  subtitle:
    "Secure, disciplined student hostels near major colleges in Vidyanagar, Shirur Park, and Unkal with full mess facilities.",
  city: "Hubli",
  category: "hostel",
  localities: [
    "Vidyanagar",
    "Shirur Park",
    "Keshwapur",
    "Gokul Road",
    "Unkal",
    "Navanagar",
  ],
  canonicalUrl: "/hostels-in-hubli",
  averageRentText: "Annual/Monthly Fees: ₹4,000 – ₹7,500/mo",
  introDescription:
    "Student life in Hubli thrives around Vidyanagar and Shirur Park. Our listed private and managed hostels provide a focused academic environment with biometric gate access, warden supervision, in-house cooks serving fresh hot meals, and backup solar water heating.",
  popularFeatures: [
    "Strict Gate Closing Times (9:30 PM - 10:30 PM) for Student Safety",
    "Hygienic Vegetarian & Non-Veg In-House Mess",
    "Study Halls, High-Speed Wi-Fi & Washing Machines",
  ],
  faqs: [
    {
      question: "What are the gate timings for hostels in Hubli?",
      answer:
        "Most student hostels in Hubli maintain gate timings between 9:30 PM and 10:00 PM for safety. Late-entry permissions are managed via parent notification and warden logbooks.",
    },
    {
      question: "Are mess charges included in the hostel fee?",
      answer:
        "Yes, the monthly fees listed on Namma Property for Hubli hostels generally include breakfast, lunch, evening tea, and dinner.",
    },
    {
      question: "How do I secure a hostel room before the college academic term begins?",
      answer:
        "You can directly message the hostel administrator or warden on WhatsApp using the contact button on the listing to reserve your bed early.",
    },
  ],
};

export default function HostelsInHubliPage() {
  return <SeoLandingPage config={config} />;
}