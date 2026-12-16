"use client";

import React, { Component, useRef, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ApartmentScene,
  type CameraGoal,
} from "@/components/three/ApartmentScene";
import type { HotspotSpec, UnitSpec } from "@/types/property";

interface WalkthroughCanvasProps {
  unit: UnitSpec;
  hotspots: HotspotSpec[];
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HotspotSpec) => void;
  cameraGoal: CameraGoal;
  zoomStepRequest: { delta: number; nonce: number } | null;
  isNightMode: boolean;
  onSwitchToFloorPlan?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onFallback?: () => void },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-stone-100 p-6 text-center text-stone-700">
          <p className="text-base font-semibold text-stone-900">
            Interactive 3D view could not initialize on this device.
          </p>
          <p className="max-w-md text-sm text-stone-600">
            WebGL rendering may be disabled in your browser. You can still
            inspect every room dimension on the interactive floor plan below.
          </p>
          {this.props.onFallback && (
            <button
              type="button"
              onClick={this.props.onFallback}
              className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800"
            >
              View Interactive Floor Plan
            </button>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default function WalkthroughCanvas({
  unit,
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  cameraGoal,
  zoomStepRequest,
  isNightMode,
  onSwitchToFloorPlan,
}: WalkthroughCanvasProps) {
  const hotspotPortalRef = useRef<HTMLDivElement>(null);

  return (
    <CanvasErrorBoundary onFallback={onSwitchToFloorPlan}>
      <div className="relative h-full w-full">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{
            position: [
              unit.cameraPresets.dollhouse.position.x,
              unit.cameraPresets.dollhouse.position.y,
              unit.cameraPresets.dollhouse.position.z,
            ],
            fov: 45,
            near: 0.1,
            far: 100,
          }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          className="h-full w-full touch-none"
        >
          <ApartmentScene
            unit={unit}
            hotspots={hotspots}
            selectedHotspotId={selectedHotspotId}
            onSelectHotspot={onSelectHotspot}
            cameraGoal={cameraGoal}
            zoomStepRequest={zoomStepRequest}
            isNightMode={isNightMode}
            hotspotPortalRef={hotspotPortalRef}
          />
        </Canvas>
        {/* Stable DOM portal target for Drei <Html> hotspots so target identity never churns */}
        <div
          ref={hotspotPortalRef}
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
        />
      </div>
    </CanvasErrorBoundary>
  );
}
