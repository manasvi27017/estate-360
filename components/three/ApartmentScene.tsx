"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { HotspotSpec, RoomRect, UnitSpec, Vec3 } from "@/types/property";

export interface CameraGoal {
  position: Vec3;
  target: Vec3;
  nonce: number;
}

interface ApartmentSceneProps {
  unit: UnitSpec;
  hotspots: HotspotSpec[];
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HotspotSpec) => void;
  cameraGoal: CameraGoal;
  zoomStepRequest: { delta: number; nonce: number } | null;
  isNightMode: boolean;
  hotspotPortalRef: React.RefObject<HTMLDivElement | null>;
}

const FLOOR_COLORS: Record<RoomRect["sceneBounds"]["floorType"], string> = {
  wood: "#C9A97E",
  tile: "#DFD8CA",
  stone: "#9BA69E",
  bath: "#CBD6DA",
};

const CATEGORY_COLORS: Record<HotspotSpec["category"], string> = {
  living: "bg-amber-600",
  bedroom: "bg-emerald-700",
  kitchen: "bg-stone-800",
  bathroom: "bg-sky-700",
  balcony: "bg-teal-700",
  amenities: "bg-indigo-700",
  pricing: "bg-amber-700",
};

function CameraRig({
  cameraGoal,
  zoomStepRequest,
  controlsRef,
}: {
  cameraGoal: CameraGoal;
  zoomStepRequest: { delta: number; nonce: number } | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}) {
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const targetPos = useRef(new THREE.Vector3(8, 8.4, 9.6));
  const targetLook = useRef(new THREE.Vector3(0, 0.4, 0));

  useEffect(() => {
    targetPos.current.set(
      cameraGoal.position.x,
      cameraGoal.position.y,
      cameraGoal.position.z
    );
    targetLook.current.set(
      cameraGoal.target.x,
      cameraGoal.target.y,
      cameraGoal.target.z
    );
    isTransitioning.current = true;
  }, [
    cameraGoal.nonce,
    cameraGoal.position.x,
    cameraGoal.position.y,
    cameraGoal.position.z,
    cameraGoal.target.x,
    cameraGoal.target.y,
    cameraGoal.target.z,
  ]);

  useEffect(() => {
    if (!zoomStepRequest || !controlsRef.current) return;
    const controls = controlsRef.current;
    const offset = camera.position.clone().sub(controls.target);
    const currentDist = offset.length();
    const nextDist = THREE.MathUtils.clamp(
      currentDist + zoomStepRequest.delta,
      3.0,
      19.0
    );
    offset.setLength(nextDist);
    targetPos.current.copy(controls.target).add(offset);
    targetLook.current.copy(controls.target);
    isTransitioning.current = true;
  }, [zoomStepRequest, camera, controlsRef]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || !controlsRef.current) return;

    const alpha = 1 - Math.exp(-5.5 * Math.min(delta, 0.05));
    camera.position.lerp(targetPos.current, alpha);
    controlsRef.current.target.lerp(targetLook.current, alpha);
    controlsRef.current.update();

    const posDist = camera.position.distanceTo(targetPos.current);
    const lookDist = controlsRef.current.target.distanceTo(targetLook.current);
    if (posDist < 0.04 && lookDist < 0.04) {
      isTransitioning.current = false;
    }
  });

  // Allow user drag/wheel to immediately cancel automated glide
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const stopGlide = () => {
      isTransitioning.current = false;
    };
    controls.addEventListener("start", stopGlide);
    return () => {
      controls.removeEventListener("start", stopGlide);
    };
  }, [controlsRef]);

  return null;
}

