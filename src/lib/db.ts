import { Property, Enquiry, PropertyReport, LocationItem, ListingPlan, PaymentRecord } from "@/types";
import { INITIAL_PROPERTIES } from "./mock-data";
import { HUBLI_DHARWAD_LOCATIONS } from "./locations-data";
import { DEFAULT_LISTING_PLANS } from "./plans-data";
import { supabase, isSupabaseConfigured } from "./supabase";

// In-memory / localStorage cache fallback for zero-downtime execution
let memoryProperties: Property[] = [...INITIAL_PROPERTIES];
let memoryLocations: LocationItem[] = [...HUBLI_DHARWAD_LOCATIONS];
let memoryEnquiries: Enquiry[] = [
  {
    id: "enq-1",
    property_id: "prop-hubli-01",
    property_title: "Spacious 3 BHK Luxury Apartment near BVB College",
    sender_name: "Ramesh Angadi",
    sender_email: "ramesh.angadi@gmail.com",
    sender_phone: "+91 94480 55443",
    message: "Hi, I am looking to move in by next month with family. Is car parking covered? Can we visit this Saturday morning?",
    preferred_visit_date: "2026-11-14",
    status: "new",
    created_at: "2026-11-06T14:30:00Z",
  },
  {
    id: "enq-2",
    property_id: "prop-dharwad-02",
    property_title: "Sai Krupa Deluxe Girls PG & Hostel with Pure Veg Food",
    sender_name: "Sneha Patil",
    sender_email: "sneha.p@gmail.com",
    sender_phone: "+91 88840 12345",
    message: "Hello, my sister is joining Karnatak University next semester. Is single sharing available with attached bath?",
    preferred_visit_date: "2026-11-12",
    status: "contacted",
    created_at: "2026-11-05T10:15:00Z",
  },
];
let memoryReports: PropertyReport[] = [];
let memoryPlans: ListingPlan[] = [...DEFAULT_LISTING_PLANS];
let memoryPayments: PaymentRecord[] = [
  {
    id: "pay-001",
    user_id: "owner-1",
    property_id: "prop-hubli-01",
    plan_id: "plan-featured-home",
    plan_name: "Homepage Spotlight",
    amount: 999,
    currency: "INR",
    razorpay_order_id: "order_Nmb89s11",
    razorpay_payment_id: "pay_Nmc99aa2",
    status: "captured",
    payment_method: "upi",
    created_at: "2026-11-01T10:05:00Z",
  },
];

// Helper to initialize browser localStorage if available
function initClientStorage() {
  if (typeof window === "undefined") return;
  try {
    const storedProps = localStorage.getItem("namma_properties");
    if (storedProps) {
      memoryProperties = JSON.parse(storedProps);
    } else {
      localStorage.setItem("namma_properties", JSON.stringify(memoryProperties));
    }

    const storedEnqs = localStorage.getItem("namma_enquiries");
    if (storedEnqs) {
      memoryEnquiries = JSON.parse(storedEnqs);
    } else {
      localStorage.setItem("namma_enquiries", JSON.stringify(memoryEnquiries));
    }
  } catch (err) {
    console.warn("Client storage init warning:", err);
  }
}

function persistClientProperties() {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("namma_properties", JSON.stringify(memoryProperties));
    } catch (e) {
      console.warn("Persist error:", e);
    }
  }
}

function persistClientEnquiries() {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("namma_enquiries", JSON.stringify(memoryEnquiries));
    } catch (e) {
      console.warn("Persist error:", e);
    }
  }
}

// ----------------------------------------------------
// PROPERTIES API
// ----------------------------------------------------

export async function getProperties(filter?: {
  city?: string;
  locality?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  furnishing?: string;
  status?: string;
  isFeatured?: boolean;
}): Promise<Property[]> {
  initClientStorage();

  if (isSupabaseConfigured && supabase) {
    try {
      let query = supabase.from("properties").select("*");
      if (filter?.status && filter.status !== "all") {
        query = query.eq("status", filter.status);
      } else if (!filter?.status) {
        query = query.eq("status", "approved");
      }
      if (filter?.city) query = query.eq("city", filter.city);
      if (filter?.locality) query = query.eq("locality", filter.locality);
      if (filter?.category) query = query.eq("category", filter.category);
      if (filter?.minPrice) query = query.gte("price", filter.minPrice);
      if (filter?.maxPrice) query = query.lte("price", filter.maxPrice);
      if (filter?.bedrooms) query = query.eq("bedrooms", filter.bedrooms);
      if (filter?.furnishing) query = query.eq("furnishing", filter.furnishing);

      const { data, error } = await query.order("created_at", { ascending: false });
      if (!error && data && data.length > 0) {
        return data as Property[];
      }
    } catch (err) {
      console.warn("Supabase query error, fallback to memory:", err);
    }
  }

  // Fallback in-memory query
  return memoryProperties.filter((p) => {
    if (filter?.status && filter.status !== "all" && p.status !== filter.status) return false;
    if (!filter?.status && p.status !== "approved") return false;
    if (filter?.city && p.city.toLowerCase() !== filter.city.toLowerCase()) return false;
    if (filter?.locality && p.locality.toLowerCase() !== filter.locality.toLowerCase()) return false;
    if (filter?.category && p.category !== filter.category) return false;
    if (filter?.minPrice && p.price < filter.minPrice) return false;
    if (filter?.maxPrice && p.price > filter.maxPrice) return false;
    if (filter?.bedrooms && p.bedrooms !== filter.bedrooms) return false;
    if (filter?.furnishing && p.furnishing !== filter.furnishing) return false;
    if (filter?.isFeatured !== undefined && p.is_featured !== filter.isFeatured) return false;
    return true;
  });
}

