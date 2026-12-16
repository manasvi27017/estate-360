import type {
  HotspotSpec,
  ProjectOverview,
  RoomRect,
  UnitId,
  UnitSpec,
} from "@/types/property";

export const SCALE_SVG_TO_3D = 0.15;

/**
 * Converts a 2D SVG plan rectangle (on a 100x70 canvas) into 3D floor coordinates
 * centered near (0, 0) so the 3D apartment and 2D floor plan stay spatially identical.
 */
function toSceneBounds(
  planRect: RoomRect["planRect"],
  floorType: RoomRect["sceneBounds"]["floorType"]
): RoomRect["sceneBounds"] {
  const cx = planRect.x + planRect.w / 2;
  const cy = planRect.y + planRect.h / 2;

  return {
    x: Number(((cx - 50) * SCALE_SVG_TO_3D).toFixed(3)),
    z: Number(((cy - 35) * SCALE_SVG_TO_3D).toFixed(3)),
    w: Number((planRect.w * SCALE_SVG_TO_3D).toFixed(3)),
    d: Number((planRect.h * SCALE_SVG_TO_3D).toFixed(3)),
    floorType,
  };
}

function makeRoom(
  config: Omit<RoomRect, "sceneBounds"> & {
    floorType: RoomRect["sceneBounds"]["floorType"];
  }
): RoomRect {
  const { floorType, ...rest } = config;
  return {
    ...rest,
    sceneBounds: toSceneBounds(config.planRect, floorType),
  };
}

function roomCenter3D(room: RoomRect, y = 1.15) {
  return {
    x: room.sceneBounds.x,
    y,
    z: room.sceneBounds.z,
  };
}

export const PROJECT_OVERVIEW: ProjectOverview = {
  platformName: "Estate-360",
  projectNumber: "F3 Project #45",
  propertyName: "Aurelia Greens Residences",
  locationLabel: "Whitefield Corridor, Bengaluru (Sample Enclave)",
  disclaimer: "Illustrative sample data — not an actual property listing.",
  vastuDisclaimer:
    "Illustrative orientation overlay — not a certified Vastu assessment.",
  tagline: "Step inside before you visit.",
  description:
    "Explore architectural layouts in real-time 3D, inspect room dimensions on interactive floor plans, compare three distinct residence types, and book a guided site visit.",
  sharedAmenities: [
    {
      name: "28,000 sq.ft. Clubhouse",
      detail: "Co-working lounge, indoor squash court, and private screening room",
    },
    {
      name: "Temperature-Controlled Pool",
      detail: "25m infinity lap pool with shaded cabanas and kids splash deck",
    },
    {
      name: "Biophilic Podium Garden",
      detail: "Vehicle-free landscaped promenade, reflexology walk, and yoga pavilion",
    },
    {
      name: "EV & Smart Access",
      detail: "Dedicated EV-ready parking bays, biometric lobbies, and solar common lighting",
    },
  ],
};

// --- UNIT 1: 2 BHK GARDENIA ---
const rooms2Bhk: RoomRect[] = [
  makeRoom({
    id: "kitchen",
    label: "Kitchen & Utility",
    shortLabel: "Kitchen",
    category: "kitchen",
    dimensions: "10'6\" × 8'6\"",
    areaSqFt: 89,
    finish: "Quartz stone counter & anti-skid porcelain tile",
    description:
      "Efficient L-shaped modular kitchen with concealed chimney ducting and an attached ventilated utility alcove.",
    planRect: { x: 18, y: 12, w: 22, h: 19, fill: "#EAE4D9" },
    floorType: "tile",
  }),
  makeRoom({
    id: "living",
    label: "Living & Dining",
    shortLabel: "Living",
    category: "living",
    dimensions: "18'0\" × 12'0\"",
    areaSqFt: 216,
    finish: "Engineered warm oak flooring & matte acoustic ceiling",
    description:
      "Bright open-plan living and 4-seat dining lounge opening directly onto the landscaped East balcony.",
    planRect: { x: 40, y: 12, w: 28, h: 26, fill: "#F5F1E8" },
    floorType: "wood",
  }),
  makeRoom({
    id: "balcony",
    label: "Garden Balcony",
    shortLabel: "Balcony",
    category: "balcony",
    dimensions: "12'0\" × 5'6\"",
    areaSqFt: 66,
    finish: "Textured outdoor slate decking & laminated glass balustrade",
    description:
      "Morning-sun sit-out deck overlooking the vehicle-free central podium courtyard.",
    planRect: { x: 68, y: 12, w: 14, h: 26, fill: "#E1ECE7" },
    floorType: "stone",
  }),
  makeRoom({
    id: "bedroom-2",
    label: "Second / Guest Bedroom",
    shortLabel: "Bedroom 2",
    category: "bedroom",
    dimensions: "11'6\" × 10'6\"",
    areaSqFt: 121,
    finish: "Engineered oak planks & full-height sliding window",
    description:
      "Flexible second bedroom suited for family guests or a quiet work-from-home studio.",
    planRect: { x: 18, y: 31, w: 22, h: 27, fill: "#EFECE4" },
    floorType: "wood",
  }),
  makeRoom({
    id: "bathroom",
    label: "Primary & Common Baths",
    shortLabel: "Bathrooms (2)",
    category: "bathroom",
    dimensions: "2 × (7'0\" × 6'0\")",
    areaSqFt: 84,
    finish: "Matte ceramic wall tiles & frameless glass shower screen",
    description:
      "Two well-ventilated wet zones featuring wall-hung sanitaryware, stone vanity ledges, and concealed diverters.",
    planRect: { x: 40, y: 38, w: 15, h: 20, fill: "#E6ECEF" },
    floorType: "bath",
  }),
  makeRoom({
    id: "bedroom",
    label: "Primary Bedroom",
    shortLabel: "Master Bed",
    category: "bedroom",
    dimensions: "13'6\" × 11'6\"",
    areaSqFt: 155,
    finish: "Warm oak flooring & recessed wardrobe niche",
    description:
      "Corner-lit master suite with dedicated wardrobe bay, queen/king bed clearance, and attached bath access.",
    planRect: { x: 55, y: 38, w: 27, h: 20, fill: "#F1ECE2" },
    floorType: "wood",
  }),
];