function RoomFurniture({
  room,
  isNightMode,
}: {
  room: RoomRect;
  isNightMode: boolean;
}) {
  const { x, z, w, d } = room.sceneBounds;
  const lampGlow = isNightMode ? "#FFD08A" : "#F5EFE4";
  const lampIntensity = isNightMode ? 1.4 : 0;

  if (room.id === "living") {
    const sofaWidth = Math.min(w * 0.45, 2.4);
    return (
      <group position={[x, 0, z]}>
        {/* Woven area rug */}
        <mesh position={[-w * 0.1, 0.03, d * 0.05]} receiveShadow>
          <boxGeometry args={[w * 0.46, 0.02, d * 0.46]} />
          <meshStandardMaterial color="#DFD8CB" roughness={0.95} />
        </mesh>
        {/* Main Sofa */}
        <group position={[-w * 0.14, 0, -d * 0.15]}>
          <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[sofaWidth, 0.34, 0.85]} />
            <meshStandardMaterial color="#6D7278" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.48, -0.32]} castShadow>
            <boxGeometry args={[sofaWidth, 0.35, 0.2]} />
            <meshStandardMaterial color="#5A5F65" roughness={0.85} />
          </mesh>
          {/* Chaise extension */}
          <mesh position={[-sofaWidth * 0.32, 0.2, 0.55]} castShadow receiveShadow>
            <boxGeometry args={[0.75, 0.34, 0.7]} />
            <meshStandardMaterial color="#6D7278" roughness={0.85} />
          </mesh>
        </group>
        {/* Coffee table */}
        <mesh position={[-w * 0.08, 0.22, d * 0.16]} castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.1, 0.6]} />
          <meshStandardMaterial color="#4A3828" roughness={0.5} />
        </mesh>
        {/* Media console + TV */}
        <group position={[w * 0.05, 0, d * 0.38]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.8, 0.36, 0.35]} />
            <meshStandardMaterial color="#3B3530" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.72, 0.05]} castShadow>
            <boxGeometry args={[1.35, 0.72, 0.05]} />
            <meshStandardMaterial color="#14181D" roughness={0.25} metalness={0.3} />
          </mesh>
        </group>
        {/* Dining table & 4 chairs */}
        <group position={[w * 0.26, 0, -d * 0.08]}>
          <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.15, 0.06, 1.55]} />
            <meshStandardMaterial color="#8A6340" roughness={0.55} />
          </mesh>
          {[
            [-0.65, -0.4],
            [-0.65, 0.4],
            [0.65, -0.4],
            [0.65, 0.4],
          ].map(([cx, cz], idx) => (
            <mesh key={idx} position={[cx, 0.25, cz]} castShadow>
              <boxGeometry args={[0.34, 0.45, 0.34]} />
              <meshStandardMaterial color="#C8B9A2" roughness={0.8} />
            </mesh>
          ))}
        </group>
        {/* Standing architectural floor lamp */}
        <group position={[-w * 0.38, 0, -d * 0.32]}>
          <mesh position={[0, 0.75, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.04, 1.5, 10]} />
            <meshStandardMaterial color="#2C2F33" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.52, 0]}>
            <cylinderGeometry args={[0.16, 0.22, 0.28, 14]} />
            <meshStandardMaterial
              color={lampGlow}
              emissive={isNightMode ? "#FFAE52" : "#000000"}
              emissiveIntensity={lampIntensity}
              roughness={0.7}
            />
          </mesh>
          {isNightMode && (
            <pointLight position={[0, 1.45, 0]} intensity={3.2} distance={6.5} color="#FFBE73" />
          )}
        </group>
      </group>
    );
  }

  if (room.id === "kitchen") {
    return (
      <group position={[x, 0, z]}>
        {/* Main back counter along North wall */}
        <mesh position={[0, 0.44, -d * 0.35]} castShadow receiveShadow>
          <boxGeometry args={[w * 0.86, 0.88, 0.65]} />
          <meshStandardMaterial color="#374046" roughness={0.65} />
        </mesh>
        {/* Quartz countertop */}
        <mesh position={[0, 0.9, -d * 0.35]} castShadow receiveShadow>
          <boxGeometry args={[w * 0.88, 0.06, 0.68]} />
          <meshStandardMaterial color="#F2EFE9" roughness={0.25} />
        </mesh>
        {/* Cooktop plate */}
        <mesh position={[w * 0.12, 0.94, -d * 0.35]}>
          <boxGeometry args={[0.7, 0.02, 0.46]} />
          <meshStandardMaterial color="#181C20" roughness={0.2} metalness={0.5} />
        </mesh>
        {/* Side L-counter */}
        <mesh position={[-w * 0.34, 0.44, d * 0.04]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.88, d * 0.56]} />
          <meshStandardMaterial color="#374046" roughness={0.65} />
        </mesh>
        <mesh position={[-w * 0.34, 0.9, d * 0.04]} castShadow>
          <boxGeometry args={[0.65, 0.06, d * 0.58]} />
          <meshStandardMaterial color="#F2EFE9" roughness={0.25} />
        </mesh>
        {/* Refrigerator */}
        <mesh position={[w * 0.33, 0.9, d * 0.2]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 1.78, 0.7]} />
          <meshStandardMaterial color="#8A9298" metalness={0.5} roughness={0.35} />
        </mesh>
        {/* Island / Breakfast counter for larger kitchens */}
        {w > 3.2 && (
          <group position={[w * 0.05, 0, d * 0.16]}>
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.35, 0.9, 0.68]} />
              <meshStandardMaterial color="#E6E1D6" roughness={0.45} />
            </mesh>
            <mesh position={[-0.35, 0.34, 0.52]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.65, 12]} />
              <meshStandardMaterial color="#8B6847" roughness={0.6} />
            </mesh>
            <mesh position={[0.35, 0.34, 0.52]} castShadow>
              <cylinderGeometry args={[0.16, 0.16, 0.65, 12]} />
              <meshStandardMaterial color="#8B6847" roughness={0.6} />
            </mesh>
          </group>
        )}
        {isNightMode && (
          <pointLight position={[0, 1.85, 0]} intensity={2.1} distance={4.5} color="#FFE0B2" />
        )}
      </group>
    );
  }

  if (room.category === "bedroom") {
    const isMaster = room.id === "bedroom";
    const bedW = isMaster ? 1.65 : 1.35;
    const bedD = 1.9;
    return (
      <group position={[x, 0, z]}>
        {/* Bed base */}
        <mesh position={[0, 0.18, -d * 0.1]} castShadow receiveShadow>
          <boxGeometry args={[bedW, 0.32, bedD]} />
          <meshStandardMaterial color="#5E4A3A" roughness={0.65} />
        </mesh>
        {/* Mattress */}
        <mesh position={[0, 0.38, -d * 0.08]} castShadow receiveShadow>
          <boxGeometry args={[bedW - 0.08, 0.2, bedD - 0.1]} />
          <meshStandardMaterial color="#F5F3EE" roughness={0.9} />
        </mesh>
        {/* Accent throw */}
        <mesh position={[0, 0.49, d * 0.14]}>
          <boxGeometry args={[bedW - 0.06, 0.04, 0.72]} />
          <meshStandardMaterial
            color={isMaster ? "#2D5A50" : "#B58246"}
            roughness={0.85}
          />
        </mesh>
        {/* Headboard */}
        <mesh position={[0, 0.55, -d * 0.1 - bedD / 2 + 0.08]} castShadow>
          <boxGeometry args={[bedW + 0.16, 0.85, 0.12]} />
          <meshStandardMaterial color="#3E3630" roughness={0.75} />
        </mesh>
        {/* Pillows */}
        <mesh position={[-bedW * 0.23, 0.53, -d * 0.1 - bedD * 0.32]} castShadow>
          <boxGeometry args={[0.48, 0.12, 0.34]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
        </mesh>
        <mesh position={[bedW * 0.23, 0.53, -d * 0.1 - bedD * 0.32]} castShadow>
          <boxGeometry args={[0.48, 0.12, 0.34]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
        </mesh>
        {/* Wardrobe */}
        <mesh position={[-w * 0.36, 0.92, d * 0.22]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 1.82, Math.min(d * 0.44, 1.65)]} />
          <meshStandardMaterial color="#D8D1C4" roughness={0.6} />
        </mesh>
        {/* Nightstand + Warm Bedside Lamp */}
        <mesh position={[bedW * 0.65, 0.24, -d * 0.22]} castShadow>
          <boxGeometry args={[0.42, 0.45, 0.42]} />
          <meshStandardMaterial color="#5E4A3A" roughness={0.6} />
        </mesh>
        <mesh position={[bedW * 0.65, 0.58, -d * 0.22]}>
          <cylinderGeometry args={[0.1, 0.14, 0.2, 12]} />
          <meshStandardMaterial
            color={lampGlow}
            emissive={isNightMode ? "#FFB866" : "#000000"}
            emissiveIntensity={lampIntensity}
          />
        </mesh>
        {isMaster && isNightMode && (
          <pointLight
            position={[bedW * 0.65, 0.9, -d * 0.22]}
            intensity={2.4}
            distance={5.0}
            color="#FFC278"
          />
        )}
      </group>
    );
  }

  if (room.category === "bathroom") {
    return (
      <group position={[x, 0, z]}>
        {/* Vanity Counter */}
        <mesh position={[-w * 0.2, 0.42, -d * 0.3]} castShadow receiveShadow>
          <boxGeometry args={[w * 0.46, 0.82, 0.52]} />
          <meshStandardMaterial color="#EDEAE2" roughness={0.4} />
        </mesh>
        {/* Shower glass enclosure */}
        <mesh position={[w * 0.2, 0.95, 0]}>
          <boxGeometry args={[0.04, 1.85, d * 0.68]} />
          <meshStandardMaterial
            color="#B8D8E0"
            transparent
            opacity={0.38}
            roughness={0.1}
          />
        </mesh>
        {/* Ceramic fixture */}
        <mesh position={[w * 0.22, 0.22, d * 0.3]} castShadow>
          <boxGeometry args={[0.42, 0.42, 0.55]} />
          <meshStandardMaterial color="#F9F9F9" roughness={0.2} />
        </mesh>
      </group>
    );
  }

  if (room.category === "balcony") {
    return (
      <group position={[x, 0, z]}>
        {/* Outdoor glass balustrade along East & North edges */}
        <mesh position={[w / 2 - 0.04, 0.55, 0]}>
          <boxGeometry args={[0.05, 1.05, d]} />
          <meshStandardMaterial
            color="#9EC9D1"
            transparent
            opacity={0.34}
            roughness={0.1}
          />
        </mesh>
        <mesh position={[0, 0.55, -d / 2 + 0.04]}>
          <boxGeometry args={[w, 1.05, 0.05]} />
          <meshStandardMaterial
            color="#9EC9D1"
            transparent
            opacity={0.34}
            roughness={0.1}
          />
        </mesh>
        {/* Top handrail */}
        <mesh position={[w / 2 - 0.04, 1.08, 0]}>
          <boxGeometry args={[0.08, 0.05, d]} />
          <meshStandardMaterial color="#272D33" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* Outdoor Lounge Chairs */}
        <mesh position={[-0.1, 0.25, -d * 0.22]} castShadow>
          <boxGeometry args={[0.68, 0.45, 0.68]} />
          <meshStandardMaterial color="#475953" roughness={0.8} />
        </mesh>
        <mesh position={[-0.1, 0.25, d * 0.22]} castShadow>
          <boxGeometry args={[0.68, 0.45, 0.68]} />
          <meshStandardMaterial color="#475953" roughness={0.8} />
        </mesh>
        {/* Side coffee table */}
        <mesh position={[0.15, 0.24, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.42, 14]} />
          <meshStandardMaterial color="#6D533C" roughness={0.6} />
        </mesh>
        {/* Biophilic planter boxes */}
        <group position={[w * 0.28, 0, -d * 0.32]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[0.45, 0.4, 0.55]} />
            <meshStandardMaterial color="#595753" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#3B6E4C" roughness={0.85} />
          </mesh>
        </group>
        <group position={[w * 0.28, 0, d * 0.32]}>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[0.45, 0.4, 0.55]} />
            <meshStandardMaterial color="#595753" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial color="#467A56" roughness={0.85} />
          </mesh>
        </group>
      </group>
    );
  }

  return null;
}

