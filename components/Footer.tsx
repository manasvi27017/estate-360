import React from "react";
import { PROJECT_OVERVIEW } from "@/data/propertyData";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 py-10 text-stone-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-sm font-semibold text-white">
            {PROJECT_OVERVIEW.platformName} — {PROJECT_OVERVIEW.propertyName}
          </p>
          <p className="mt-1 text-xs text-stone-400">
            {PROJECT_OVERVIEW.projectNumber} • {PROJECT_OVERVIEW.disclaimer}
          </p>
          <p className="mt-1 text-xs text-stone-500">
            Built with Next.js, React Three Fiber, Three.js, Drei, and Supabase
            PostgreSQL.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-xs font-medium text-stone-400">
          <a href="#walkthrough" className="hover:text-white">
            3D Walkthrough
          </a>
          <a href="#floor-plan" className="hover:text-white">
            Floor Plan
          </a>
          <a href="#compare" className="hover:text-white">
            Compare Units
          </a>
          <a href="#enquiry" className="hover:text-white">
            Enquire
          </a>
        </div>
      </div>
    </footer>
  );
}
