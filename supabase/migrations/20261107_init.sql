-- ==============================================================================
-- NAMMA PROPERTY - COMPLETE POSTGRESQL & SUPABASE PRODUCTION SCHEMA
-- For Hubli & Dharwad Real Estate Marketplace
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES TABLE (Linked with Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    phone TEXT,
    role TEXT NOT NULL DEFAULT 'seeker' CHECK (role IN ('seeker', 'owner', 'admin')),
    avatar_url TEXT,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    is_blocked BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. LOCATIONS TABLE (Hubli & Dharwad Localities)
CREATE TABLE IF NOT EXISTS public.locations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    city TEXT NOT NULL CHECK (city IN ('Hubli', 'Dharwad')),
    pincode TEXT NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    is_popular BOOLEAN NOT NULL DEFAULT TRUE,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. LISTING PLANS TABLE (Monetization & Pricing)
CREATE TABLE IF NOT EXISTS public.listing_plans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    plan_type TEXT NOT NULL CHECK (plan_type IN ('free', 'premium_boost', 'featured_homepage', 'owner_subscription')),
    price NUMERIC NOT NULL DEFAULT 0,
    validity_days INTEGER NOT NULL DEFAULT 30,
    max_listings INTEGER NOT NULL DEFAULT 1,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    is_premium BOOLEAN NOT NULL DEFAULT FALSE,
    includes_verified_badge BOOLEAN NOT NULL DEFAULT FALSE,
    priority_support BOOLEAN NOT NULL DEFAULT FALSE,
    description TEXT,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PROPERTIES TABLE
CREATE TABLE IF NOT EXISTS public.properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'house', 'apartment', 'independent_house', 'pg',
        'boys_hostel', 'girls_hostel', 'flat', 'commercial',
        'shop', 'office', 'land'
    )),
    listing_type TEXT NOT NULL CHECK (listing_type IN ('rent', 'lease', 'sale')),
    price NUMERIC NOT NULL,
    security_deposit NUMERIC NOT NULL DEFAULT 0,
    maintenance_charges NUMERIC DEFAULT 0,
    city TEXT NOT NULL CHECK (city IN ('Hubli', 'Dharwad')),
    locality TEXT NOT NULL,
    address TEXT NOT NULL,
    pincode TEXT,
    latitude DOUBLE PRECISION NOT NULL DEFAULT 15.3647,
    longitude DOUBLE PRECISION NOT NULL DEFAULT 75.1240,
    bedrooms INTEGER NOT NULL DEFAULT 0,
    bathrooms INTEGER NOT NULL DEFAULT 1,
    balconies INTEGER DEFAULT 0,
    furnishing TEXT NOT NULL CHECK (furnishing IN ('furnished', 'semi-furnished', 'unfurnished')),
    super_builtup_area INTEGER NOT NULL,
    carpet_area INTEGER,
    floor_no INTEGER,
    total_floors INTEGER,
    facing TEXT,
    available_from TEXT DEFAULT 'Immediate',
    parking TEXT NOT NULL DEFAULT 'bike_only',
    water_supply TEXT NOT NULL DEFAULT '24_hours',
    electricity_status TEXT NOT NULL DEFAULT 'backup_available',
    owner_name TEXT NOT NULL,
    owner_phone TEXT NOT NULL,
    owner_email TEXT NOT NULL,
    owner_whatsapp TEXT,
    video_url TEXT,
    status TEXT NOT NULL DEFAULT 'pending_approval' CHECK (status IN ('draft', 'pending_approval', 'approved', 'rejected', 'expired')),
    rejection_reason TEXT,
    is_featured BOOLEAN NOT NULL DEFAULT FALSE,
    is_premium BOOLEAN NOT NULL DEFAULT FALSE,
    is_verified BOOLEAN NOT NULL DEFAULT FALSE,
    views_count INTEGER NOT NULL DEFAULT 0,
    images JSONB NOT NULL DEFAULT '[]'::jsonb,
    amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. PG & HOSTEL SPECIFIC DETAILS
