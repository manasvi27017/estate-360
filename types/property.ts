export type UnitId = "2bhk-gardenia" | "3bhk-meridian" | "4bhk-skycrest";

export type HotspotCategory =
  | "living"
  | "bedroom"
  | "kitchen"
  | "bathroom"
  | "balcony"
  | "amenities"
  | "pricing";

export type CameraPresetId = "dollhouse" | "top-plan" | "living" | "kitchen" | "bedroom" | "balcony";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface RoomRect {
  id: string;
  label: string;
  shortLabel: string;
  category: HotspotCategory;
  /** Architectural dimensions string, e.g. 22'0" x 14'0" */
  dimensions: string;
  areaSqFt: number;
  finish: string;
  description: string;
  /** Normalized SVG / 2D coordinates on a 100x70 architectural grid */
  planRect: {
    x: number;
    y: number;
    w: number;
    h: number;
    fill: string;
  };
  /** Corresponding 3D floor zone in meters (centered near origin) */
  sceneBounds: {
    x: number;
    z: number;
    w: number;
    d: number;
    floorType: "wood" | "tile" | "stone" | "bath";
  };
}

export interface HotspotSpec {
  id: string;
  title: string;
  subtitle: string;
  category: HotspotCategory;
  badgeText: string;
  position: Vec3;
  cameraPosition: Vec3;
  cameraTarget: Vec3;
  dimensions?: string;
  area?: string;
  highlights: string[];
  description: string;
  /** Optional linked room id in floor plan */
  roomId?: string;
}

export interface UnitSpec {
  id: UnitId;
  name: string;
  shortName: string;
  tagline: string;
  configuration: string;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  carpetAreaSqFt: number;
  superBuiltUpAreaSqFt: number;
  priceDisplay: string;
  priceLakhs: number;
  pricePerSqFt: string;
  facing: string;
  vastuNote: string;
  wingLevel: string;
  parking: string;
  possessionEstimate: string;
  summary: string;
  keyHighlights: string[];
  /** Bounding footprint in 3D meters for base slab & exterior frame */
  footprint: {
    width: number;
    depth: number;
  };
  /** Camera presets tailored to this unit's scale */
  cameraPresets: Record<
    CameraPresetId,
    {
      label: string;
      position: Vec3;
      target: Vec3;
    }
  >;
  rooms: RoomRect[];
  hotspots: HotspotSpec[];
}

export interface ProjectOverview {
  platformName: string;
  projectNumber: string;
  propertyName: string;
  locationLabel: string;
  disclaimer: string;
  vastuDisclaimer: string;
  tagline: string;
  description: string;
  sharedAmenities: {
    name: string;
    detail: string;
  }[];
}