const hotspots2Bhk: HotspotSpec[] = [
  {
    id: "hs-living",
    title: "Living & Dining Lounge",
    subtitle: "Open-plan social hub",
    category: "living",
    badgeText: "Living",
    roomId: "living",
    position: roomCenter3D(rooms2Bhk[1], 1.15),
    cameraPosition: { x: 1.8, y: 3.1, z: 3.6 },
    cameraTarget: roomCenter3D(rooms2Bhk[1], 0.5),
    dimensions: "18'0\" × 12'0\"",
    area: "216 sq.ft.",
    highlights: [
      "Full-height 8 ft sliding glazing to Garden Balcony",
      "Cross-breeze axis aligned with East facade",
      "Concealed curtain pelmets and modular media wall",
    ],
    description:
      "Designed so natural morning daylight reaches deep into the dining zone without wasting hallway circulation.",
  },
  {
    id: "hs-kitchen",
    title: "L-Shaped Kitchen & Utility",
    subtitle: "Ergonomic work triangle",
    category: "kitchen",
    badgeText: "Kitchen",
    roomId: "kitchen",
    position: roomCenter3D(rooms2Bhk[0], 1.15),
    cameraPosition: { x: -4.2, y: 3.2, z: 1.8 },
    cameraTarget: roomCenter3D(rooms2Bhk[0], 0.5),
    dimensions: "10'6\" × 8'6\"",
    area: "89 sq.ft.",
    highlights: [
      "Engineered quartz countertop with stainless double sink",
      "Dedicated washing machine & dishwasher points",
      "Pre-piped gas safety & chimney exhaust provision",
    ],
    description:
      "Compact yet clutter-free culinary workspace positioned close to the dining area and service utility.",
  },
  {
    id: "hs-bedroom",
    title: "Primary & Guest Bedrooms",
    subtitle: "2 Private sleeping suites",
    category: "bedroom",
    badgeText: "Bedrooms",
    roomId: "bedroom",
    position: roomCenter3D(rooms2Bhk[5], 1.15),
    cameraPosition: { x: 4.5, y: 3.3, z: 4.2 },
    cameraTarget: roomCenter3D(rooms2Bhk[5], 0.5),
    dimensions: "13'6\" × 11'6\" (Primary)",
    area: "155 + 121 sq.ft.",
    highlights: [
      "Acoustic laminated double-glazed bedroom windows",
      "Dedicated 2 ft deep recessed wardrobe alcove",
      "Second bedroom doubles smoothly as a home study",
    ],
    description:
      "Quiet bedroom wing separated from the entrance foyer for acoustic privacy during work or rest.",
  },
  {
    id: "hs-bathroom",
    title: "2 Modern Bathrooms",
    subtitle: "En-suite + Common",
    category: "bathroom",
    badgeText: "Bathrooms",
    roomId: "bathroom",
    position: roomCenter3D(rooms2Bhk[4], 1.15),
    cameraPosition: { x: 0.4, y: 3.6, z: 4.4 },
    cameraTarget: roomCenter3D(rooms2Bhk[4], 0.45),
    dimensions: "2 × (7'0\" × 6'0\")",
    area: "84 sq.ft. combined",
    highlights: [
      "Anti-skid matte porcelain flooring",
      "Separate wet/dry zone with glass partition",
      "Solar-heated water line + geyser backup point",
    ],
    description:
      "Thoughtfully proportioned bath spaces maximizing storage niches and dry-floor drainage.",
  },
  {
    id: "hs-balcony",
    title: "East Garden Balcony",
    subtitle: "Podium-facing deck",
    category: "balcony",
    badgeText: "Balcony",
    roomId: "balcony",
    position: roomCenter3D(rooms2Bhk[2], 1.15),
    cameraPosition: { x: 6.2, y: 2.8, z: 2.2 },
    cameraTarget: roomCenter3D(rooms2Bhk[2], 0.5),
    dimensions: "12'0\" × 5'6\"",
    area: "66 sq.ft.",
    highlights: [
      "Toughened laminated glass railing for unobstructed views",
      "Weatherproof exterior wall sconce & planter ledge",
      "Comfortable seating for 2–3 lounge chairs",
    ],
    description:
      "An outdoor extension of the living room designed for morning coffee and container gardening.",
  },
  {
    id: "hs-amenities",
    title: "Podium & Clubhouse Amenities",
    subtitle: "Included community access",
    category: "amenities",
    badgeText: "Amenities",
    position: { x: 3.9, y: 1.5, z: -2.9 },
    cameraPosition: { x: 6.8, y: 4.5, z: -4.2 },
    cameraTarget: { x: 2.5, y: 0.4, z: -1.5 },
    highlights: [
      "28,000 sq.ft. resident clubhouse & co-working lounge",
      "25m temperature-controlled lap pool & yoga deck",
      "1 covered EV-ready basement parking bay",
    ],
    description:
      "All Gardenia residents receive full membership access to the central podium gardens, fitness studio, and EV infrastructure.",
  },
  {
    id: "hs-pricing",
    title: "Gardenia Unit Pricing & Specs",
    subtitle: "Illustrative sample quote",
    category: "pricing",
    badgeText: "₹1.18 Cr",
    position: { x: -0.6, y: 1.5, z: -3.5 },
    cameraPosition: { x: 0.5, y: 7.4, z: 7.4 },
    cameraTarget: { x: 0, y: 0.3, z: 0 },
    area: "980 sq.ft. Carpet / 1,240 sq.ft. SBA",
    highlights: [
      "Illustrative base price: ₹1.18 Cr (₹9,516 / sq.ft.)",
      "East-facing typical floors 3–12 • 1 EV-ready bay",
      "Illustrative sample data — not an actual property listing",
    ],
    description:
      "Ideal entry residence for young professionals or small families prioritizing low-waste layout efficiency.",
  },
];

