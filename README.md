# 🏠 Namma Property (ನಮ್ಮ ಪ್ರಾಪರ್ಟಿ)
> **"Find Your Space. Find Your Home."**  
> A complete, production-ready full-stack real estate marketplace engineered specifically for the people of **Hubli & Dharwad, Karnataka, India**.

---

## 🌟 Key Highlights & Architectural Overview

Namma Property is a purpose-built real estate ecosystem connecting homeowners, student PG/hostel operators, commercial property owners, and property seekers across the Twin Cities.

- **Twin-City Locality Engine:** Dedicated support for 18 Hubli & Dharwad localities (Vidyanagar, Keshwapur, Deshpande Nagar, Gokul Road, Navanagar, Unkal, Shirur Park, Akshay Colony, Hosur, Saptapur, Malmaddi, Jubilee Circle, Vidyagiri, SDM College Area, KUD Campus, etc.).
- **3 User Roles & Instant Persona Switcher:**
  - **Property Seeker:** Search with 10+ local filters, save favorites, compare up to 4 properties side-by-side, send direct visit enquiries.
  - **Property Owner (Landlord):** Multi-step property posting, draft saving, view analytics, direct WhatsApp lead connect.
  - **Platform Administrator:** Control room with approval/rejection queue, listing pricing manager, locality manager, revenue reporting, complaint management.
- **Monetization Engine (Razorpay):**
  - Free standard listing (requires admin check)
  - Search booster (top of locality results)
  - Homepage Spotlight (featured badge + homepage carousel)
  - Annual Owner Pro subscription for PG operators
  - Verified Listing physical badge service
  - Server-side HMAC-SHA256 signature verification
- **Zero-Downtime Database Architecture:**
  - Production PostgreSQL schema with Row Level Security (RLS) in `supabase/migrations/20261107_init.sql`
  - Dual-mode data layer: connects directly to live Supabase, with automatic client persistence fallback during local development.

---

## 🚀 Quick Start Guide

### 1. Requirements
- Node.js 20+ (Portable Node.js is already configured at `C:\Users\Arjun\nodejs`)
- npm 10+

### 2. Start the Development Server
```powershell
Set-Location "C:\Users\Arjun\Documents\namma-property"
$env:Path = "C:\Users\Arjun\nodejs;" + $env:Path
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## 🗄️ Database Setup (Supabase & PostgreSQL)

The full PostgreSQL migration file is located at:
`supabase/migrations/20261107_init.sql`

To deploy to your Supabase project:
1. Log in to [Supabase Console](https://supabase.com/dashboard) and create a project.
2. Go to **SQL Editor** -> **New Query**.
3. Copy the contents of `supabase/migrations/20261107_init.sql` and run it.
4. Copy your project URL and Anon Key into `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## 💳 Razorpay Payment Integration

Razorpay API routes are located at:
- `src/app/api/razorpay/order/route.ts` - creates order
- `src/app/api/razorpay/verify/route.ts` - validates cryptographic signature

Add your test keys in `.env.local`:
```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_YourKeyId
RAZORPAY_KEY_SECRET=YourSecretKey
```

---

## 🛡️ Admin Dashboard Access

- **Platform Owner & Administrator:** **Vinayak S Naregal**
- **Admin Email:** `vinayaknaregal7777@gmail.com`
- **Admin Phone:** `+91 76766 63029`
- **Dashboard URL:** `/admin`
- **Persona Switcher:** Click on the **Role** badge in the navbar to switch to **Admin (Vinayak S Naregal)** instantly.
- **Features:**
  - Approve or reject pending property listings with custom feedback
  - Update listing plan prices dynamically
  - Add new Hubli & Dharwad localities
  - Review transaction logs
  - Handle fake listing complaints

---

## 🎨 Brand Identity & Colors

- **Primary:** Deep Navy Blue (`#142B4A`)
- **Secondary:** Royal Blue (`#2563EB`)
- **Accent:** Warm Orange (`#F59E0B`)
- **Background:** Off White (`#F8FAFC`)
- **Cards:** Pure White (`#FFFFFF`)
- **Text:** Dark Charcoal (`#1E293B`)
