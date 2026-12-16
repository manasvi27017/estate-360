"use client";

import React, { useState } from "react";
import { PROJECT_OVERVIEW } from "@/data/propertyData";
import type { UnitSpec } from "@/types/property";

interface NavbarProps {
  activeUnit: UnitSpec;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: "walkthrough", label: "3D Walkthrough" },
  { id: "floor-plan", label: "Floor Plan" },
  { id: "compare", label: "Compare Units" },
  { id: "enquiry", label: "Enquire" },
];

export function Navbar({ activeUnit, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#F7F5F0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2.5 text-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-amber-300 shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M3 10.5L12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5z" />
              <path d="M9 21V13h6v8" />
            </svg>
          </span>
          <div>
            <span className="block text-sm font-bold tracking-tight text-stone-900 sm:text-base">
              {PROJECT_OVERVIEW.platformName}
            </span>
            <span className="block text-[11px] font-medium text-stone-500">
              {PROJECT_OVERVIEW.propertyName}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="text-sm font-medium text-stone-700 transition hover:text-stone-950 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700 lg:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-600" />
            <span className="font-semibold">{activeUnit.shortName}</span>
            <span className="text-stone-400">•</span>
            <span className="font-mono text-amber-800">
              {activeUnit.priceDisplay}
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick("enquiry")}
            className="rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-stone-800 cursor-pointer sm:px-4 sm:text-sm"
          >
            Book Site Visit
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-stone-300 bg-white text-stone-800 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-stone-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-stone-800 hover:bg-stone-100 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