function ArchitecturalWalls({ unit }: { unit: UnitSpec }) {
  const wallHeight = 1.95;
  const wallColor = "#F4F0E8";
  const trimColor = "#2B3138";

  // Build crisp cutaway perimeter & interior room partition walls from unit.rooms
  const wallSegments = useMemo(() => {
    const segments: {
      key: string;
      pos: [number, number, number];
      size: [number, number, number];
      isGlass?: boolean;
    }[] = [];

    const nonBalconyRooms = unit.rooms.filter((r) => r.category !== "balcony");
    const minX = Math.min(...nonBalconyRooms.map((r) => r.sceneBounds.x - r.sceneBounds.w / 2));
    const maxX = Math.max(...nonBalconyRooms.map((r) => r.sceneBounds.x + r.sceneBounds.w / 2));
    const minZ = Math.min(...unit.rooms.map((r) => r.sceneBounds.z - r.sceneBounds.d / 2));
    const maxZ = Math.max(...unit.rooms.map((r) => r.sceneBounds.z + r.sceneBounds.d / 2));

    const indoorW = maxX - minX;
    const totalD = maxZ - minZ;

    // West exterior solid wall (with window opening accent)
    segments.push({
      key: "ext-west",
      pos: [minX, wallHeight / 2, (minZ + maxZ) / 2],
      size: [0.12, wallHeight, totalD],
    });

    // North exterior wall (kitchen + living glazing strip)
    segments.push({
      key: "ext-north-solid",
      pos: [minX + indoorW * 0.2, wallHeight / 2, minZ],
      size: [indoorW * 0.4, wallHeight, 0.12],
    });
    segments.push({
      key: "ext-north-glass",
      pos: [minX + indoorW * 0.7, wallHeight / 2, minZ],
      size: [indoorW * 0.6, wallHeight, 0.06],
      isGlass: true,
    });

    // South exterior wall
    segments.push({
      key: "ext-south",
      pos: [(minX + maxX) / 2, wallHeight / 2, maxZ],
      size: [indoorW, wallHeight, 0.12],
    });

    // East glass partition between living room & balcony + East master wall
    const balcony = unit.rooms.find((r) => r.category === "balcony");
    if (balcony) {
      segments.push({
        key: "balcony-slider",
        pos: [
          balcony.sceneBounds.x - balcony.sceneBounds.w / 2,
          wallHeight / 2,
          balcony.sceneBounds.z,
        ],
        size: [0.07, wallHeight, balcony.sceneBounds.d],
        isGlass: true,
      });
    }

    // Internal dividers between rooms (low-cutaway architectural partitions with doorway gaps)
    for (const room of nonBalconyRooms) {
      const { x, z, w, d } = room.sceneBounds;
      if (room.id === "kitchen") {
        // Partition between kitchen & bedroom 2 (South edge of kitchen, with doorway gap)
        segments.push({
          key: "div-kitchen-south",
          pos: [x - w * 0.15, wallHeight / 2, z + d / 2],
          size: [w * 0.7, wallHeight, 0.1],
        });
        // Half-height peninsula divider between kitchen & living
        segments.push({
          key: "div-kitchen-east",
          pos: [x + w / 2, 0.58, z],
          size: [0.1, 1.15, d * 0.62],
        });
      }
      if (room.id === "living") {
        // South partition separating living from bathroom/master wing (leave doorway gaps)
        segments.push({
          key: "div-living-south",
          pos: [x, wallHeight / 2, z + d / 2],
          size: [w * 0.62, wallHeight, 0.1],
        });
      }
      if (room.id === "bathroom") {
        // Bathroom enclosure walls
        segments.push({
          key: "div-bath-west",
          pos: [x - w / 2, wallHeight / 2, z + d * 0.12],
          size: [0.1, wallHeight, d * 0.72],
        });
        segments.push({
          key: "div-bath-east",
          pos: [x + w / 2, wallHeight / 2, z + d * 0.12],
          size: [0.1, wallHeight, d * 0.72],
        });
      }
    }

    // East wall of master bedroom
    const master = unit.rooms.find((r) => r.id === "bedroom");
    if (master) {
      segments.push({
        key: "ext-east-master",
        pos: [
          master.sceneBounds.x + master.sceneBounds.w / 2,
          wallHeight / 2,
          master.sceneBounds.z,
        ],
        size: [0.12, wallHeight, master.sceneBounds.d],
      });
    }

    return segments;
  }, [unit]);

  return (
    <group>
      {wallSegments.map((seg) => (
        <mesh key={seg.key} position={seg.pos} castShadow={!seg.isGlass} receiveShadow>
          <boxGeometry args={seg.size} />
          {seg.isGlass ? (
            <meshStandardMaterial
              color="#A5CED8"
              transparent
              opacity={0.32}
              roughness={0.08}
              metalness={0.15}
            />
          ) : (
            <meshStandardMaterial color={wallColor} roughness={0.82} />
          )}
        </mesh>
      ))}
      {/* Subtle architectural dark cap trim on main slab */}
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <boxGeometry
          args={[unit.footprint.width + 0.5, 0.24, unit.footprint.depth + 0.5]}
        />
        <meshStandardMaterial color={trimColor} roughness={0.85} />
      </mesh>
    </group>
  );
}

