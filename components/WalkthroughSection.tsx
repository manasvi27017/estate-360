"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { PROJECT_OVERVIEW, PROPERTY_UNITS } from "@/data/propertyData";
import type { CameraGoal } from "@/components/three/ApartmentScene";
import type {
  CameraPresetId,
  HotspotSpec,
  UnitId,
  UnitSpec,
} from "@/types/property";

const WalkthroughCanvas = dynamic(
  () => import("@/components/three/WalkthroughCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#EAE6DC] text-stone-700">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-stone-300 border-t-amber-700" />
        <p className="text-sm font-medium tracking-wide">
          Loading interactive 3D residence...
        </p>
      </div>
    ),
  }
);

interface WalkthroughSectionProps {
  unit: UnitSpec;
  onSelectUnit: (unitId: UnitId) => void;
  selectedHotspot: HotspotSpec | null;
  onSelectHotspot: (hotspot: HotspotSpec | null) => void;
  activePreset: CameraPresetId;
  onSelectPreset: (preset: CameraPresetId) => void;
  cameraGoal: CameraGoal;
  onZoomStep: (delta: number) => void;
  zoomStepRequest: { delta: number; nonce: number } | null;
  onScrollToFloorPlan: () => void;
  onScrollToEnquiry: () => void;
}

const PRESET_ORDER: CameraPresetId[] = [
  "dollhouse",
  "top-plan",
  "living",
  "kitchen",
  "bedroom",
  "balcony",
];

