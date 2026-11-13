"use client";

import React, { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS_DATA, SkillItem, SkillCategoryId } from "@/data/skills";

// Color mapping for 3D universe
const CATEGORY_COLORS: Record<string, string> = {
  frontend: "#00FF88",
  "ui-ux": "#42D9F5",
  "animation-3d": "#00FF88",
  backend: "#F59E0B",
  database: "#F59E0B",
  ai: "#FF303B",
  tools: "#42D9F5",
};

// Cached canvas textures for 100% React 19 safe WebGL labels
const textureCache = new Map<string, THREE.CanvasTexture>();

function getOrCreateLabelTexture(
  text: string,
  isSelected: boolean,
  isHovered: boolean,
  color: string
) {
  if (typeof document === "undefined") return null;
  const key = `${text}--${isSelected ? "1" : "0"}--${isHovered ? "1" : "0"}--${color}`;
  if (textureCache.has(key)) {
    return textureCache.get(key)!;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.clearRect(0, 0, 384, 96);

  // Background rounded capsule
  const x = 12, y = 12, w = 360, h = 72, r = 18;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();

  ctx.fillStyle = isSelected
    ? "rgba(0, 255, 136, 0.35)"
    : isHovered
    ? "rgba(3, 7, 8, 0.95)"
    : "rgba(3, 7, 8, 0.75)";
  ctx.fill();

  ctx.strokeStyle = isSelected ? "#00FF88" : isHovered ? color : "rgba(255, 255, 255, 0.25)";
  ctx.lineWidth = isSelected || isHovered ? 4 : 2;
  ctx.stroke();

  // Typography
  ctx.font = "bold 32px 'JetBrains Mono', 'Space Grotesk', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = isSelected ? "#FFFFFF" : isHovered ? color : "#C5D0DA";
  ctx.fillText(text, 192, 48);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  textureCache.set(key, texture);
  return texture;
}

/**
 * Background Subtle Starfield & Particle Cloud
 */
function CosmicParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions] = useMemo(() => {
    const count = 450;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 12 + Math.random() * 20;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);
    }
    return [pos];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.03;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#00FF88"
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Connected Glowing Constellation Lines between Related Technologies
 */
function connTargetMatch(
  id1: string,
  id2: string,
  target1: string | null,
  target2: string | null
) {
  return id1 === target1 || id2 === target1 || id1 === target2 || id2 === target2;
}

function ConstellationLines({
  activeSkillId,
  hoveredSkillId,
}: {
  activeSkillId: string | null;
  hoveredSkillId: string | null;
}) {
  const { normalGeo, highlightGeo, hasHighlight } = useMemo(() => {
    const skillMap = new Map<string, SkillItem>();
    SKILLS_DATA.forEach((s) => skillMap.set(s.id, s));

    const normalPoints: number[] = [];
    const highlightPoints: number[] = [];
    const seen = new Set<string>();

    SKILLS_DATA.forEach((skill) => {
      skill.relatedSkills.forEach((relId) => {
        const relSkill = skillMap.get(relId);
        if (relSkill) {
          const key = [skill.id, relId].sort().join("--");
          if (!seen.has(key)) {
            seen.add(key);
            const isHighlight = connTargetMatch(
              skill.id,
              relId,
              activeSkillId,
              hoveredSkillId
            );

            if (isHighlight) {
              highlightPoints.push(...skill.position3D, ...relSkill.position3D);
            } else {
              normalPoints.push(...skill.position3D, ...relSkill.position3D);
            }
          }
        }
      });
    });

    const nGeo = new THREE.BufferGeometry();
    nGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(normalPoints, 3)
    );

    const hGeo = new THREE.BufferGeometry();
    hGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(highlightPoints, 3)
    );

    return {
      normalGeo: nGeo,
      highlightGeo: hGeo,
      hasHighlight: highlightPoints.length > 0,
    };
  }, [activeSkillId, hoveredSkillId]);

  const normalLineMesh = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.15,
    });
    return new THREE.LineSegments(normalGeo, mat);
  }, [normalGeo]);

  const highlightLineMesh = useMemo(() => {
    const mat = new THREE.LineBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.9,
    });
    return new THREE.LineSegments(highlightGeo, mat);
  }, [highlightGeo]);

  return (
    <group>
      <primitive object={normalLineMesh} />
      {hasHighlight && <primitive object={highlightLineMesh} />}
    </group>
  );
}

