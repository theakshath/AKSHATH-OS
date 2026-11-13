"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Strict Palette Colors in Hex - Cyber Matrix Emerald Theme
const COLOR_CYAN = "#00FF88";
const COLOR_RED = "#FF303B";
const COLOR_NAVY = "#081216";
const COLOR_SILVER = "#C5D0DA";

/**
 * Central Geometry: Inner pulsating core and wireframe icosahedron
 */
function CentralCore() {
  const meshRef = useRef<THREE.Group>(null);
  const innerSphereRef = useRef<THREE.Mesh>(null);
  const wireframeRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    // Continuous subtle multi-axis rotation
    meshRef.current.rotation.y += delta * 0.25;
    meshRef.current.rotation.x += delta * 0.12;

    if (innerSphereRef.current) {
      const t = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(t * 2) * 0.05;
      innerSphereRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group ref={meshRef}>
      {/* Inner Energy Sphere */}
      <mesh ref={innerSphereRef}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial
          color={COLOR_NAVY}
          emissive={COLOR_CYAN}
          emissiveIntensity={0.65}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      {/* Outer Wireframe Geometric Lattice (Icosahedron) */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial
          color={COLOR_CYAN}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Secondary Red Energy Nodes */}
      <group>
        {[
          [1.1, 0.4, 0],
          [-1.1, -0.4, 0],
          [0, 1.1, 0.4],
          [0, -1.1, -0.4],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshBasicMaterial color={COLOR_RED} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * Rotating Holographic Orbital Rings
 */
function OrbitalRings() {
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35;
      ring1Ref.current.rotation.x += delta * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y += delta * 0.4;
      ring2Ref.current.rotation.z -= delta * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x -= delta * 0.25;
      ring3Ref.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <>
      {/* Ring 1 - Cyan primary orbit */}
      <group ref={ring1Ref} rotation={[0.4, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.9, 0.015, 16, 100]} />
          <meshBasicMaterial color={COLOR_CYAN} transparent opacity={0.65} />
        </mesh>
        {/* Orbiting Satellite Node */}
        <mesh position={[1.9, 0, 0]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color={COLOR_CYAN} />
        </mesh>
      </group>

      {/* Ring 2 - Tilted dual ring with red highlight node */}
      <group ref={ring2Ref} rotation={[-0.6, 0.4, 0.3]}>
        <mesh>
          <torusGeometry args={[2.3, 0.012, 16, 100]} />
          <meshBasicMaterial color={COLOR_CYAN} transparent opacity={0.4} />
        </mesh>
        {/* Critical Red Telemetry Node */}
        <mesh position={[-2.3, 0, 0]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color={COLOR_RED} />
        </mesh>
      </group>

      {/* Ring 3 - Outer wide orbit */}
      <group ref={ring3Ref} rotation={[0.8, -0.5, 0.2]}>
        <mesh>
          <torusGeometry args={[2.7, 0.01, 16, 100]} />
          <meshBasicMaterial color={COLOR_SILVER} transparent opacity={0.25} />
        </mesh>
      </group>
    </>
  );
}

/**
 * Floating Holographic Dust & Starfield Particles
 */
function HolographicParticles({ count = 350 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const cyanColor = new THREE.Color(COLOR_CYAN);
    const redColor = new THREE.Color(COLOR_RED);
    const silverColor = new THREE.Color(COLOR_SILVER);

    for (let i = 0; i < count; i++) {
      // Spherical distribution around core
      const r = 2.0 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      // Color distribution: 75% Cyan, 15% Silver, 10% Red accent
      const rand = Math.random();
      let chosenColor = cyanColor;
      if (rand > 0.9) chosenColor = redColor;
      else if (rand > 0.75) chosenColor = silverColor;

      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.04;
    pointsRef.current.rotation.x += delta * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Scene Controller: Smooth camera parallax and mouse-responsive tilt
 */
function InteractiveController() {
  const { camera, pointer } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 6));

  useFrame(() => {
    // Smooth lerp based on pointer (-1 to +1)
    targetPos.current.x = pointer.x * 0.75;
    targetPos.current.y = pointer.y * 0.5;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetPos.current.x, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetPos.current.y, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/**
 * Main 3D Canvas export
 */
export function HoloEnergyCore() {
  return (
    <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[540px] flex items-center justify-center">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      >
        {/* Lighting setup */}
        <ambientLight intensity={0.5} />
        {/* Cyan key light */}
        <pointLight position={[4, 3, 4]} color={COLOR_CYAN} intensity={2.5} distance={15} />
        {/* Subtle Red rim accent light */}
        <pointLight position={[-4, -3, -3]} color={COLOR_RED} intensity={1.5} distance={12} />
        {/* Deep blue fill light */}
        <directionalLight position={[0, 5, 2]} color={COLOR_NAVY} intensity={1} />

        {/* 3D Elements */}
        <CentralCore />
        <OrbitalRings />
        <HolographicParticles count={320} />
        <InteractiveController />
      </Canvas>
    </div>
  );
}