export function WalkthroughSection({
  unit,
  onSelectUnit,
  selectedHotspot,
  onSelectHotspot,
  activePreset,
  onSelectPreset,
  cameraGoal,
  onZoomStep,
  zoomStepRequest,
  onScrollToFloorPlan,
  onScrollToEnquiry,
}: WalkthroughSectionProps) {
  const [isNightMode, setIsNightMode] = useState(false);
  const [showVastuOverlay, setShowVastuOverlay] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShareUnit = async () => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("unit", unit.id);
    const shareText = url.toString();

    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      window.history.replaceState(null, "", `?unit=${unit.id}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleCycleHotspot = (direction: 1 | -1) => {
    const list = unit.hotspots;
    if (!list.length) return;
    if (!selectedHotspot) {
      onSelectHotspot(list[0]);
      return;
    }
    const idx = list.findIndex((h) => h.id === selectedHotspot.id);
    const nextIdx = (idx + direction + list.length) % list.length;
    onSelectHotspot(list[nextIdx]);
  };

  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-heading"
      className="scroll-mt-20 border-y border-stone-200 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Unit Tabs */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800 ring-1 ring-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                Interactive 3D Walkthrough
              </span>
              <span className="text-xs font-medium text-stone-500">
                {PROJECT_OVERVIEW.disclaimer}
              </span>
            </div>
            <h2
              id="walkthrough-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Explore {unit.name} in 3D
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              Rotate, zoom, switch camera angles, or click any hotspot pin to
              inspect room dimensions, finishes, amenities, and pricing.
            </p>
          </div>

          {/* Unit Switcher Pills */}
          <div
            role="tablist"
            aria-label="Select residence unit type"
            className="flex flex-wrap gap-2"
          >
            {PROPERTY_UNITS.map((item) => {
              const active = item.id === unit.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => onSelectUnit(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-left text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    active
                      ? "bg-stone-900 text-white shadow-sm"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  <div>{item.shortName}</div>
                  <div
                    className={`text-[11px] font-normal ${
                      active ? "text-stone-300" : "text-stone-500"
                    }`}
                  >
                    {item.carpetAreaSqFt.toLocaleString()} sq.ft. •{" "}
                    {item.priceDisplay}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Utility Toolbar: Day/Night, Orientation Overlay, Share Link, Floor Plan Jump */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border border-b-0 border-stone-200 bg-stone-50 px-3 py-2.5 sm:px-4">
          <div className="flex flex-wrap items-center gap-2">
            {/* Day / Night toggle */}
            <button
              type="button"
              onClick={() => setIsNightMode((prev) => !prev)}
              aria-pressed={isNightMode}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                isNightMode
                  ? "border-slate-700 bg-slate-900 text-amber-200"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              <span aria-hidden="true">{isNightMode ? "🌙" : "☀️"}</span>
              <span>{isNightMode ? "Night Lighting" : "Daylight View"}</span>
            </button>

            {/* Vastu / Direction Overlay toggle */}
            <button
              type="button"
              onClick={() => setShowVastuOverlay((prev) => !prev)}
              aria-pressed={showVastuOverlay}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                showVastuOverlay
                  ? "border-emerald-700 bg-emerald-900 text-emerald-50"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              <span aria-hidden="true">🧭</span>
              <span>Orientation / Vastu Overlay</span>
            </button>

            {/* Shareable unit link */}
            <button
              type="button"
              onClick={handleShareUnit}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 cursor-pointer"
            >
              <span aria-hidden="true">🔗</span>
              <span>{copiedLink ? "Unit Link Copied!" : "Share Unit Link"}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onScrollToFloorPlan}
              className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-100 cursor-pointer"
            >
              View 2D Floor Plan ↓
            </button>
            <button
              type="button"
              onClick={onScrollToEnquiry}
              className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-800 cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* 3D Viewport Container */}
        <div className="relative h-[470px] w-full overflow-hidden rounded-b-2xl border border-stone-200 bg-[#EAE6DC] shadow-inner sm:h-[560px] lg:h-[620px]">
          <WalkthroughCanvas
            unit={unit}
            hotspots={unit.hotspots}
            selectedHotspotId={selectedHotspot?.id ?? null}
            onSelectHotspot={(hs) => onSelectHotspot(hs)}
            cameraGoal={cameraGoal}
            zoomStepRequest={zoomStepRequest}
            isNightMode={isNightMode}
            onSwitchToFloorPlan={onScrollToFloorPlan}
          />

          {/* Top-Left Unit Quick Badge & Interaction Hint */}
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col gap-1.5 sm:left-4 sm:top-4">
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/90 px-3 py-1.5 text-xs font-medium text-stone-800 shadow-sm backdrop-blur-sm">
              <span className="font-semibold">{unit.shortName}</span>
              <span className="text-stone-400">•</span>
              <span>{unit.facing}</span>
              <span className="hidden text-stone-400 sm:inline">•</span>
              <span className="hidden text-amber-800 font-semibold sm:inline">
                {unit.priceDisplay}
              </span>
            </div>
            <p className="hidden rounded-md bg-stone-900/75 px-2.5 py-1 text-[11px] text-stone-100 backdrop-blur-sm sm:inline-block w-fit">
              Drag to orbit • Scroll / pinch to zoom • Click pins to inspect
            </p>
          </div>

          {/* Optional Vastu / Direction Compass Overlay */}
          {showVastuOverlay && (
            <div className="absolute right-3 top-3 z-20 w-56 rounded-xl border border-emerald-200 bg-white/95 p-3 shadow-lg backdrop-blur-md sm:right-4 sm:top-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    Directional Compass
                  </p>
                  <p className="text-xs font-semibold text-stone-900">
                    {unit.facing}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowVastuOverlay(false)}
                  aria-label="Close directional overlay"
                  className="rounded p-0.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <div className="my-2 flex items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  className="h-20 w-20"
                  role="img"
                  aria-label="North East South West compass overlay"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="#F4F7F5"
                    stroke="#1E4D45"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <line
                    x1="50"
                    y1="14"
                    x2="50"
                    y2="86"
                    stroke="#94A3B8"
                    strokeWidth="1"
                  />
                  <line
                    x1="14"
                    y1="50"
                    x2="86"
                    y2="50"
                    stroke="#94A3B8"
                    strokeWidth="1"
                  />
                  <polygon points="50,16 44,48 56,48" fill="#1E4D45" />
                  <polygon points="50,84 44,52 56,52" fill="#CBD5E1" />
                  <text
                    x="50"
                    y="11"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fill="#1E4D45"
                  >
                    N
                  </text>
                  <text
                    x="92"
                    y="53"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#334155"
                  >
                    E
                  </text>
                  <text
                    x="50"
                    y="96"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#334155"
                  >
                    S
                  </text>
                  <text
                    x="8"
                    y="53"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="600"
                    fill="#334155"
                  >
                    W
                  </text>
                </svg>
              </div>
              <p className="text-[11px] leading-snug text-stone-700">
                {unit.vastuNote}
              </p>
              <p className="mt-1.5 border-t border-stone-200 pt-1.5 text-[10px] text-stone-500">
                {PROJECT_OVERVIEW.vastuDisclaimer}
              </p>
            </div>
          )}

          {/* Selected Hotspot Info Panel */}
          {selectedHotspot && (
            <aside
              aria-label="Selected hotspot details"
              className="absolute bottom-14 left-3 right-3 z-20 max-h-[62%] overflow-y-auto rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-2xl backdrop-blur-md sm:bottom-16 sm:left-auto sm:right-4 sm:w-96 sm:max-h-[75%]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-900">
                    {selectedHotspot.category}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-stone-900 sm:text-lg">
                    {selectedHotspot.title}
                  </h3>
                  <p className="text-xs font-medium text-stone-500">
                    {selectedHotspot.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectHotspot(null)}
                  aria-label="Close hotspot details"
                  className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-semibold text-stone-600 transition hover:bg-stone-200 hover:text-stone-900 cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              {(selectedHotspot.dimensions || selectedHotspot.area) && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedHotspot.dimensions && (
                    <span className="rounded-md bg-stone-100 px-2.5 py-1 font-mono text-xs text-stone-800">
                      {selectedHotspot.dimensions}
                    </span>
                  )}
                  {selectedHotspot.area && (
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 font-mono text-xs font-medium text-emerald-900">
                      {selectedHotspot.area}
                    </span>
                  )}
                </div>
              )}

              <p className="mt-3 text-xs leading-relaxed text-stone-700 sm:text-sm">
                {selectedHotspot.description}
              </p>

              <ul className="mt-3 space-y-1.5 border-t border-stone-100 pt-3">
                {selectedHotspot.highlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-stone-700"
                  >
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-stone-100 pt-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCycleHotspot(-1)}
                    className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCycleHotspot(1)}
                    className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
                <button
                  type="button"
                  onClick={onScrollToEnquiry}
                  className="rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
                >
                  Enquire ({unit.shortName})
                </button>
              </div>
            </aside>
          )}

          {/* Bottom Controls Bar: Camera Presets + Touch Zoom/Reset */}
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between gap-2 sm:bottom-4 sm:left-4 sm:right-4">
            {/* Scrollable Camera Preset Strip */}
            <div className="flex max-w-[72%] items-center gap-1.5 overflow-x-auto rounded-xl bg-white/90 p-1.5 shadow-md backdrop-blur-sm sm:max-w-none">
              {PRESET_ORDER.map((presetId) => {
                const preset = unit.cameraPresets[presetId];
                const isActive = activePreset === presetId && !selectedHotspot;
                return (
                  <button
                    key={presetId}
                    type="button"
                    onClick={() => onSelectPreset(presetId)}
                    className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      isActive
                        ? "bg-stone-900 text-white"
                        : "text-stone-700 hover:bg-stone-200/80"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            {/* Touch-friendly Zoom & Reset */}
            <div className="flex shrink-0 items-center gap-1 rounded-xl bg-white/90 p-1.5 shadow-md backdrop-blur-sm">
              <button
                type="button"
                onClick={() => onZoomStep(-1.8)}
                aria-label="Zoom in 3D view"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold text-stone-800 hover:bg-stone-200 cursor-pointer"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => onZoomStep(1.8)}
                aria-label="Zoom out 3D view"
                className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold text-stone-800 hover:bg-stone-200 cursor-pointer"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectHotspot(null);
                  onSelectPreset("dollhouse");
                }}
                aria-label="Reset 3D camera view"
                className="rounded-lg px-2 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-200 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Quick Hotspot Directory Pills below Viewport (great for mobile & accessibility) */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Jump to Hotspot:
          </span>
          {unit.hotspots.map((hs) => {
            const active = selectedHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => onSelectHotspot(hs)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  active
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-300 bg-stone-50 text-stone-700 hover:bg-stone-100"
                }`}
              >
                {hs.badgeText}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