// --- UNIT 2: 3 BHK MERIDIAN CORNER ---
const rooms3Bhk: RoomRect[] = [
  makeRoom({
    id: "kitchen",
    label: "Island Kitchen & Utility",
    shortLabel: "Kitchen",
    category: "kitchen",
    dimensions: "12'6\" × 9'6\"",
    areaSqFt: 119,
    finish: "Sintered stone island & satin ceramic backsplash",
    description:
      "Open breakfast-counter kitchen with double-bowl sink, tall pantry unit, and dedicated wet utility balcony.",
    planRect: { x: 10, y: 8, w: 24, h: 22, fill: "#EAE4D9" },
    floorType: "tile",
  }),
  makeRoom({
    id: "living",
    label: "Living, Dining & Study Nook",
    shortLabel: "Living & Study",
    category: "living",
    dimensions: "22'0\" × 14'0\"",
    areaSqFt: 308,
    finish: "Wide-plank European oak & recessed linear cove lighting",
    description:
      "Expansive dual-aspect corner living pavilion with 6-seat dining zone and integrated home-office desk alcove.",
    planRect: { x: 34, y: 8, w: 38, h: 28, fill: "#F5F1E8" },
    floorType: "wood",
  }),
  makeRoom({
    id: "balcony",
    label: "Wraparound Corner Balcony",
    shortLabel: "Corner Deck",
    category: "balcony",
    dimensions: "16'0\" × 6'0\"",
    areaSqFt: 96,
    finish: "Thermowood composite deck & frameless glass rail",
    description:
      "Generous corner outdoor deck framing unobstructed North-East skyline and garden views.",
    planRect: { x: 72, y: 8, w: 18, h: 28, fill: "#E1ECE7" },
    floorType: "stone",
  }),
  makeRoom({
    id: "bedroom-2",
    label: "Bedroom 2 (En-Suite)",
    shortLabel: "Bedroom 2",
    category: "bedroom",
    dimensions: "12'6\" × 11'0\"",
    areaSqFt: 138,
    finish: "Natural oak flooring & acoustic corner glazing",
    description:
      "Full-size family bedroom with built-in study ledge and direct access to its dedicated bathroom.",
    planRect: { x: 10, y: 30, w: 24, h: 32, fill: "#EFECE4" },
    floorType: "wood",
  }),
  makeRoom({
    id: "bedroom-3",
    label: "Bedroom 3 / Flex Suite",
    shortLabel: "Bedroom 3",
    category: "bedroom",
    dimensions: "11'6\" × 10'6\"",
    areaSqFt: 121,
    finish: "Warm oak flooring & sliding pocket door option",
    description:
      "Adaptable third bedroom suited for children, visiting parents, or a private media room.",
    planRect: { x: 34, y: 36, w: 20, h: 26, fill: "#F0ECE3" },
    floorType: "wood",
  }),
  makeRoom({
    id: "bathroom",
    label: "Bathrooms (3 Baths)",
    shortLabel: "Bathrooms (3)",
    category: "bathroom",
    dimensions: "3 × (7'6\" × 6'0\")",
    areaSqFt: 135,
    finish: "Fluted stone accent wall & thermostatic rain showers",
    description:
      "Three complete bathrooms including a twin-vanity master bath, guest en-suite, and common powder/bath.",
    planRect: { x: 54, y: 36, w: 13, h: 26, fill: "#E6ECEF" },
    floorType: "bath",
  }),
  makeRoom({
    id: "bedroom",
    label: "Master Bedroom Suite",
    shortLabel: "Master Suite",
    category: "bedroom",
    dimensions: "15'0\" × 12'6\"",
    areaSqFt: 188,
    finish: "Herringbone oak floor & walk-in wardrobe bay",
    description:
      "Spacious corner master suite featuring walk-in closet zoning, king-bed bay, and secondary sit-out window.",
    planRect: { x: 67, y: 36, w: 23, h: 26, fill: "#F1ECE2" },
    floorType: "wood",
  }),
];

