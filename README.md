# Estate-360 — Aurelia Greens Residences

**F3 Project Number:** 45  
**Project Name:** Estate-360 (Interactive 3D/VR Property Experience Platform)

## Project Links

**Live Demo:** [Estate-360 Live Website](https://estate-360-eight.vercel.app/)

**3-Minute Demo Video:** [Watch Estate-360 Project Demo](https://drive.google.com/file/d/1nJfTbRa6u5utihEFrKqTv08G60JzGHId/view?usp=drivesdk)

---

## 1. Project Overview

**Estate-360** is a full-stack interactive 3D property experience platform designed to help prospective home buyers explore residential units spatially before booking an in-person site visit.

Instead of relying solely on flat brochure photographs, visitors can orbit and zoom through a real-time 3D architectural model of three distinct unit types, click interactive room/amenity/pricing hotspots, inspect a synchronized 2D schematic floor plan, compare all three configurations side by side, and submit a validated site-visit enquiry directly into Supabase PostgreSQL.

---

## 2. Problem Statement

Home buyers often struggle to understand room proportions, natural light orientation, circulation flow, and spatial relationships from static photographs and isolated 2D drawings alone. As a result, high-intent enquiries frequently stall until buyers physically visit a sample flat.

Estate-360 bridges this gap by combining an interactive browser-based 3D residence walkthrough, room-level hotspots, a synchronized floor plan, and clear unit comparisons in one responsive web experience.

---

## 3. Features Implemented

### Mandatory Features
1. **Interactive 3D Walkthrough (`Three.js` + `React Three Fiber` + `@react-three/drei`)**
   - Procedural cutaway architectural 3D models dynamically generated for all three unit layouts (`2 BHK Gardenia`, `3 BHK Meridian Corner`, `4 BHK Skycrest Duplex`).
   - Full `OrbitControls` support (drag/touch to rotate, pinch/scroll to zoom, pan) plus touch-friendly on-screen `+` / `−` / `Reset` controls.
   - Smooth animated camera preset transitions (`Dollhouse`, `Top Plan`, `Living`, `Kitchen`, `Master Bed`, `Balcony`).
2. **Clickable 3D Hotspots**
   - Interactive 3D `<Html>` pins covering **Living Room**, **Bedrooms**, **Kitchen**, **Bathrooms**, **Balcony / Sky Deck**, **Amenities**, and **Property Price / Unit Specs**.
   - Selecting any hotspot glides the camera to that space and opens a dismissible detail panel with dimensions, area, specifications, Previous/Next stepper, and a direct enquiry CTA.
3. **Interactive Floor-Plan Viewing Experience**
   - Custom code-generated SVG architectural floor plan synchronized mathematically (`SCALE_SVG_TO_3D`) with the 3D apartment geometry.
   - Clickable rooms display carpet dimensions, finishes, descriptions, and a **"Inspect Room in 3D"** action that jumps back to the 3D view and focuses that room.
4. **Three-Unit Comparison Experience**
   - Responsive comparison matrix (table on desktop, structured cards on mobile) comparing `2 BHK Gardenia`, `3 BHK Meridian Corner`, and `4 BHK Skycrest Duplex` across price, rate/sq.ft., carpet & super built-up areas, configuration, facing/wing, EV parking, and key highlights.
5. **Enquiry CTA & Supabase Lead Submission Form**
   - Validated lead capture form (`name`, `email`, `phone`, `unit_type`, `message`) synced with the currently selected unit.
   - Enforces client-side validation, loading state, duplicate-submission prevention, and genuine error handling without fake success states.
   - Inserts directly into `public.leads` in Supabase PostgreSQL under Row Level Security (`anon INSERT`).
6. **Performance & Mobile Browser Support**
   - Lazy-loaded 3D `<Canvas>` via `next/dynamic(..., { ssr: false })` with loading skeleton and WebGL ErrorBoundary fallback.
   - Responsive mobile layout, touch-action controls, and scrollable camera preset strip.

### Optional Bonus Features Implemented
- **Day / Night Lighting Toggle:** Switches the 3D scene between bright architectural daylight and twilight lighting with warm interior lamp glows.
- **Vastu / Direction Orientation Overlay:** Toggleable N/E/S/W compass overlay paired with unit facing notes and an explicit disclaimer (*"Illustrative orientation overlay — not a certified Vastu assessment."*).
- **Shareable Unit Link:** Generates and copies a `?unit=<unit-id>` URL and restores the selected unit automatically on load.

---

## 4. Technology Stack

- **Framework:** Next.js `16.5.1` (App Router, TypeScript, Turbopack)
- **UI Library:** React `19.3.1`, Tailwind CSS `4.3.3`
- **3D Rendering:** `three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`)
- **Database & Backend:** Supabase PostgreSQL (`@supabase/supabase-js` `^2.120.1`)

---

## 5. Project Structure

```text
estate-360/
├── app/
│   ├── globals.css              # Design tokens, architectural palette, smooth scroll
│   ├── layout.tsx               # Root layout, Geist fonts, metadata
│   └── page.tsx                 # Entry route mounting EstatePlatform
├── components/
│   ├── three/
│   │   ├── ApartmentScene.tsx   # Procedural 3D rooms, furniture, lights, CameraRig, hotspots
│   │   └── WalkthroughCanvas.tsx# R3F Canvas + WebGL ErrorBoundary
│   ├── EnquirySection.tsx       # Validated lead form connected to Supabase public.leads
│   ├── EstatePlatform.tsx       # Shared unit, camera, hotspot & URL state coordinator
│   ├── FloorPlanSection.tsx     # Interactive SVG schematic floor plan + room inspector
│   ├── Footer.tsx               # Footer with disclaimers and section links
│   ├── HeroSection.tsx          # Architectural hero + unit selector cards
│   ├── Navbar.tsx               # Sticky header with responsive navigation & CTA
│   ├── UnitComparisonSection.tsx# 3-unit comparison table (desktop) & cards (mobile)
│   └── WalkthroughSection.tsx   # 3D container, Day/Night, Compass, Share link & hotspot drawer
├── data/
│   └── propertyData.ts          # Single source of truth for property & 3 unit specifications
├── lib/
│   └── supabase.ts              # Singleton Supabase browser client (publishable key only)
├── types/
│   └── property.ts              # TypeScript interfaces for units, rooms, hotspots & camera
├── .env.example                 # Environment variable template
├── next.config.ts               # Next.js configuration
└── package.json                 # Dependencies & scripts
```

---

## 6. Installation & Local Development

### Prerequisites
- Node.js `20+`
- npm (included with Node.js)
- A Supabase project with the `public.leads` table configured

### Installation Steps

```bash
git clone https://github.com/manasvi27017/estate-360.git
cd estate-360
npm install
```

### Environment Variable Setup

Create a `.env.local` file (never commit `.env.local` to Git) using `.env.example` as a reference:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Lint Verification

```bash
npm run lint
npm run build
npm run start
```

---

## 7. Supabase Setup & Database Schema

Estate-360 uses the existing `public.leads` table in Supabase PostgreSQL:

```sql
CREATE TABLE IF NOT EXISTS public.leads (
  id bigint GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  unit_type text,
  message text,
  created_at timestamp with time zone DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public enquiry submissions"
ON public.leads
FOR INSERT
TO anon
WITH CHECK (true);
```

**Security Notes:**
- Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` are used in client code.
- No `service_role` or secret key is stored or used in the frontend.
- Public `SELECT` access is intentionally **not** enabled on `public.leads` to protect visitor contact details; client inserts omit `.select()` so RLS `INSERT` executes cleanly without exposing stored rows.

---

## 8. Sample Property Data & Simulated-Data Disclaimer

> **Disclaimer:** **Illustrative sample data — not an actual property listing.**  
> All project names, dimensions, prices, floor allocations, and orientation notes for *Aurelia Greens Residences* are simulated for software demonstration purposes.

| Unit Type | Configuration | Carpet Area | Super Built-Up | Illustrative Price | Facing |
|---|---|---|---|---|---|
| **2 BHK — Gardenia Residence** | 2 Bed • 2 Bath • 1 Balcony • Utility | 980 sq.ft. | 1,240 sq.ft. | ₹1.18 Cr | East-Facing Entry |
| **3 BHK — Meridian Corner** | 3 Bed • 3 Bath • Corner Deck • Study | 1,420 sq.ft. | 1,785 sq.ft. | ₹1.72 Cr | North-East Corner |
| **4 BHK — Skycrest Duplex** | 4 Bed • 4+1 Bath • Sky Deck • Lounge | 2,180 sq.ft. | 2,740 sq.ft. | ₹2.68 Cr | North-Facing Foyer |

All views (hero summary, 3D walkthrough, hotspots, 2D floor plan, comparison matrix, and enquiry dropdown) read from `data/propertyData.ts` so figures remain consistent everywhere.

---

## 9. 3D Asset Sources & Licenses

All 3D apartment structures, room partitions, glazing, balcony railings, and interior furniture in Estate-360 are **100% original procedural Three.js / React Three Fiber geometry** authored directly in `components/three/ApartmentScene.tsx`.

- No third-party paid `.glb`/`.gltf` models or copyrighted photographs are used.
- All 2D architectural floor plans are custom code-generated SVGs in `components/FloorPlanSection.tsx`.

---

## 10. Design & Technical Assumptions

1. **Simulated Residential Context:** Measurements are presented in square feet (`sq.ft.`) and Indian Rupees (`₹ Cr`) suited to urban residential buyers, while phone validation supports both 10-digit Indian numbers and international 10–15 digit formats.
2. **Cutaway Dollhouse Scale:** Wall heights are modeled at cutaway architectural height (`1.95m`) so buyers can inspect interior layouts from isometric angles without ceilings blocking sightlines.
3. **Anonymous Lead Capture:** Visitors submit enquiries without creating an account; leads are reviewed privately by project administrators inside the Supabase Table Editor.

---

## 11. Technical Trade-Offs

- **Procedural 3D Geometry vs. External `.glb` Models:** Building parameterized architectural rooms in Three.js eliminates multi-megabyte model downloads, avoids third-party licensing risks, and guarantees that switching between 2 BHK, 3 BHK, and 4 BHK dynamically reshapes the 3D apartment to match the 2D floor plan. The trade-off is stylized architectural minimalism rather than photorealistic PBR scanned meshes.
- **Client-Side `?unit=` Sync vs. Server `useSearchParams()`:** Reading `?unit=` inside `useEffect` preserves compatibility with Next.js `cacheComponents: true` static shell prerendering without forcing dynamic server bailouts.

---

## 12. Performance Considerations

- **Code-Splitting 3D Bundle:** `WalkthroughCanvas` is loaded via `next/dynamic(..., { ssr: false })` so Three.js does not block initial HTML rendering or run on the server.
- **Bounded Pixel Ratio:** `<Canvas dpr={[1, 1.75]}>` keeps mobile GPUs crisp without over-rendering on 3x+ screens.
- **Low-Poly Instanced-Style Primitives:** Minimal triangle counts and `1024×1024` shadow maps balance visual depth and smooth interaction on mobile browsers.

---

## 13. Deployment Instructions (Free Tier)

1. Push the repository to GitHub (`main` branch).
2. Import the repository on **Vercel** (Hobby free tier) and set Root Directory to the Next.js project folder (`estate-360` if nested, or repo root).
3. Configure the two environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
4. Deploy and test the live form submission against Supabase `public.leads`.

---

## 14. Pricing / Business Model Idea

Estate-360 can operate as a **B2B SaaS + Project Setup platform** for residential builders and boutique real estate developers:
- **Project Onboarding Tier (One-time setup):** Convert builder CAD floor plans into interactive 3D walkthroughs + floor plan microsites per tower/wing.
- **SaaS Subscription Tier (Monthly per active project):** Hosting, analytics on most-inspected rooms/units, CRM webhook integration for `leads`, custom domain, and multilingual buyer mode.

---

## 15. AI Tools Disclosure

- **AI Coding Assistant (Google Antigravity / Gemini):** Used during development to architect TypeScript data schemas, implement procedural Three.js/React Three Fiber 3D room components, author the interactive SVG floor plan and Tailwind UI components, integrate the Supabase lead insertion logic, and draft documentation. All code was verified via TypeScript/build checks, lint checks, and live browser/database testing.

---

## 16. Known Limitations

- The 3D walkthrough uses stylized architectural furniture primitives rather than photorealistic interior textures or ray-traced lighting.
- The Vastu/direction overlay is an illustrative orientation guide only and not a certified Vastu evaluation.
- No public admin dashboard is built into the app for viewing submitted leads (leads are verified directly inside the Supabase Table Editor to keep visitor data private).
