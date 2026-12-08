import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "PG in Hubli | Boys & Girls Paying Guest with Food & Wi-Fi",
  description:
    "Explore the best PGs in Hubli for students and working professionals. Single, double, and triple sharing paying guests with North & South Indian meals, high-speed Wi-Fi, laundry, and 24/7 security near BVB/KLE Tech, Vidyanagar, and Gokul Road.",
  keywords:
    "PG in Hubli, boys PG in Hubli, girls PG in Hubli, paying guest near BVB Hubli, PG in Vidyanagar, luxury PG Hubli with food",
  alternates: {
    canonical: "/pg-in-hubli",
  },
  openGraph: {
    title: "Best PGs in Hubli | Boys, Girls & Co-Living Paying Guests",
    description: "Verified PGs with food, Wi-Fi, and security near top colleges and tech parks in Hubli.",
    url: "https://www.nammaproperty.in/pg-in-hubli",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Paying Guest (PG) in Hubli",
  metaH1: "PG in Hubli",
  subtitle:
    "Fully furnished PGs for college students and working professionals near KLE Tech/BVB, KIMS, and Vidyanagar with homely food.",
  city: "Hubli",
  category: "pg",
  localities: [
    "Vidyanagar",
    "Shirur Park",
    "Keshwapur",
    "Gokul Road",
    "Akshay Park",
    "Navanagar",
  ],
  canonicalUrl: "/pg-in-hubli",
  averageRentText: "Monthly Fees: ₹4,500 – ₹9,500 (Including 3 Meals)",
  introDescription:
    "Finding clean, safe, and student-friendly PG accommodation in Hubli is now effortless. Our curated listings in Vidyanagar, Shirur Park, and near BVB College (KLE Technological University) feature modern amenities like high-speed Wi-Fi, biometric security, RO drinking water, hygienic kitchen facilities serving authentic Karnataka and North Indian meals, and dedicated study desks.",
  popularFeatures: [
    "Nutritious Breakfast, Lunch & Dinner Included",
    "High-Speed Wi-Fi & Dedicated Study Desks",
    "Single, Double & Triple Sharing Air-Cooled/AC Rooms",
  ],
  faqs: [
    {
      question: "How much does a PG in Hubli cost per month?",
      answer:
        "PG monthly rent in Hubli typically starts from ₹4,500 to ₹6,000 for triple sharing, ₹6,000 to ₹7,500 for double sharing, and ₹8,000 to ₹10,500 for a private single room with attached washroom and meals included.",
    },
    {
      question: "Are food and laundry facilities included in Hubli PGs?",
      answer:
        "Yes, most PGs listed on Namma Property provide 3 daily hygienic vegetarian or non-vegetarian meals along with automatic washing machine laundry access and high-speed Wi-Fi.",
    },
    {
      question: "Which are the best areas for students to find a PG in Hubli?",
      answer:
        "Vidyanagar and Shirur Park are the #1 preferred areas due to their walking distance to BVB College (KLE Tech), Oxford College, libraries, coaching institutes, and BRTS transit stations.",
    },
  ],
};

export default function PgInHubliPage() {
  return <SeoLandingPage config={config} />;
}