const hotspots3Bhk: HotspotSpec[] = [
  {
    id: "hs-living",
    title: "Corner Living, Dining & Study",
    subtitle: "Dual-aspect 308 sq.ft. hall",
    category: "living",
    badgeText: "Living",
    roomId: "living",
    position: roomCenter3D(rooms3Bhk[1], 1.2),
    cameraPosition: { x: 1.5, y: 3.4, z: 4.2 },
    cameraTarget: roomCenter3D(rooms3Bhk[1], 0.5),
    dimensions: "22'0\" × 14'0\"",
    area: "308 sq.ft.",
    highlights: [
      "Corner glazing delivers 180-degree natural daylight",
      "6-seater dining layout with dedicated WFH study nook",
      "10 ft clear floor-to-slab ceiling height",
    ],
    description:
      "Our signature Meridian floorplate centers daily life around a bright, clutter-free living and dining pavilion.",
  },
  {
    id: "hs-kitchen",
    title: "Breakfast Island Kitchen",
    subtitle: "With enclosed utility bay",
    category: "kitchen",
    badgeText: "Kitchen",
    roomId: "kitchen",
    position: roomCenter3D(rooms3Bhk[0], 1.2),
    cameraPosition: { x: -5.4, y: 3.3, z: 1.6 },
    cameraTarget: roomCenter3D(rooms3Bhk[0], 0.5),
    dimensions: "12'6\" × 9'6\"",
    area: "119 sq.ft.",
    highlights: [
      "Peninsula breakfast counter with 2 bar stools",
      "Separate wet utility zone screened from living room",
      "Space for side-by-side double-door refrigerator",
    ],
    description:
      "Balanced open-social kitchen that maintains visual connection to the dining table while keeping utility chores tucked away.",
  },
  {
    id: "hs-bedroom",
    title: "3 Bedrooms incl. Master Suite",
    subtitle: "Private wing separation",
    category: "bedroom",
    badgeText: "Bedrooms",
    roomId: "bedroom",
    position: roomCenter3D(rooms3Bhk[6], 1.2),
    cameraPosition: { x: 5.2, y: 3.5, z: 4.9 },
    cameraTarget: roomCenter3D(rooms3Bhk[6], 0.5),
    dimensions: "15'0\" × 12'6\" (Master)",
    area: "188 + 138 + 121 sq.ft.",
    highlights: [
      "Master suite includes dedicated walk-in wardrobe alcove",
      "2 bedrooms feature attached en-suite bathrooms",
      "Zero shared bedroom walls between Master and Bedroom 2",
    ],
    description:
      "Three distinct bedrooms give growing families privacy for every member plus flexible work/guest space.",
  },
  {
    id: "hs-bathroom",
    title: "3 Contemporary Bathrooms",
    subtitle: "Twin-basin master bath",
    category: "bathroom",
    badgeText: "Bathrooms",
    roomId: "bathroom",
    position: roomCenter3D(rooms3Bhk[5], 1.2),
    cameraPosition: { x: 1.4, y: 3.9, z: 5.0 },
    cameraTarget: roomCenter3D(rooms3Bhk[5], 0.45),
    dimensions: "3 × (7'6\" × 6'0\")",
    area: "135 sq.ft. combined",
    highlights: [
      "Master bath equipped with rain shower & dual vanity",
      "Exhaust ducts + natural ventilation louvres",
      "Water-saving dual-flush concealed cisterns",
    ],
    description:
      "Engineered wet cores grouped efficiently for low plumbing noise and effortless maintenance.",
  },
  {
    id: "hs-balcony",
    title: "Wraparound Corner Balcony",
    subtitle: "North-East skyline deck",
    category: "balcony",
    badgeText: "Balcony",
    roomId: "balcony",
    position: roomCenter3D(rooms3Bhk[2], 1.2),
    cameraPosition: { x: 7.4, y: 3.0, z: 2.0 },
    cameraTarget: roomCenter3D(rooms3Bhk[2], 0.5),
    dimensions: "16'0\" × 6'0\"",
    area: "96 sq.ft.",
    highlights: [
      "Fits outdoor lounge sofa + coffee table + herb planters",
      "Drip-irrigation ready planter trough",
      "6 ft clear depth for comfortable dining outdoors",
    ],
    description:
      "A true outdoor room capturing gentle morning light and cooling evening cross-breezes.",
  },
  {
    id: "hs-amenities",
    title: "Clubhouse, Pool & 2 EV Bays",
    subtitle: "Signature community perks",
    category: "amenities",
    badgeText: "Amenities",
    position: { x: 4.8, y: 1.55, z: -3.5 },
    cameraPosition: { x: 7.5, y: 4.8, z: -4.8 },
    cameraTarget: { x: 2.5, y: 0.4, z: -1.5 },
    highlights: [
      "2 covered tandem EV-ready parking bays included",
      "Priority booking for Clubhouse co-working pods & party lawn",
      "25m infinity pool, squash court, and jogging loop",
    ],
    description:
      "Meridian Corner residences include dual EV parking capacity alongside full access to Aurelia Greens' 28,000 sq.ft. clubhouse.",
  },
  {
    id: "hs-pricing",
    title: "Meridian Corner Pricing & Specs",
    subtitle: "Illustrative sample quote",
    category: "pricing",
    badgeText: "₹1.72 Cr",
    position: { x: -0.4, y: 1.55, z: -4.1 },
    cameraPosition: { x: 0.5, y: 8.2, z: 8.6 },
    cameraTarget: { x: 0, y: 0.3, z: 0 },
    area: "1,420 sq.ft. Carpet / 1,785 sq.ft. SBA",
    highlights: [
      "Illustrative base price: ₹1.72 Cr (₹9,636 / sq.ft.)",
      "North-East corner wing • Typical Levels 4–16",
      "Illustrative sample data — not an actual property listing",
    ],
    description:
      "Our most balanced family floorplate combining dual-aspect natural light, 3 bedrooms, and generous storage.",
  },
];

