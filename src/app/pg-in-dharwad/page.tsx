import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "PG in Dharwad | Paying Guest for Students & Working Women/Men",
  description:
    "Find top-rated PGs in Dharwad with food and Wi-Fi near Karnatak University (KUD), SDM College of Dental/Medical Sciences, Malmaddi, and Saptapur. Safe, verified, zero brokerage on Namma Property.",
  keywords:
    "PG in Dharwad, boys PG in Dharwad, girls PG in Dharwad, paying guest near SDM Dharwad, PG in Saptapur Dharwad, students PG Malmaddi",
  alternates: {
    canonical: "/pg-in-dharwad",
  },
  openGraph: {
    title: "PG in Dharwad | Boys & Girls Paying Guest with Food",
    description: "Browse verified student and professional PGs in Dharwad near major university campuses.",
    url: "https://www.nammaproperty.in/pg-in-dharwad",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Paying Guest (PG) in Dharwad",
  metaH1: "PG in Dharwad",
  subtitle:
    "Affordable, safe paying guest accommodations in Saptapur, Malmaddi, and near SDM/KUD campuses with homemade meals and Wi-Fi.",
  city: "Dharwad",
  category: "pg",
  localities: [
    "Saptapur",
    "Malmaddi",
    "Kalyan Nagar",
    "Narayanpur",
    "Kelageri",
    "Gandhi Nagar",
  ],
  canonicalUrl: "/pg-in-dharwad",
  averageRentText: "Monthly Fees: ₹4,000 – ₹8,500 (With Food)",
  introDescription:
    "Dharwad is a celebrated educational epicenter with thousands of students attending Karnatak University, SDM Dental & Medical Institutes, IIT Dharwad, and Law Colleges. Our verified PGs in Saptapur and Malmaddi offer peaceful study environments, parental oversight, CCTV surveillance, and hygienic food options.",
  popularFeatures: [
    "Close to KUD, SDM, and IIT Dharwad Campuses",
    "Homely Vegetarian and Egg/Non-Veg Meal Plans",
    "24/7 Hot Water & Power Backup during Study Hours",
  ],
  faqs: [
    {
      question: "What is the monthly fee for girls PGs in Dharwad?",
      answer:
        "Girls PGs in Dharwad typically range from ₹4,500 to ₹7,500 per month, inclusive of 3 meals, hot water, Wi-Fi, and CCTV security.",
    },
    {
      question: "Are PGs in Dharwad located near coaching centers?",
      answer:
        "Yes, many PGs on Namma Property are located within walking distance of Saptapur and Malmaddi, where major competitive exam coaching centers, libraries, and book depots are situated.",
    },
    {
      question: "Can I inspect the PG before paying any booking amount?",
      answer:
        "Absolutely. Use the 'Schedule Visit' button on any listing to book an inspection, or contact the PG warden directly via WhatsApp to tour the facility.",
    },
  ],
};

export default function PgInDharwadPage() {
  return <SeoLandingPage config={config} />;
}