"use client";

import React, { useState } from "react";
import { PROJECT_OVERVIEW, PROPERTY_UNITS } from "@/data/propertyData";
import type { RoomRect, UnitId, UnitSpec } from "@/types/property";

interface FloorPlanSectionProps {
  unit: UnitSpec;
  onSelectUnit: (unitId: UnitId) => void;
  onFocusRoomIn3D: (roomId: string) => void;
  onScrollToEnquiry: () => void;
}

export function FloorPlanSection({
  unit,
  onSelectUnit,
  onFocusRoomIn3D,
  onScrollToEnquiry,
}: FloorPlanSectionProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    unit.rooms[1]?.id ?? unit.rooms[0]?.id ?? "living"
  );

  const activeRoom: RoomRect =
    unit.rooms.find((r) => r.id === selectedRoomId) ?? unit.rooms[0];

  const handleUnitChange = (nextId: UnitId) => {
    onSelectUnit(nextId);
    setSelectedRoomId("living");
  };

  return (
    <section
      id="floor-plan"
      aria-labelledby="floorplan-heading"
      className="scroll-mt-20 bg-[#F7F5F0] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-emerald-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-900">
                Architectural Floor Plan
              </span>
              <span className="text-xs font-medium text-stone-500">
                {PROJECT_OVERVIEW.disclaimer}
              </span>
            </div>
            <h2
              id="floorplan-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Spatial Layout & Room Dimensions
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              Select any room on the schematic blueprint to inspect carpet
              dimensions, finishes, and room adjacency — synchronized directly
              with the 3D walkthrough.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROPERTY_UNITS.map((item) => {
              const active = item.id === unit.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleUnitChange(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    active
                      ? "bg-stone-900 text-white shadow-sm"
                      : "border border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Layout: SVG Schematic + Room Details Panel */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Architectural SVG Sheet */}
          <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div>
                <p className="text-sm font-semibold text-stone-900">
                  {unit.name}
                </p>
                <p className="text-xs text-stone-500">
                  Carpet: {unit.carpetAreaSqFt.toLocaleString()} sq.ft. • Super
                  Built-Up: {unit.superBuiltUpAreaSqFt.toLocaleString()} sq.ft.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                <span>🧭</span>
                <span>{unit.facing}</span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-stone-200 bg-[#FAF8F4] p-2 sm:p-4">
              <svg
                viewBox="0 0 100 70"
                className="h-auto w-full select-none"
                role="img"
                aria-label={`Interactive architectural floor plan for ${unit.name}`}
              >
                <defs>
                  <pattern
                    id="archGrid"
                    width="5"
                    height="5"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 5 0 L 0 0 0 5"
                      fill="none"
                      stroke="#E9E4D8"
                      strokeWidth="0.2"
                    />
                  </pattern>
                </defs>

                {/* Blueprint drafting grid */}
                <rect width="100" height="70" fill="url(#archGrid)" />

                {/* Clickable Rooms */}
                {unit.rooms.map((room) => {
                  const { x, y, w, h, fill } = room.planRect;
                  const isSelected = activeRoom.id === room.id;
                  const cx = x + w / 2;
                  const cy = y + h / 2;

                  return (
                    <g
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${room.label}, ${room.dimensions}, ${room.areaSqFt} square feet`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedRoomId(room.id);
                        }
                      }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width={w}
                        height={h}
                        fill={isSelected ? "#FDF3DF" : fill}
                        stroke={isSelected ? "#B58246" : "#2D333B"}
                        strokeWidth={isSelected ? 0.9 : 0.55}
                        className="transition-colors duration-150"
                      />

                      {/* Subtle Balcony Deck Hatching */}
                      {room.category === "balcony" && (
                        <>
                          <line
                            x1={x + 2}
                            y1={y + 3}
                            x2={x + w - 2}
                            y2={y + 3}
                            stroke="#8AA69B"
                            strokeWidth="0.25"
                            strokeDasharray="1 1"
                          />
                          <line
                            x1={x + 2}
                            y1={y + h - 3}
                            x2={x + w - 2}
                            y2={y + h - 3}
                            stroke="#8AA69B"
                            strokeWidth="0.25"
                            strokeDasharray="1 1"
                          />
                        </>
                      )}

                      {/* Minimal Architectural Furniture Cue */}
                      {room.category === "bedroom" && (
                        <rect
                          x={cx - Math.min(w * 0.25, 4.5)}
                          y={cy - Math.min(h * 0.28, 4.5)}
                          width={Math.min(w * 0.5, 9)}
                          height={Math.min(h * 0.42, 7)}
                          rx="0.6"
                          fill="none"
                          stroke="#9E978B"
                          strokeWidth="0.28"
                        />
                      )}

                      {/* Room Label */}
                      <text
                        x={cx}
                        y={cy - 1.2}
                        textAnchor="middle"
                        fontSize="2.35"
                        fontWeight="700"
                        fill="#1A1F24"
                      >
                        {room.shortLabel}
                      </text>
                      <text
                        x={cx}
                        y={cy + 2.0}
                        textAnchor="middle"
                        fontSize="1.85"
                        fontWeight="500"
                        fill="#57606A"
                      >
                        {room.dimensions}
                      </text>
                      <text
                        x={cx}
                        y={cy + 4.7}
                        textAnchor="middle"
                        fontSize="1.8"
                        fontWeight="600"
                        fill={isSelected ? "#9A6B34" : "#1E4D45"}
                      >
                        {room.areaSqFt} sq.ft.
                      </text>
                    </g>
                  );
                })}

                {/* Main Entry Indicator on North/Living side */}
                <g transform="translate(52, 6)">
                  <text
                    x="0"
                    y="-1.2"
                    textAnchor="middle"
                    fontSize="1.9"
                    fontWeight="700"
                    fill="#1E4D45"
                  >
                    ENTRY FOYER ↓
                  </text>
                </g>

                {/* North / Orientation Marker */}
                <g transform="translate(93, 62)">
                  <circle
                    cx="0"
                    cy="0"
                    r="4.2"
                    fill="#FFFFFF"
                    stroke="#2D333B"
                    strokeWidth="0.35"
                  />
                  <polygon points="0,-3.1 -1.1,1.2 1.1,1.2" fill="#1E4D45" />
                  <text
                    x="0"
                    y="3.3"
                    textAnchor="middle"
                    fontSize="1.9"
                    fontWeight="700"
                    fill="#1E4D45"
                  >
                    N
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
              <span>Click or tap any room block above to inspect details.</span>
              <span className="font-mono">Scale: Illustrative Schematic</span>
            </div>
          </div>

          {/* Room Specification & Spatial Breakdown Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-900 ring-1 ring-amber-200">
                  Selected Space
                </span>
                <span className="font-mono text-xs font-semibold text-stone-500">
                  {unit.shortName}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold text-stone-900">
                {activeRoom.label}
              </h3>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-stone-50 p-3 ring-1 ring-stone-200/80">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500">
                    Dimensions
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-stone-900">
                    {activeRoom.dimensions}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-50/70 p-3 ring-1 ring-emerald-200/80">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-emerald-800">
                    Zone Area
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-950">
                    {activeRoom.areaSqFt} sq.ft.
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Architectural Finish
                </p>
                <p className="mt-1 text-sm font-medium text-stone-800">
                  {activeRoom.finish}
                </p>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-stone-600">
                {activeRoom.description}
              </p>

              {/* Quick Room Directory */}
              <div className="mt-5 border-t border-stone-100 pt-4">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                  All Rooms in {unit.shortName}
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {unit.rooms.map((room) => {
                    const isCurrent = room.id === activeRoom.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition cursor-pointer ${
                          isCurrent
                            ? "bg-stone-900 font-semibold text-white"
                            : "bg-stone-50 text-stone-700 hover:bg-stone-100"
                        }`}
                      >
                        <span className="truncate">{room.shortLabel}</span>
                        <span
                          className={`ml-2 shrink-0 font-mono text-[11px] ${
                            isCurrent ? "text-amber-300" : "text-stone-500"
                          }`}
                        >
                          {room.areaSqFt} sf
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-stone-100 pt-4">
              <button
                type="button"
                onClick={() => onFocusRoomIn3D(activeRoom.id)}
                className="flex-1 rounded-xl bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-stone-800 cursor-pointer sm:text-sm"
              >
                Inspect Room in 3D ↑
              </button>
              <button
                type="button"
                onClick={onScrollToEnquiry}
                className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-100 cursor-pointer sm:text-sm"
              >
                Enquire
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