// --- UNIT 3: 4 BHK SKYCREST DUPLEX ---
const rooms4Bhk: RoomRect[] = [
  makeRoom({
    id: "kitchen",
    label: "Show Kitchen & Wet Utility",
    shortLabel: "Show Kitchen",
    category: "kitchen",
    dimensions: "14'6\" × 10'6\"",
    areaSqFt: 152,
    finish: "Book-matched sintered marble island & concealed appliance wall",
    description:
      "Dual-zone dry show kitchen with central island plus an enclosed wet scullery and service entry.",
    planRect: { x: 6, y: 6, w: 24, h: 24, fill: "#EAE4D9" },
    floorType: "tile",
  }),
  makeRoom({
    id: "living",
    label: "Grand Living & Dining Pavilion",
    shortLabel: "Grand Living",
    category: "living",
    dimensions: "26'0\" × 16'0\"",
    areaSqFt: 416,
    finish: "Italian-style honed travertine & chevron hardwood inlay",
    description:
      "Entertainer's 26 ft pavilion accommodating formal living, 8-seat dining, and seamless indoor-outdoor terrace flow.",
    planRect: { x: 30, y: 6, w: 44, h: 29, fill: "#F5F1E8" },
    floorType: "wood",
  }),
  makeRoom({
    id: "balcony",
    label: "Sky Deck Terrace",
    shortLabel: "Sky Deck",
    category: "balcony",
    dimensions: "22'0\" × 7'6\"",
    areaSqFt: 165,
    finish: "Architectural granite pavers & recessed pergola soffit",
    description:
      "Private 165 sq.ft. elevated terrace deck with sunset lounge seating and built-in biophilic planters.",
    planRect: { x: 74, y: 6, w: 20, h: 29, fill: "#E1ECE7" },
    floorType: "stone",
  }),
  makeRoom({
    id: "bedroom-2",
    label: "Bedroom 2 & Family Lounge",
    shortLabel: "Bed 2 & Lounge",
    category: "bedroom",
    dimensions: "14'0\" × 12'0\"",
    areaSqFt: 168,
    finish: "Engineered walnut planks & acoustic wall panelling",
    description:
      "Private suite paired with a cozy family media/den zone separated from formal entertaining spaces.",
    planRect: { x: 6, y: 30, w: 24, h: 34, fill: "#EFECE4" },
    floorType: "wood",
  }),
  makeRoom({
    id: "bedroom-3",
    label: "Bedrooms 3 & 4 Wing",
    shortLabel: "Bedrooms 3 & 4",
    category: "bedroom",
    dimensions: "2 × (12'0\" × 11'0\")",
    areaSqFt: 268,
    finish: "Warm hardwood flooring & custom study desks",
    description:
      "Two well-lit en-suite bedrooms designed for multi-generational living or executive guest accommodation.",
    planRect: { x: 30, y: 35, w: 20, h: 29, fill: "#F0ECE3" },
    floorType: "wood",
  }),
  makeRoom({
    id: "bathroom",
    label: "4 En-Suite Baths + Powder",
    shortLabel: "Bathrooms (4+1)",
    category: "bathroom",
    dimensions: "4 En-Suites + Powder",
    areaSqFt: 210,
    finish: "Terrazzo slab counters, freestanding tub bay & brassware",
    description:
      "Four full en-suite bathrooms plus a dedicated guest powder room near the foyer.",
    planRect: { x: 50, y: 35, w: 16, h: 29, fill: "#E6ECEF" },
    floorType: "bath",
  }),
  makeRoom({
    id: "bedroom",
    label: "Primary Master Suite",
    shortLabel: "Primary Suite",
    category: "bedroom",
    dimensions: "17'0\" × 14'0\"",
    areaSqFt: 238,
    finish: "Chevron hardwood, dressing gallery & acoustic glazing",
    description:
      "Signature corner master suite with private dressing gallery, lounge seating, and spa-inspired bath access.",
    planRect: { x: 66, y: 35, w: 28, h: 29, fill: "#F1ECE2" },
    floorType: "wood",
  }),
];