/**
 * 3D Skill Node with Glowing Ring, Floating Animation, and HTML Billboard Label
 */
function SkillNode({
  skill,
  isSelected,
  isHovered,
  isRelated,
  onClick,
  onHover,
}: {
  skill: SkillItem;
  isSelected: boolean;
  isHovered: boolean;
  isRelated: boolean;
  onClick: () => void;
  onHover: (hovered: boolean) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const baseColor = CATEGORY_COLORS[skill.category] || "#00FF88";
  const activeColor = isSelected ? "#00FF88" : isRelated ? "#42D9F5" : baseColor;

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() + (skill.position3D[0] * 2);

    // Idle floating bob
    meshRef.current.position.y = skill.position3D[1] + Math.sin(t * 1.5) * 0.08;

    // Ring rotation
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (hovered || isSelected ? 2.5 : 0.8);
      ringRef.current.rotation.x += delta * 0.4;
    }
  });

  const handlePointerOver = (e: any) => {
    e.stopPropagation();
    setHovered(true);
    onHover(true);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(false);
    document.body.style.cursor = "auto";
  };

  const scale = isSelected ? 1.4 : hovered || isHovered ? 1.25 : isRelated ? 1.12 : 1.0;

  const labelTexture = useMemo(() => {
    return getOrCreateLabelTexture(
      skill.name,
      isSelected,
      hovered || isHovered,
      activeColor
    );
  }, [skill.name, isSelected, hovered, isHovered, activeColor]);

  return (
    <group
      ref={meshRef}
      position={[skill.position3D[0], skill.position3D[1], skill.position3D[2]]}
      scale={[scale, scale, scale]}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {/* Central Core Glowing Sphere */}
      <mesh>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshStandardMaterial
          color={activeColor}
          emissive={activeColor}
          emissiveIntensity={isSelected || hovered ? 1.2 : 0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Orbiting Tech Ring */}
      <mesh ref={ringRef}>
        <ringGeometry args={[0.34, 0.38, 32]} />
        <meshBasicMaterial
          color={activeColor}
          side={THREE.DoubleSide}
          transparent
          opacity={isSelected || hovered ? 0.9 : 0.45}
        />
      </mesh>

      {/* Halo Pulsing Shell on Selection */}
      {isSelected && (
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial
            color={activeColor}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      )}

      {/* Native WebGL 3D Billboard Sprite Label - 100% React 19 Compatible */}
      {labelTexture && (
        <sprite position={[0, -0.48, 0]} scale={[1.15, 0.28, 1]}>
          <spriteMaterial
            map={labelTexture}
            transparent
            depthTest={false}
            depthWrite={false}
          />
        </sprite>
      )}
    </group>
  );
}

/**
 * Camera Choreography Controller
 */
function CameraRig({
  targetPos,
  isResetting,
  onResetComplete,
}: {
  targetPos: [number, number, number] | null;
  isResetting: boolean;
  onResetComplete: () => void;
}) {
  const { camera } = useThree();
  const defaultPos = useMemo(() => new THREE.Vector3(0, 1.8, 12), []);
  const defaultLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);

  useFrame((_, delta) => {
    if (isResetting) {
      camera.position.lerp(defaultPos, delta * 3);
      camera.lookAt(defaultLookAt);
      if (camera.position.distanceTo(defaultPos) < 0.1) {
        onResetComplete();
      }
    } else if (targetPos) {
      const dest = new THREE.Vector3(
        targetPos[0] * 0.7,
        targetPos[1] * 0.7 + 0.8,
        targetPos[2] + 4.5
      );
      camera.position.lerp(dest, delta * 2.5);
    }
  });

  return null;
}

