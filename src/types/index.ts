export type UserRole = "seeker" | "owner" | "pg_hostel_owner" | "admin";

export type City = "Hubli" | "Dharwad";

export type PropertyCategory =
  | "house"
  | "apartment"
  | "independent_house"
  | "pg"
  | "hostel"
  | "boys_hostel"
  | "girls_hostel"
  | "flat"
  | "commercial"
  | "shop"
  | "office"
  | "land";

export type ListingType = "rent" | "lease" | "sale";

export type FurnishingStatus = "furnished" | "semi-furnished" | "unfurnished";

export type PropertyStatus =
  | "draft"
  | "pending_approval"
  | "approved"
  | "rejected"
  | "expired";

export type PGSharingType = "single" | "double" | "triple" | "four_plus";

export type GenderPreference = "boys" | "girls" | "co-living";

export type FoodType = "veg_only" | "veg_and_non_veg" | "no_food";

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  is_verified: boolean;
  is_blocked: boolean;
  created_at: string;
}

export interface LocationItem {
  id: string;
  name: string;
  city: City;
  pincode: string;
  latitude: number;
  longitude: number;
  is_popular: boolean;
  property_count?: number;
  image_url?: string;
}

export interface PropertyImage {
  id: string;
  property_id: string;
  image_url: string;
  is_primary: boolean;
  caption?: string;
  display_order: number;
}

export interface PGHostelDetails {
  id?: string;
  property_id: string;
  gender_type: GenderPreference;
  room_sharing_options: PGSharingType[];
  single_sharing_price?: number;
  double_sharing_price?: number;
  triple_sharing_price?: number;
  food_included: boolean;
  food_type: FoodType;
  gate_closing_time?: string;
  notice_period_days: number;
  ac_available: boolean;
  wifi_available: boolean;
  laundry_available: boolean;
  attached_bathroom: boolean;
  target_occupants: "students" | "working_professionals" | "both";
  house_rules?: string;
}

export interface Property {
  id: string;
  owner_id: string;
  title: string;
  slug: string;
  description: string;
  category: PropertyCategory;
  listing_type: ListingType;
  price: number;
  security_deposit: number;
  maintenance_charges?: number;
  city: City;
  locality: string;
  address: string;
  pincode?: string;
  latitude: number;
  longitude: number;
  bedrooms: number;
  bathrooms: number;
  balconies?: number;
  furnishing: FurnishingStatus;
  super_builtup_area: number; // sq ft
  carpet_area?: number;
  floor_no?: number;
  total_floors?: number;
  facing?: string;
  available_from: string;
  parking: "car_and_bike" | "car_only" | "bike_only" | "none";
  water_supply: "24_hours" | "corporation_and_borewell" | "corporation_only" | "borewell_only";
  electricity_status: "no_powercut" | "rare_powercut" | "backup_available";
  owner_name: string;
  owner_phone: string;
  owner_email: string;
  owner_whatsapp?: string;
  video_url?: string;
  status: PropertyStatus;
  rejection_reason?: string;
  is_featured: boolean;
  is_premium: boolean;
  is_verified: boolean;
  views_count: number;
  images: string[];
  amenities: string[];
  pg_details?: PGHostelDetails;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  property_id: string;
  property_title?: string;
  user_id?: string;
  sender_name: string;
  sender_email: string;
  sender_phone: string;
  message: string;
  preferred_visit_date?: string;
  status: "new" | "contacted" | "scheduled" | "closed";
  created_at: string;
}

export interface ListingPlan {
  id: string;
  name: string;
  plan_type: "free" | "premium_boost" | "featured_homepage" | "owner_subscription";
  price: number; // INR
  validity_days: number;
  max_listings: number;
  is_featured: boolean;
  is_premium: boolean;
  includes_verified_badge: boolean;
  priority_support: boolean;
  description: string;
  features: string[];
  active: boolean;
}

export interface PaymentRecord {
  id: string;
  user_id: string;
  property_id?: string;
  plan_id: string;
  plan_name: string;
  amount: number;
  currency: string;
  razorpay_order_id: string;
  razorpay_payment_id?: string;
  status: "created" | "authorized" | "captured" | "failed";
  payment_method?: string;
  created_at: string;
}

export interface PropertyReport {
  id: string;
  property_id: string;
  property_title?: string;
  reporter_name: string;
  reporter_email: string;
  reporter_phone?: string;
  reason: "fake_listing" | "already_rented" | "wrong_price" | "broker_posing_as_owner" | "other";
  details: string;
  status: "pending" | "investigating" | "resolved" | "dismissed";
  created_at: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: "welcome" | "property_approved" | "property_rejected" | "new_enquiry" | "payment_success" | "admin_alert";
  link?: string;
  is_read: boolean;
  created_at: string;
}

export interface Advertisement {
  id: string;
  title: string;
  advertiser_name: string;
  banner_url: string;
  target_url: string;
  placement: "homepage_hero" | "search_sidebar" | "property_footer";
  active: boolean;
  impressions: number;
  clicks: number;
}