const hotspots4Bhk: HotspotSpec[] = [
  {
    id: "hs-living",
    title: "Grand Living & Dining Pavilion",
    subtitle: "416 sq.ft. entertaining hall",
    category: "living",
    badgeText: "Living",
    roomId: "living",
    position: roomCenter3D(rooms4Bhk[1], 1.25),
    cameraPosition: { x: 1.4, y: 3.6, z: 4.5 },
    cameraTarget: roomCenter3D(rooms4Bhk[1], 0.55),
    dimensions: "26'0\" × 16'0\"",
    area: "416 sq.ft.",
    highlights: [
      "Seats 8+ at formal dining beside a 7-seat L-sofa lounge",
      "10.5 ft elevated ceiling height on upper signature levels",
      "Direct 14 ft wide sliding opening to the Sky Deck",
    ],
    description:
      "Tailored for gracious hosting with an effortless indoor-outdoor flow onto the private Sky Deck.",
  },
  {
    id: "hs-kitchen",
    title: "Show Kitchen & Wet Scullery",
    subtitle: "Dual dry + wet kitchen",
    category: "kitchen",
    badgeText: "Kitchen",
    roomId: "kitchen",
    position: roomCenter3D(rooms4Bhk[0], 1.25),
    cameraPosition: { x: -5.8, y: 3.5, z: 1.8 },
    cameraTarget: roomCenter3D(rooms4Bhk[0], 0.5),
    dimensions: "14'6\" × 10'6\"",
    area: "152 sq.ft.",
    highlights: [
      "Central stone prep island with breakfast overhang",
      "Enclosed wet scullery keeps heavy cooking aromas isolated",
      "Dedicated staff/service utility entry",
    ],
    description:
      "A chef-ready dual kitchen separating social presentation from everyday utility prep.",
  },
  {
    id: "hs-bedroom",
    title: "4 En-Suite Bedrooms + Lounge",
    subtitle: "238 sq.ft. Master Suite",
    category: "bedroom",
    badgeText: "Bedrooms",
    roomId: "bedroom",
    position: roomCenter3D(rooms4Bhk[6], 1.25),
    cameraPosition: { x: 5.5, y: 3.7, z: 5.2 },
    cameraTarget: roomCenter3D(rooms4Bhk[6], 0.55),
    dimensions: "17'0\" × 14'0\" (Primary)",
    area: "238 + 168 + 268 sq.ft.",
    highlights: [
      "All 4 bedrooms feature private en-suite bathrooms",
      "Primary suite includes full walk-in dressing gallery",
      "Secondary family lounge doubles as private media den",
    ],
    description:
      "Generous spatial zoning crafted for multi-generational households seeking both togetherness and quiet retreat.",
  },
  {
    id: "hs-bathroom",
    title: "4 En-Suite Baths + Powder",
    subtitle: "Spa-grade fixtures",
    category: "bathroom",
    badgeText: "Bathrooms",
    roomId: "bathroom",
    position: roomCenter3D(rooms4Bhk[5], 1.25),
    cameraPosition: { x: 0.9, y: 4.1, z: 5.4 },
    cameraTarget: roomCenter3D(rooms4Bhk[5], 0.45),
    dimensions: "4 En-Suites + Guest Powder",
    area: "210 sq.ft. combined",
    highlights: [
      "Primary bath features soaking tub bay + rain shower",
      "Guest powder room positioned off main foyer",
      "Heated mirror demisters & concealed storage",
    ],
    description:
      "Hotel-caliber wet rooms engineered with water-efficient fixtures and natural ventilation.",
  },
  {
    id: "hs-balcony",
    title: "Private Sky Deck Terrace",
    subtitle: "165 sq.ft. outdoor pavilion",
    category: "balcony",
    badgeText: "Sky Deck",
    roomId: "balcony",
    position: roomCenter3D(rooms4Bhk[2], 1.25),
    cameraPosition: { x: 8.1, y: 3.2, z: 2.2 },
    cameraTarget: roomCenter3D(rooms4Bhk[2], 0.5),
    dimensions: "22'0\" × 7'6\"",
    area: "165 sq.ft.",
    highlights: [
      "Accommodates outdoor dining table & deep lounge chairs",
      "Acoustic wind-baffle glass parapet for upper floors",
      "Integrated outdoor lighting & irrigation tap",
    ],
    description:
      "Elevated sky terrace offering panoramic twilight views across the landscaped enclave.",
  },
  {
    id: "hs-amenities",
    title: "Signature Amenities & Fast EV",
    subtitle: "2 Independent bays + Concierge",
    category: "amenities",
    badgeText: "Amenities",
    position: { x: 5.4, y: 1.6, z: -3.9 },
    cameraPosition: { x: 8.2, y: 5.2, z: -5.2 },
    cameraTarget: { x: 2.5, y: 0.4, z: -1.5 },
    highlights: [
      "2 independent covered bays + dedicated 7.4kW EV charger",
      "Private biometric lift lobby access on upper floors",
      "Full Clubhouse, infinity pool, and concierge desk access",
    ],
    description:
      "Skycrest residents enjoy upper-level privacy, fast EV charging, and curated lifestyle amenities.",
  },
  {
    id: "hs-pricing",
    title: "Skycrest Pricing & Specs",
    subtitle: "Illustrative sample quote",
    category: "pricing",
    badgeText: "₹2.68 Cr",
    position: { x: -0.3, y: 1.6, z: -4.4 },
    cameraPosition: { x: 0.5, y: 9.0, z: 9.5 },
    cameraTarget: { x: 0, y: 0.3, z: 0 },
    area: "2,180 sq.ft. Carpet / 2,740 sq.ft. SBA",
    highlights: [
      "Illustrative base price: ₹2.68 Cr (₹9,781 / sq.ft.)",
      "North-facing Signature Levels 17–22 • 2 EV Bays",
      "Illustrative sample data — not an actual property listing",
    ],
    description:
      "Flagship Skycrest residence crafted for buyers seeking villa-like proportions in a secure high-rise.",
  },
];

