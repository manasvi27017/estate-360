"use client";

import React from "react";
import { PROJECT_OVERVIEW, PROPERTY_UNITS } from "@/data/propertyData";
import type { UnitId, UnitSpec } from "@/types/property";

interface HeroSectionProps {
  activeUnit: UnitSpec;
  onSelectUnit: (unitId: UnitId) => void;
  onStartWalkthrough: () => void;
  onViewFloorPlan: () => void;
  onEnquire: () => void;
}

export function HeroSection({
  activeUnit,
  onSelectUnit,
  onStartWalkthrough,
  onViewFloorPlan,
  onEnquire,
}: HeroSectionProps) {
  return (
    <section id="top" className="bg-[#F7F5F0] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Editorial Intro */}
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-1 text-xs font-medium text-stone-700 shadow-xs">
              <span className="font-semibold text-amber-800">
                {PROJECT_OVERVIEW.projectNumber}
              </span>
              <span className="text-stone-300">•</span>
              <span>{PROJECT_OVERVIEW.locationLabel}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-5xl sm:leading-[1.08]">
              {PROJECT_OVERVIEW.propertyName}:{" "}
              <span className="text-amber-800">{PROJECT_OVERVIEW.tagline}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">
              {PROJECT_OVERVIEW.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartWalkthrough}
                className="rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-stone-800 cursor-pointer"
              >
                Launch 3D Walkthrough ↓
              </button>
              <button
                type="button"
                onClick={onViewFloorPlan}
                className="rounded-xl border border-stone-300 bg-white px-5 py-3.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100 cursor-pointer"
              >
                Inspect Floor Plan
              </button>
              <button
                type="button"
                onClick={onEnquire}
                className="rounded-xl border border-amber-700/40 bg-amber-50 px-5 py-3.5 text-sm font-semibold text-amber-950 transition hover:bg-amber-100 cursor-pointer"
              >
                Arrange Site Visit
              </button>
            </div>

            <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-stone-600">
              <span className="h-2 w-2 rounded-full bg-amber-600" />
              <span>{PROJECT_OVERVIEW.disclaimer}</span>
            </p>
          </div>

          {/* Right Panel: Quick Unit Selector Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                    Sample Residences
                  </p>
                  <p className="text-base font-semibold text-stone-900">
                    Choose a Unit to Explore
                  </p>
                </div>
                <span className="rounded-md bg-stone-100 px-2.5 py-1 font-mono text-xs font-semibold text-stone-700">
                  3 Variants
                </span>
              </div>

              <div className="mt-4 space-y-2.5">
                {PROPERTY_UNITS.map((unit) => {
                  const isActive = unit.id === activeUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => onSelectUnit(unit.id)}
                      className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                        isActive
                          ? "border-stone-900 bg-stone-900 text-white shadow-sm"
                          : "border-stone-200 bg-stone-50/70 text-stone-900 hover:border-stone-300 hover:bg-stone-100"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">
                          {unit.name}
                        </span>
                        <span
                          className={`font-mono text-sm font-bold ${
                            isActive ? "text-amber-300" : "text-amber-800"
                          }`}
                        >
                          {unit.priceDisplay}
                        </span>
                      </div>
                      <div
                        className={`mt-1 flex flex-wrap items-center gap-x-2 text-xs ${
                          isActive ? "text-stone-300" : "text-stone-500"
                        }`}
                      >
                        <span>{unit.configuration}</span>
                        <span>•</span>
                        <span>{unit.carpetAreaSqFt.toLocaleString()} sq.ft. carpet</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-xl bg-stone-50 p-3.5 text-xs text-stone-700 ring-1 ring-stone-200/80">
                <p className="font-semibold text-stone-900">
                  Currently Loaded: {activeUnit.shortName}
                </p>
                <p className="mt-1 leading-relaxed text-stone-600">
                  {activeUnit.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
