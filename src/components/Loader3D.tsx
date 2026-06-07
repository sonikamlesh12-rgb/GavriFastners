'use client';

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import SparkParticles from './SparkParticles';

interface Loader3DProps {
  onComplete?: () => void;
}

// Procedural Shape Helpers
const createHexagonShape = (radius: number) => {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
};

const createHexagonNutShape = (outerRadius: number, innerRadius: number) => {
  const shape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const x = Math.cos(angle) * outerRadius;
    const y = Math.sin(angle) * outerRadius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  // Draw circular hole in clockwise order to subtract
  const holePath = new THREE.Path();
  const segments = 32;
  for (let i = 0; i <= segments; i++) {
    const angle = -(i / segments) * Math.PI * 2;
    const x = Math.cos(angle) * innerRadius;
    const y = Math.sin(angle) * innerRadius;
    if (i === 0) holePath.moveTo(x, y);
    else holePath.lineTo(x, y);
  }
  holePath.closePath();
  shape.holes.push(holePath);
  return shape;
};

// 3D Nut and Bolt Component
function NutBoltScene({ sparksActive, setSparksActive, onComplete }: {
  sparksActive: boolean;
  setSparksActive: (active: boolean) => void;
  onComplete?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const nutRef = useRef<THREE.Group>(null);

  const hexHeadShape = useMemo(() => createHexagonShape(1.6), []);
  const hexNutShape = useMemo(() => createHexagonNutShape(1.5, 0.95), []);
  
  const extrudeSettings = useMemo(() => ({
    depth: 0.6,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04
  }), []);

  // Stacked cylinder/torus rings to represent threads
  const threads = useMemo(() => {
    const items = [];
    const count = 18;
    const pitch = 0.12;
    const startY = -0.6;
    for (let i = 0; i < count; i++) {
      items.push(startY - i * pitch);
    }
    return items;
  }, []);

  useEffect(() => {
    if (!nutRef.current || !groupRef.current) return;

    // Reset initial transforms
    nutRef.current.position.y = -3.5;
    nutRef.current.rotation.y = 0;
    groupRef.current.position.set(0, 0.5, 0);
    groupRef.current.rotation.set(0, 0, 0);

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // 1. Bolt fades into view and camera focuses.
    // 2. Nut rotates and screws itself onto the thread.
    tl.to(nutRef.current.position, {
      y: -1.1,
      duration: 1.8,
      ease: 'power2.out',
    }, 0.2);

    tl.to(nutRef.current.rotation, {
      y: Math.PI * 8, // Multiple full rotations
      duration: 1.8,
      ease: 'power2.out',
    }, 0.2);

    // 3. Screw completes -> trigger sparks and flash reflection
    tl.call(() => {
      setSparksActive(true);
    }, [], 1.8);

    // 4. Text / Branding reveal fades in
    tl.to('#loader-text-brand', {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
    }, 1.9);

    // 5. Nut & Bolt zoom back in 3D perspective to reveal background
    tl.to(groupRef.current.position, {
      z: -6,
      y: -0.2,
      duration: 1.0,
      ease: 'power3.inOut',
    }, 2.6);

    tl.to(groupRef.current.rotation, {
      x: 0.2,
      y: Math.PI * 1.5,
      z: 0.1,
      duration: 1.0,
      ease: 'power3.inOut',
    }, 2.6);

    // 6. Complete overlay fades out
    tl.to('#loader-overlay', {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
    }, 3.2);

    return () => {
      tl.kill();
    };
  }, [onComplete, setSparksActive]);

  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {/* 3D BOLT ASSEMBLY */}
      <group>
        {/* Hex Head */}
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <extrudeGeometry args={[hexHeadShape, extrudeSettings]} />
          <meshPhysicalMaterial
            color="#e2e8f0"
            metalness={1.0}
            roughness={0.15}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Shank (Cylinder) */}
        <mesh position={[0, -1.6, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 3.2, 32]} />
          <meshPhysicalMaterial
            color="#94a3b8"
            metalness={1.0}
            roughness={0.2}
            clearcoat={0.5}
          />
        </mesh>

        {/* Helical Threads (Stacked Toruses) */}
        {threads.map((yVal, idx) => (
          <mesh key={idx} position={[0, yVal, 0]} rotation={[0.04, 0, 0.04]}>
            <torusGeometry args={[0.92, 0.06, 8, 32]} />
            <meshPhysicalMaterial
              color="#cbd5e1"
              metalness={1.0}
              roughness={0.15}
              clearcoat={1.0}
              clearcoatRoughness={0.05}
            />
          </mesh>
        ))}
      </group>

      {/* 3D NUT ASSEMBLY (Screws onto Bolt) */}
      <group ref={nutRef} position={[0, -3.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <extrudeGeometry args={[hexNutShape, extrudeSettings]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={1.0}
            roughness={0.12}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </group>

      {/* Sparks Emitter at screw contact point */}
      <SparkParticles active={sparksActive} position={[0, -1.1, 0]} />
    </group>
  );
}

export default function Loader3D({ onComplete }: Loader3DProps) {
  const [sparksActive, setSparksActive] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="loader-overlay"
      className="fixed inset-0 w-full h-full z-[9999] bg-slate-50 dark:bg-[#080a0c] flex flex-col items-center justify-center select-none overflow-hidden transition-all"
    >
      {/* 3D Canvas Context */}
      <div className="absolute inset-0 w-full h-full z-0">
        <Canvas camera={{ position: [0, 0, 4.5], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[5, 10, 5]} intensity={2.5} penumbra={1} angle={0.4} castShadow />
          <directionalLight position={[-5, 5, 2]} intensity={1} />
          <directionalLight position={[0, -5, -2]} intensity={0.5} />
          <Environment preset="city" />
          <NutBoltScene
            sparksActive={sparksActive}
            setSparksActive={setSparksActive}
            onComplete={onComplete}
          />
        </Canvas>
      </div>

      {/* Glowing Industrial Background Grids */}
      <div className="absolute inset-0 w-full h-full bg-grid opacity-10 pointer-events-none z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none z-10" />

      {/* Cinematic Text Reveal Overlay */}
      <div className="absolute bottom-20 z-20 flex flex-col items-center gap-4 text-center px-6">
        <div
          id="loader-text-brand"
          className="opacity-0 translate-y-6 flex flex-col items-center gap-2"
        >
          <h2 className="font-heading font-black text-3xl md:text-4xl tracking-[0.2em] text-chrome uppercase">
            Gavari Fastners
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-[#00d2ff] to-transparent shadow-[0_0_8px_#00d2ff]" />
          <p className="font-body font-light text-slate-400 tracking-[0.3em] text-xs uppercase mt-1">
            Welcome to Gavari Fastners
          </p>
        </div>
      </div>
    </div>
  );
}