export interface SkillsUniverse3DProps {
  activeSkillId: string | null;
  onSelectSkill: (skill: SkillItem) => void;
  selectedCategory: SkillCategoryId;
}

export function SkillsUniverse3D({
  activeSkillId,
  onSelectSkill,
  selectedCategory,
}: SkillsUniverse3DProps) {
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  // Active skill object
  const activeSkill = useMemo(
    () => SKILLS_DATA.find((s) => s.id === activeSkillId) || null,
    [activeSkillId]
  );

  // Related skills to active or hovered
  const relatedSkillIds = useMemo(() => {
    const current = activeSkill || SKILLS_DATA.find((s) => s.id === hoveredSkillId);
    return current ? current.relatedSkills : [];
  }, [activeSkill, hoveredSkillId]);

  // Target position for camera focusing
  const targetPos = useMemo(() => {
    if (activeSkill) return activeSkill.position3D;
    return null;
  }, [activeSkill]);

  const handleResetCamera = () => {
    setIsResetting(true);
  };

  return (
    <div className="relative w-full h-[580px] sm:h-[650px] lg:h-[720px] rounded-2xl bg-gradient-to-b from-[#030708] via-[#050B0E] to-[#030708] border-2 border-accent-cyan/35 shadow-[0_0_50px_rgba(0,255,136,0.18)] overflow-hidden">
      {/* Top HUD Controls inside 3D canvas */}
      <div className="absolute top-3 left-4 right-4 z-20 flex items-center justify-between font-mono text-xs pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-midnight/80 border border-accent-cyan/30 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse shadow-[0_0_8px_#00FF88]" />
          <span className="text-white font-bold tracking-wider">3D_SKILLS_UNIVERSE // LIVE</span>
        </div>

        <button
          onClick={handleResetCamera}
          className="pointer-events-auto px-3 py-1.5 rounded-full bg-background-navy/80 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan hover:text-background-midnight transition-all shadow-holo-card font-semibold text-[11px]"
        >
          RESET CAMERA ↺
        </button>
      </div>

      {/* R3F Canvas */}
      <Canvas
        camera={{ position: [0, 1.8, 12], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#FFFFFF" />
        <pointLight position={[-10, -10, -5]} intensity={0.6} color="#00FF88" />

        {/* Orbit Controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.06}
          minDistance={3.5}
          maxDistance={18}
          maxPolarAngle={Math.PI / 1.75}
        />

        {/* Camera Lerp Rig */}
        <CameraRig
          targetPos={targetPos}
          isResetting={isResetting}
          onResetComplete={() => setIsResetting(false)}
        />

        {/* Cosmic Particles */}
        <CosmicParticles />

        {/* Connected Constellation Lines */}
        <ConstellationLines
          activeSkillId={activeSkillId}
          hoveredSkillId={hoveredSkillId}
        />

        {/* All Skill Nodes */}
        {SKILLS_DATA.map((skill) => {
          const isSelected = skill.id === activeSkillId;
          const isHovered = skill.id === hoveredSkillId;
          const isRelated = relatedSkillIds.includes(skill.id);

          return (
            <SkillNode
              key={skill.id}
              skill={skill}
              isSelected={isSelected}
              isHovered={isHovered}
              isRelated={isRelated}
              onClick={() => onSelectSkill(skill)}
              onHover={(hov) => setHoveredSkillId(hov ? skill.id : null)}
            />
          );
        })}
      </Canvas>

      {/* Bottom HUD Helper */}
      <div className="absolute bottom-3 inset-x-4 z-20 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-typography-muted pointer-events-none">
        <span className="bg-background-midnight/80 px-2.5 py-1 rounded border border-white/10 backdrop-blur-sm">
          DRAG TO ROTATE • SCROLL TO ZOOM • CLICK NODE TO INSPECT
        </span>
        <span className="hidden sm:inline bg-background-midnight/80 px-2.5 py-1 rounded border border-accent-cyan/20 text-accent-cyan backdrop-blur-sm font-semibold">
          25 TECHNOLOGIES CONNECTED
        </span>
      </div>
    </div>
  );
}