function HotspotLayer({
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  portalRef,
}: {
  hotspots: HotspotSpec[];
  selectedHotspotId: string | null;
  onSelectHotspot: (hotspot: HotspotSpec) => void;
  portalRef: React.RefObject<HTMLDivElement | null>;
}) {
  const [mounted, setMounted] = useState(false);

  // Defer mounting Drei <Html> roots outside Canvas's synchronous initial CommitContext
  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      if (portalRef.current) {
        setMounted(true);
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [portalRef]);

  if (!mounted) return null;

  return (
    <>
      {hotspots.map((hotspot) => {
        const isSelected = selectedHotspotId === hotspot.id;
        const badgeColor = CATEGORY_COLORS[hotspot.category];

        return (
          <Html
            key={hotspot.id}
            portal={portalRef as React.RefObject<HTMLElement>}
            position={[
              hotspot.position.x,
              hotspot.position.y,
              hotspot.position.z,
            ]}
            center
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(hotspot);
              }}
              aria-pressed={isSelected}
              aria-label={`Inspect ${hotspot.title}`}
              className={`pointer-events-auto group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-lg transition-all duration-200 cursor-pointer whitespace-nowrap select-none ${
                isSelected
                  ? "scale-110 border-white bg-slate-900 text-white ring-4 ring-amber-400/50"
                  : "border-white/80 bg-white/95 text-slate-900 hover:scale-105 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <span
                className={`inline-block h-2.5 w-2.5 rounded-full ${badgeColor} ${
                  isSelected ? "animate-pulse ring-2 ring-white" : ""
                }`}
              />
              <span>{hotspot.badgeText}</span>
            </button>
          </Html>
        );
      })}
    </>
  );
}

export function ApartmentScene({
  unit,
  hotspots,
  selectedHotspotId,
  onSelectHotspot,
  cameraGoal,
  zoomStepRequest,
  isNightMode,
  hotspotPortalRef,
}: ApartmentSceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  return (
    <>
      <color attach="background" args={[isNightMode ? "#101722" : "#EAE6DC"]} />
      <fog
        attach="fog"
        args={[isNightMode ? "#101722" : "#EAE6DC", 20, 42]}
      />

      {/* Ambient & Sky/Sun lighting */}
      <hemisphereLight
        args={[
          isNightMode ? "#4F6A8F" : "#FFFBF2",
          isNightMode ? "#1B212A" : "#B5AEA0",
          isNightMode ? 0.55 : 0.85,
        ]}
      />
      <directionalLight
        position={[9, 13, 8]}
        intensity={isNightMode ? 0.45 : 1.55}
        color={isNightMode ? "#9AC0FF" : "#FFF6E5"}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={35}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      <directionalLight
        position={[-8, 6, -7]}
        intensity={isNightMode ? 0.25 : 0.45}
        color={isNightMode ? "#5D7BA6" : "#DCE7F2"}
      />

      {/* Architectural Ground Grid Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.27, 0]} receiveShadow>
        <planeGeometry args={[55, 55]} />
        <meshStandardMaterial
          color={isNightMode ? "#0D131C" : "#E1DDD2"}
          roughness={0.95}
        />
      </mesh>

      {/* Apartment Structural Group */}
      <group>
        {/* Room Floor Slabs */}
        {unit.rooms.map((room) => (
          <group key={room.id}>
            <mesh
              position={[room.sceneBounds.x, 0, room.sceneBounds.z]}
              receiveShadow
            >
              <boxGeometry
                args={[room.sceneBounds.w - 0.03, 0.05, room.sceneBounds.d - 0.03]}
              />
              <meshStandardMaterial
                color={FLOOR_COLORS[room.sceneBounds.floorType]}
                roughness={room.sceneBounds.floorType === "wood" ? 0.65 : 0.45}
              />
            </mesh>
            <RoomFurniture room={room} isNightMode={isNightMode} />
          </group>
        ))}

        {/* Architectural Walls & Slab Base */}
        <ArchitecturalWalls unit={unit} />

        {/* Clickable 3D Hotspots */}
        <HotspotLayer
          hotspots={hotspots}
          selectedHotspotId={selectedHotspotId}
          onSelectHotspot={onSelectHotspot}
          portalRef={hotspotPortalRef}
        />
      </group>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        minDistance={2.8}
        maxDistance={19.5}
        maxPolarAngle={Math.PI / 2 - 0.08}
        minPolarAngle={0.08}
      />

      <CameraRig
        cameraGoal={cameraGoal}
        zoomStepRequest={zoomStepRequest}
        controlsRef={controlsRef}
      />
    </>
  );
}