export const PROPERTY_UNITS: UnitSpec[] = [
  {
    id: "2bhk-gardenia",
    name: "2 BHK — Gardenia Residence",
    shortName: "2 BHK Gardenia",
    tagline: "Efficient, sunlit living for young households",
    configuration: "2 Bed • 2 Bath • 1 Balcony • Utility",
    bedrooms: 2,
    bathrooms: 2,
    balconies: 1,
    carpetAreaSqFt: 980,
    superBuiltUpAreaSqFt: 1240,
    priceDisplay: "₹1.18 Cr",
    priceLakhs: 118,
    pricePerSqFt: "₹9,516 / sq.ft.",
    facing: "East-Facing Entry",
    vastuNote: "East entry • North-East living zone • South-West primary suite",
    wingLevel: "East Wing • Levels 3–12",
    parking: "1 Covered EV-Ready Bay",
    possessionEstimate: "Illustrative Q4 2027",
    summary:
      "A smartly proportioned 2-bedroom layout eliminating wasted corridor area while opening the living room onto a landscaped East balcony.",
    keyHighlights: [
      "Zero-corridor-waste floorplate (79% carpet efficiency)",
      "Cross-ventilated Living + East Garden Balcony",
      "Separate utility alcove off L-shaped kitchen",
    ],
    footprint: { width: 9.8, depth: 7.1 },
    cameraPresets: {
      dollhouse: {
        label: "Dollhouse",
        position: { x: 6.8, y: 7.4, z: 8.2 },
        target: { x: 0, y: 0.4, z: 0 },
      },
      "top-plan": {
        label: "Top Plan",
        position: { x: 0.01, y: 11.2, z: 0.01 },
        target: { x: 0, y: 0, z: 0 },
      },
      living: {
        label: "Living",
        position: { x: 1.8, y: 3.1, z: 3.6 },
        target: roomCenter3D(rooms2Bhk[1], 0.5),
      },
      kitchen: {
        label: "Kitchen",
        position: { x: -4.2, y: 3.2, z: 1.8 },
        target: roomCenter3D(rooms2Bhk[0], 0.5),
      },
      bedroom: {
        label: "Master Bed",
        position: { x: 4.5, y: 3.3, z: 4.2 },
        target: roomCenter3D(rooms2Bhk[5], 0.5),
      },
      balcony: {
        label: "Balcony",
        position: { x: 6.2, y: 2.8, z: 2.2 },
        target: roomCenter3D(rooms2Bhk[2], 0.5),
      },
    },
    rooms: rooms2Bhk,
    hotspots: hotspots2Bhk,
  },
  {
    id: "3bhk-meridian",
    name: "3 BHK — Meridian Corner",
    shortName: "3 BHK Meridian",
    tagline: "Dual-aspect corner layout with dedicated study nook",
    configuration: "3 Bed • 3 Bath • Corner Deck • Study",
    bedrooms: 3,
    bathrooms: 3,
    balconies: 2,
    carpetAreaSqFt: 1420,
    superBuiltUpAreaSqFt: 1785,
    priceDisplay: "₹1.72 Cr",
    priceLakhs: 172,
    pricePerSqFt: "₹9,636 / sq.ft.",
    facing: "North-East Corner",
    vastuNote: "North-East corner light • Walk-in South-East/South master wing",
    wingLevel: "Corner Wing • Levels 4–16",
    parking: "2 Covered Tandem EV Bays",
    possessionEstimate: "Illustrative Q4 2027",
    summary:
      "Our flagship 3-bedroom corner home pairing a 22 ft dual-aspect living room and WFH study nook with a wraparound balcony and walk-in master wardrobe.",
    keyHighlights: [
      "Dual-aspect North-East corner daylighting",
      "Breakfast island kitchen + dedicated study nook",
      "Wraparound 96 sq.ft. corner outdoor deck",
    ],
    footprint: { width: 12.2, depth: 8.3 },
    cameraPresets: {
      dollhouse: {
        label: "Dollhouse",
        position: { x: 8.0, y: 8.4, z: 9.6 },
        target: { x: 0, y: 0.4, z: 0 },
      },
      "top-plan": {
        label: "Top Plan",
        position: { x: 0.01, y: 13.0, z: 0.01 },
        target: { x: 0, y: 0, z: 0 },
      },
      living: {
        label: "Living",
        position: { x: 1.5, y: 3.4, z: 4.2 },
        target: roomCenter3D(rooms3Bhk[1], 0.5),
      },
      kitchen: {
        label: "Kitchen",
        position: { x: -5.4, y: 3.3, z: 1.6 },
        target: roomCenter3D(rooms3Bhk[0], 0.5),
      },
      bedroom: {
        label: "Master Suite",
        position: { x: 5.2, y: 3.5, z: 4.9 },
        target: roomCenter3D(rooms3Bhk[6], 0.5),
      },
      balcony: {
        label: "Corner Deck",
        position: { x: 7.4, y: 3.0, z: 2.0 },
        target: roomCenter3D(rooms3Bhk[2], 0.5),
      },
    },
    rooms: rooms3Bhk,
    hotspots: hotspots3Bhk,
  },
  {
    id: "4bhk-skycrest",
    name: "4 BHK — Skycrest Duplex",
    shortName: "4 BHK Skycrest",
    tagline: "Upper-level sanctuary with Sky Deck & dry/wet kitchens",
    configuration: "4 Bed • 4+1 Bath • Sky Deck • Family Lounge",
    bedrooms: 4,
    bathrooms: 4,
    balconies: 2,
    carpetAreaSqFt: 2180,
    superBuiltUpAreaSqFt: 2740,
    priceDisplay: "₹2.68 Cr",
    priceLakhs: 268,
    pricePerSqFt: "₹9,781 / sq.ft.",
    facing: "North-Facing Private Foyer",
    vastuNote: "North entrance foyer • East-North Sky Deck • South-West master sanctuary",
    wingLevel: "Signature Levels 17–22",
    parking: "2 Independent Bays + Fast EV",
    possessionEstimate: "Illustrative Q1 2028",
    summary:
      "Expansive 2,740 sq.ft. upper-level residence featuring a 26 ft entertaining pavilion, dry show kitchen plus wet scullery, family lounge, and a 165 sq.ft. Sky Deck.",
    keyHighlights: [
      "Private biometric lift lobby & 165 sq.ft. Sky Deck",
      "Show island kitchen + enclosed wet scullery",
      "4 en-suite bedrooms + guest powder room + family lounge",
    ],
    footprint: { width: 13.4, depth: 8.9 },
    cameraPresets: {
      dollhouse: {
        label: "Dollhouse",
        position: { x: 8.8, y: 9.0, z: 10.6 },
        target: { x: 0, y: 0.4, z: 0 },
      },
      "top-plan": {
        label: "Top Plan",
        position: { x: 0.01, y: 14.2, z: 0.01 },
        target: { x: 0, y: 0, z: 0 },
      },
      living: {
        label: "Grand Living",
        position: { x: 1.4, y: 3.6, z: 4.5 },
        target: roomCenter3D(rooms4Bhk[1], 0.55),
      },
      kitchen: {
        label: "Show Kitchen",
        position: { x: -5.8, y: 3.5, z: 1.8 },
        target: roomCenter3D(rooms4Bhk[0], 0.5),
      },
      bedroom: {
        label: "Primary Suite",
        position: { x: 5.5, y: 3.7, z: 5.2 },
        target: roomCenter3D(rooms4Bhk[6], 0.55),
      },
      balcony: {
        label: "Sky Deck",
        position: { x: 8.1, y: 3.2, z: 2.2 },
        target: roomCenter3D(rooms4Bhk[2], 0.5),
      },
    },
    rooms: rooms4Bhk,
    hotspots: hotspots4Bhk,
  },
];

export const DEFAULT_UNIT_ID: UnitId = "3bhk-meridian";

export function getUnitById(id: string | null | undefined): UnitSpec {
  return (
    PROPERTY_UNITS.find((unit) => unit.id === id) ??
    PROPERTY_UNITS.find((unit) => unit.id === DEFAULT_UNIT_ID) ??
    PROPERTY_UNITS[0]
  );
}
