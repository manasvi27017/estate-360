"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import {
  DEFAULT_UNIT_ID,
  getUnitById,
  PROPERTY_UNITS,
} from "@/data/propertyData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WalkthroughSection } from "@/components/WalkthroughSection";
import { FloorPlanSection } from "@/components/FloorPlanSection";
import { UnitComparisonSection } from "@/components/UnitComparisonSection";
import { EnquirySection } from "@/components/EnquirySection";
import { Footer } from "@/components/Footer";
import type { CameraGoal } from "@/components/three/ApartmentScene";
import type {
  CameraPresetId,
  HotspotSpec,
  UnitId,
} from "@/types/property";

function subscribeToUrlChange(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function getUnitIdFromUrl(): UnitId | null {
  if (typeof window === "undefined") return null;
  const param = new URLSearchParams(window.location.search).get("unit");
  const matched = PROPERTY_UNITS.find((u) => u.id === param);
  return matched ? matched.id : null;
}

function getServerUnitId(): UnitId | null {
  return null;
}

export function EstatePlatform() {
  const urlUnitId = useSyncExternalStore(
    subscribeToUrlChange,
    getUnitIdFromUrl,
    getServerUnitId
  );

  const [manualUnitId, setManualUnitId] = useState<UnitId | null>(null);
  const selectedUnitId = manualUnitId ?? urlUnitId ?? DEFAULT_UNIT_ID;
  const activeUnit = getUnitById(selectedUnitId);

  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(
    null
  );
  const [activePreset, setActivePreset] = useState<CameraPresetId>("dollhouse");
  const [customCameraGoal, setCustomCameraGoal] = useState<{
    unitId: UnitId;
    goal: CameraGoal;
  } | null>(null);

  const cameraGoal: CameraGoal = useMemo(() => {
    if (customCameraGoal && customCameraGoal.unitId === activeUnit.id) {
      return customCameraGoal.goal;
    }
    return {
      position: activeUnit.cameraPresets.dollhouse.position,
      target: activeUnit.cameraPresets.dollhouse.target,
      nonce: 0,
    };
  }, [customCameraGoal, activeUnit]);

  const [zoomStepRequest, setZoomStepRequest] = useState<{
    delta: number;
    nonce: number;
  } | null>(null);

  const selectedHotspot =
    activeUnit.hotspots.find((h) => h.id === selectedHotspotId) ?? null;

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectUnit = (unitId: UnitId) => {
    const nextUnit = getUnitById(unitId);
    setManualUnitId(nextUnit.id);
    setSelectedHotspotId(null);
    setActivePreset("dollhouse");
    setCustomCameraGoal({
      unitId: nextUnit.id,
      goal: {
        position: nextUnit.cameraPresets.dollhouse.position,
        target: nextUnit.cameraPresets.dollhouse.target,
        nonce: Date.now(),
      },
    });
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("unit", nextUnit.id);
      window.history.replaceState(null, "", url.toString());
    }
  };

  const handleSelectPreset = (presetId: CameraPresetId) => {
    const preset = activeUnit.cameraPresets[presetId];
    setActivePreset(presetId);
    setSelectedHotspotId(null);
    setCustomCameraGoal({
      unitId: activeUnit.id,
      goal: {
        position: preset.position,
        target: preset.target,
        nonce: Date.now(),
      },
    });
  };

  const handleSelectHotspot = (hotspot: HotspotSpec | null) => {
    if (!hotspot) {
      setSelectedHotspotId(null);
      return;
    }
    setSelectedHotspotId(hotspot.id);
    setCustomCameraGoal({
      unitId: activeUnit.id,
      goal: {
        position: hotspot.cameraPosition,
        target: hotspot.cameraTarget,
        nonce: Date.now(),
      },
    });
  };

  const handleZoomStep = (delta: number) => {
    setZoomStepRequest({ delta, nonce: Date.now() });
  };

  const handleFocusRoomIn3D = (roomId: string) => {
    const matchedHotspot =
      activeUnit.hotspots.find((h) => h.roomId === roomId) ??
      activeUnit.hotspots.find((h) =>
        roomId.startsWith("bedroom") ? h.category === "bedroom" : false
      ) ??
      activeUnit.hotspots[0];

    if (matchedHotspot) {
      handleSelectHotspot(matchedHotspot);
    }
    scrollToSection("walkthrough");
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] text-stone-900">
      <Navbar activeUnit={activeUnit} onNavigate={scrollToSection} />

      <main className="flex-1">
        <HeroSection
          activeUnit={activeUnit}
          onSelectUnit={handleSelectUnit}
          onStartWalkthrough={() => scrollToSection("walkthrough")}
          onViewFloorPlan={() => scrollToSection("floor-plan")}
          onEnquire={() => scrollToSection("enquiry")}
        />

        <WalkthroughSection
          unit={activeUnit}
          onSelectUnit={handleSelectUnit}
          selectedHotspot={selectedHotspot}
          onSelectHotspot={handleSelectHotspot}
          activePreset={activePreset}
          onSelectPreset={handleSelectPreset}
          cameraGoal={cameraGoal}
          onZoomStep={handleZoomStep}
          zoomStepRequest={zoomStepRequest}
          onScrollToFloorPlan={() => scrollToSection("floor-plan")}
          onScrollToEnquiry={() => scrollToSection("enquiry")}
        />

        <FloorPlanSection
          unit={activeUnit}
          onSelectUnit={handleSelectUnit}
          onFocusRoomIn3D={handleFocusRoomIn3D}
          onScrollToEnquiry={() => scrollToSection("enquiry")}
        />

        <UnitComparisonSection
          selectedUnitId={selectedUnitId}
          onExploreUnitIn3D={(unitId) => {
            handleSelectUnit(unitId);
            scrollToSection("walkthrough");
          }}
          onViewUnitFloorPlan={(unitId) => {
            handleSelectUnit(unitId);
            scrollToSection("floor-plan");
          }}
          onEnquireUnit={(unitId) => {
            handleSelectUnit(unitId);
            scrollToSection("enquiry");
          }}
        />

        <EnquirySection selectedUnitId={selectedUnitId} />
      </main>

      <Footer />
    </div>
  );
}