CREATE TABLE IF NOT EXISTS public.pg_hostel_details (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE UNIQUE,
    gender_type TEXT NOT NULL CHECK (gender_type IN ('boys', 'girls', 'co-living')),
    room_sharing_options JSONB NOT NULL DEFAULT '[]'::jsonb,
    single_sharing_price NUMERIC,
    double_sharing_price NUMERIC,
    triple_sharing_price NUMERIC,
    food_included BOOLEAN NOT NULL DEFAULT FALSE,
    food_type TEXT NOT NULL DEFAULT 'veg_only' CHECK (food_type IN ('veg_only', 'veg_and_non_veg', 'no_food')),
    gate_closing_time TEXT,
    notice_period_days INTEGER DEFAULT 30,
    ac_available BOOLEAN NOT NULL DEFAULT FALSE,
    wifi_available BOOLEAN NOT NULL DEFAULT TRUE,
    laundry_available BOOLEAN NOT NULL DEFAULT TRUE,
    attached_bathroom BOOLEAN NOT NULL DEFAULT TRUE,
    target_occupants TEXT NOT NULL DEFAULT 'both',
    house_rules TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    sender_name TEXT NOT NULL,
    sender_email TEXT NOT NULL,
    sender_phone TEXT NOT NULL,
    message TEXT NOT NULL,
    preferred_visit_date DATE,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'closed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. FAVOURITES TABLE
CREATE TABLE IF NOT EXISTS public.favourites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, property_id)
);

-- 8. PAYMENTS & TRANSACTIONS (Razorpay)
CREATE TABLE IF NOT EXISTS public.payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
    plan_id UUID REFERENCES public.listing_plans(id) ON DELETE SET NULL,
    amount NUMERIC NOT NULL,
    currency TEXT NOT NULL DEFAULT 'INR',
    razorpay_order_id TEXT NOT NULL,
    razorpay_payment_id TEXT,
    razorpay_signature TEXT,
    status TEXT NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'authorized', 'captured', 'failed')),
    payment_method TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. NOTIFICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('welcome', 'property_approved', 'property_rejected', 'new_enquiry', 'payment_success', 'admin_alert')),
    link TEXT,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. PROPERTY REPORTS & COMPLAINTS
CREATE TABLE IF NOT EXISTS public.property_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    reporter_name TEXT NOT NULL,
    reporter_email TEXT NOT NULL,
    reporter_phone TEXT,
    reason TEXT NOT NULL CHECK (reason IN ('fake_listing', 'already_rented', 'wrong_price', 'broker_posing_as_owner', 'other')),
    details TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'investigating', 'resolved', 'dismissed')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. ADVERTISEMENTS
CREATE TABLE IF NOT EXISTS public.advertisements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    advertiser_name TEXT NOT NULL,
    banner_url TEXT NOT NULL,
    target_url TEXT NOT NULL,
    placement TEXT NOT NULL CHECK (placement IN ('homepage_hero', 'search_sidebar', 'property_footer')),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    impressions INTEGER NOT NULL DEFAULT 0,
    clicks INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. ADMIN AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    admin_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    details JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==============================================================================
-- INDEXES FOR MAXIMUM SEARCH SPEED (Hubli & Dharwad)
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_properties_city ON public.properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_locality ON public.properties(locality);
CREATE INDEX IF NOT EXISTS idx_properties_category ON public.properties(category);
CREATE INDEX IF NOT EXISTS idx_properties_price ON public.properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_status ON public.properties(status);
CREATE INDEX IF NOT EXISTS idx_properties_bedrooms ON public.properties(bedrooms);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON public.properties(is_featured);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- 1. Profiles: Anyone can view basic info, users can edit only their own
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. Properties: Anyone can view approved properties. Owners can view and manage their own.
CREATE POLICY "Anyone can view approved properties" ON public.properties FOR SELECT USING (status = 'approved');
CREATE POLICY "Owners can view all their properties" ON public.properties FOR SELECT USING (auth.uid() = owner_id);
CREATE POLICY "Owners can insert their properties" ON public.properties FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Owners can update their properties" ON public.properties FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "Owners can delete their properties" ON public.properties FOR DELETE USING (auth.uid() = owner_id);

-- 3. Enquiries: Senders can create enquiries. Owners can view enquiries for their properties.
CREATE POLICY "Anyone can submit enquiry" ON public.enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Owners can view their property enquiries" ON public.enquiries FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.properties WHERE public.properties.id = enquiries.property_id AND public.properties.owner_id = auth.uid())
);

-- ==============================================================================
-- UPDATED_AT TRIGGER
-- ==============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_properties_updated_at
BEFORE UPDATE ON public.properties
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- DEFAULT PLATFORM ADMINISTRATOR RECORD (VINAYAK S NAREGAL)
-- ==============================================================================
-- Note: When auth.users is created for vinayaknaregal7777@gmail.com,
-- assign the admin role:
-- INSERT INTO public.profiles (id, email, full_name, phone, role, is_verified)
-- VALUES ('<USER_AUTH_ID>', 'vinayaknaregal7777@gmail.com', 'Vinayak S Naregal', '+91 7676663029', 'admin', true)
-- ON CONFLICT (email) DO UPDATE SET role = 'admin', full_name = 'Vinayak S Naregal', phone = '+91 7676663029';

