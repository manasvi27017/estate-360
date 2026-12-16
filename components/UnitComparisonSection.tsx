"use client";

import React from "react";
import { PROJECT_OVERVIEW, PROPERTY_UNITS } from "@/data/propertyData";
import type { UnitId } from "@/types/property";

interface UnitComparisonSectionProps {
  selectedUnitId: UnitId;
  onExploreUnitIn3D: (unitId: UnitId) => void;
  onViewUnitFloorPlan: (unitId: UnitId) => void;
  onEnquireUnit: (unitId: UnitId) => void;
}

export function UnitComparisonSection({
  selectedUnitId,
  onExploreUnitIn3D,
  onViewUnitFloorPlan,
  onEnquireUnit,
}: UnitComparisonSectionProps) {
  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="scroll-mt-20 border-t border-stone-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-800">
                Residence Comparison
              </span>
              <span className="text-xs font-medium text-stone-500">
                {PROJECT_OVERVIEW.disclaimer}
              </span>
            </div>
            <h2
              id="compare-heading"
              className="text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl"
            >
              Compare All Three Sample Unit Types
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-stone-600">
              Evaluate carpet efficiency, room configurations, orientation,
              parking, and illustrative pricing side by side before scheduling
              a site visit.
            </p>
          </div>
        </div>

        {/* Desktop Comparison Matrix */}
        <div className="hidden overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm md:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50">
                <th className="w-52 p-5 text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Specification
                </th>
                {PROPERTY_UNITS.map((unit) => {
                  const isActive = unit.id === selectedUnitId;
                  return (
                    <th
                      key={unit.id}
                      className={`p-5 align-top ${
                        isActive ? "bg-amber-50/70" : ""
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-semibold text-stone-900">
                          {unit.shortName}
                        </span>
                        {isActive && (
                          <span className="rounded-full bg-amber-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs font-normal text-stone-500">
                        {unit.tagline}
                      </p>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  Illustrative Price
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    <span className="text-lg font-bold text-stone-900">
                      {unit.priceDisplay}
                    </span>
                    <span className="ml-2 font-mono text-xs text-stone-500">
                      ({unit.pricePerSqFt})
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  Configuration
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 font-medium text-stone-800 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    {unit.configuration}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">Carpet Area</td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 font-mono text-stone-800 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    {unit.carpetAreaSqFt.toLocaleString()} sq.ft.
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  Super Built-Up Area
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 font-mono text-stone-800 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    {unit.superBuiltUpAreaSqFt.toLocaleString()} sq.ft.
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  Facing & Wing
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 text-stone-700 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    <div className="font-medium text-stone-900">
                      {unit.facing}
                    </div>
                    <div className="text-xs text-stone-500">
                      {unit.wingLevel}
                    </div>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  EV Parking Bays
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 text-stone-800 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    {unit.parking}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600 align-top">
                  Standout Features
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 align-top ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    <ul className="space-y-1.5 text-xs text-stone-700">
                      {unit.keyHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-stone-600">
                  Interactive Actions
                </td>
                {PROPERTY_UNITS.map((unit) => (
                  <td
                    key={unit.id}
                    className={`p-4 ${
                      unit.id === selectedUnitId ? "bg-amber-50/40" : ""
                    }`}
                  >
                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onExploreUnitIn3D(unit.id)}
                        className="rounded-lg bg-stone-900 px-3 py-2 text-xs font-semibold text-white transition hover:bg-stone-800 cursor-pointer"
                      >
                        Explore in 3D
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => onViewUnitFloorPlan(unit.id)}
                          className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
                        >
                          Floor Plan
                        </button>
                        <button
                          type="button"
                          onClick={() => onEnquireUnit(unit.id)}
                          className="rounded-lg border border-amber-700 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100 cursor-pointer"
                        >
                          Enquire
                        </button>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Responsive Comparison Cards */}
        <div className="grid gap-5 md:hidden">
          {PROPERTY_UNITS.map((unit) => {
            const isActive = unit.id === selectedUnitId;
            return (
              <article
                key={unit.id}
                className={`rounded-2xl border p-5 shadow-sm ${
                  isActive
                    ? "border-amber-600 bg-amber-50/40"
                    : "border-stone-200 bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">
                      {unit.name}
                    </h3>
                    <p className="text-xs text-stone-500">{unit.tagline}</p>
                  </div>
                  {isActive && (
                    <span className="shrink-0 rounded-full bg-amber-700 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Active
                    </span>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-lg bg-white p-2.5 ring-1 ring-stone-200">
                    <span className="text-stone-500">Illustrative Price</span>
                    <p className="mt-0.5 text-base font-bold text-stone-900">
                      {unit.priceDisplay}
                    </p>
                  </div>
                  <div className="rounded-lg bg-white p-2.5 ring-1 ring-stone-200">
                    <span className="text-stone-500">Carpet / SBA</span>
                    <p className="mt-0.5 font-mono font-semibold text-stone-900">
                      {unit.carpetAreaSqFt} / {unit.superBuiltUpAreaSqFt} sf
                    </p>
                  </div>
                </div>

                <dl className="mt-4 space-y-2 border-t border-stone-200 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">Configuration</dt>
                    <dd className="font-medium text-stone-900 text-right">
                      {unit.configuration}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">Orientation</dt>
                    <dd className="font-medium text-stone-900 text-right">
                      {unit.facing}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-stone-500">Parking</dt>
                    <dd className="font-medium text-stone-900 text-right">
                      {unit.parking}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-3 space-y-1 border-t border-stone-200 pt-3 text-xs text-stone-700">
                  {unit.keyHighlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => onExploreUnitIn3D(unit.id)}
                    className="rounded-lg bg-stone-900 px-2.5 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    3D Tour
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewUnitFloorPlan(unit.id)}
                    className="rounded-lg border border-stone-300 bg-white px-2.5 py-2 text-xs font-medium text-stone-800 cursor-pointer"
                  >
                    Floor Plan
                  </button>
                  <button
                    type="button"
                    onClick={() => onEnquireUnit(unit.id)}
                    className="rounded-lg border border-amber-700 bg-amber-50 px-2.5 py-2 text-xs font-semibold text-amber-900 cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
