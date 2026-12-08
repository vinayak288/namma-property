import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Houses for Rent in Dharwad | Independent Houses, Flats & Rooms",
  description:
    "Find houses, 1BHK/2BHK flats, and rooms for rent in Dharwad, Karnataka. Verified owners, zero brokerage. Near Karnatak University (KUD), SDM College, Malmaddi, Saptapur, and Kalyan Nagar.",
  keywords:
    "houses for rent in Dharwad, rooms for rent in Dharwad, flats for rent in Dharwad, 2bhk rent Malmaddi, house rent Saptapur, rental homes Dharwad",
  alternates: {
    canonical: "/rent-in-dharwad",
  },
  openGraph: {
    title: "Houses & Flats for Rent in Dharwad | Namma Property",
    description: "Browse verified rental houses and rooms in Dharwad near universities and BRTS stops.",
    url: "https://www.nammaproperty.in/rent-in-dharwad",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Houses & Flats for Rent in Dharwad",
  metaH1: "Houses for Rent in Dharwad",
  subtitle:
    "Find peaceful independent houses, university-proximity apartments, and family homes in Dharwad with direct landlord contact.",
  city: "Dharwad",
  category: "all_rent",
  localities: [
    "Malmaddi",
    "Saptapur",
    "Kalyan Nagar",
    "Narayanpur",
    "Gandhi Nagar",
    "Kelageri",
    "CB Nagar",
  ],
  canonicalUrl: "/rent-in-dharwad",
  averageRentText: "Average 2BHK Rent: ₹7,500 – ₹15,000/mo",
  introDescription:
    "Dharwad, revered as the cultural and educational capital of North Karnataka, offers peaceful, green neighborhoods ideal for students, academicians, and families. Prime localities including Malmaddi, Saptapur, and Kalyan Nagar offer proximity to Karnatak University (KUD), SDM Medical & Dental College, and premier cultural centers. Rental rates here are exceptionally reasonable compared to major metros.",
  popularFeatures: [
    "Walking Distance to KUD & SDM Campuses",
    "Peaceful Residential Neighborhoods with Abundant Greenery",
    "Direct Owner Contact with No Brokerage",
  ],
  faqs: [
    {
      question: "Which are the best localities to rent a house in Dharwad?",
      answer:
        "The most sought-after localities in Dharwad include Malmaddi, Saptapur, Kalyan Nagar, Narayanpur, and Kelageri, offering excellent safety, water availability, and proximity to colleges.",
    },
    {
      question: "What is the typical deposit amount for rented houses in Dharwad?",
      answer:
        "Security deposits in Dharwad typically range from 5 to 10 months of rent, though many landlords on Namma Property offer flexible deposits between ₹30,000 and ₹75,000.",
    },
    {
      question: "How can I contact property owners directly in Dharwad?",
      answer:
        "On Namma Property, every approved listing features direct 'Call Landlord' and 'WhatsApp Owner' buttons so you can speak directly with the verified homeowner.",
    },
  ],
};

export default function RentInDharwadPage() {
  return <SeoLandingPage config={config} />;
}