export async function getPropertyById(id: string): Promise<Property | null> {
  initClientStorage();

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("properties").select("*").eq("id", id).single();
      if (!error && data) return data as Property;
    } catch (e) {
      console.warn("Error fetching property by id:", e);
    }
  }

  const prop = memoryProperties.find((p) => p.id === id || p.slug === id);
  if (prop) {
    // Increment view count
    prop.views_count = (prop.views_count || 0) + 1;
    persistClientProperties();
    return prop;
  }
  return null;
}

export async function createProperty(property: Omit<Property, "id" | "created_at" | "updated_at" | "views_count">): Promise<Property> {
  initClientStorage();

  const newProperty: Property = {
    ...property,
    id: `prop-${Date.now()}`,
    views_count: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("properties").insert([newProperty]).select().single();
      if (!error && data) return data as Property;
    } catch (e) {
      console.warn("Supabase insert error:", e);
    }
  }

  memoryProperties.unshift(newProperty);
  persistClientProperties();
  return newProperty;
}

export async function updateProperty(
  id: string,
  updates: Partial<Property>
): Promise<Property | null> {
  initClientStorage();

  const index = memoryProperties.findIndex((p) => p.id === id);
  if (index !== -1) {
    memoryProperties[index] = {
      ...memoryProperties[index],
      ...updates,
      updated_at: new Date().toISOString(),
    };
    persistClientProperties();

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from("properties")
          .update({ ...updates, updated_at: new Date().toISOString() })
          .eq("id", id);
      } catch (err) {
        console.warn("Supabase property update error:", err);
      }
    }

    return memoryProperties[index];
  }
  return null;
}

export async function updatePropertyStatus(
  id: string,
  status: Property["status"],
  rejectionReason?: string
): Promise<Property | null> {
  initClientStorage();

  const index = memoryProperties.findIndex((p) => p.id === id);
  if (index !== -1) {
    memoryProperties[index].status = status;
    if (rejectionReason) {
      memoryProperties[index].rejection_reason = rejectionReason;
    }
    memoryProperties[index].updated_at = new Date().toISOString();
    persistClientProperties();

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase
          .from("properties")
          .update({ status, rejection_reason: rejectionReason, updated_at: new Date().toISOString() })
          .eq("id", id);
      } catch (err) {
        console.warn("Supabase status update error:", err);
      }
    }

    return memoryProperties[index];
  }
  return null;
}

export async function deleteProperty(id: string): Promise<boolean> {
  initClientStorage();
  memoryProperties = memoryProperties.filter((p) => p.id !== id);
  persistClientProperties();

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("properties").delete().eq("id", id);
    } catch (e) {
      console.warn("Supabase delete error:", e);
    }
  }
  return true;
}

// ----------------------------------------------------
// ENQUIRIES API
// ----------------------------------------------------

export async function createEnquiry(enquiry: Omit<Enquiry, "id" | "created_at" | "status">): Promise<Enquiry> {
  initClientStorage();

  const newEnquiry: Enquiry = {
    ...enquiry,
    id: `enq-${Date.now()}`,
    status: "new",
    created_at: new Date().toISOString(),
  };

  memoryEnquiries.unshift(newEnquiry);
  persistClientEnquiries();

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from("enquiries").insert([newEnquiry]);
    } catch (e) {
      console.warn("Supabase enquiry error:", e);
    }
  }

  return newEnquiry;
}

export async function getEnquiries(ownerEmail?: string): Promise<Enquiry[]> {
  initClientStorage();
  if (!ownerEmail) return memoryEnquiries;
  // Filter for properties owned by this email
  const ownerPropertyIds = new Set(
    memoryProperties.filter((p) => p.owner_email === ownerEmail).map((p) => p.id)
  );
  return memoryEnquiries.filter((e) => ownerPropertyIds.has(e.property_id));
}

export async function getSeekerEnquiries(seekerContact?: string): Promise<Enquiry[]> {
  initClientStorage();
  if (!seekerContact) return memoryEnquiries;
  const cleanContact = seekerContact.toLowerCase().trim();
  return memoryEnquiries.filter(
    (e) =>
      e.sender_email?.toLowerCase().trim() === cleanContact ||
      e.sender_phone?.replace(/[^0-9]/g, "").includes(cleanContact.replace(/[^0-9]/g, ""))
  );
}

// ----------------------------------------------------
// LOCATIONS & PLANS
// ----------------------------------------------------

export function getLocations(): LocationItem[] {
  return memoryLocations;
}

export function addLocation(location: LocationItem): LocationItem {
  memoryLocations.push(location);
  return location;
}

export function getListingPlans(): ListingPlan[] {
  return memoryPlans;
}

export function updatePlanPrice(planId: string, newPrice: number): ListingPlan | null {
  const plan = memoryPlans.find((p) => p.id === planId);
  if (plan) {
    plan.price = newPrice;
    return plan;
  }
  return null;
}

export function getPayments(): PaymentRecord[] {
  return memoryPayments;
}

export function recordPayment(payment: PaymentRecord): void {
  memoryPayments.unshift(payment);
}

export function submitReport(report: Omit<PropertyReport, "id" | "created_at" | "status">): PropertyReport {
  const newReport: PropertyReport = {
    ...report,
    id: `rep-${Date.now()}`,
    status: "pending",
    created_at: new Date().toISOString(),
  };
  memoryReports.unshift(newReport);
  return newReport;
}

export function getReports(): PropertyReport[] {
  return memoryReports;
}
