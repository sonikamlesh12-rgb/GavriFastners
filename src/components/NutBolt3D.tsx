'use client';

import React, { useRef, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from './ThemeProvider';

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

// 3D Assembly with mouse tracking parallax & continuous spin
function InteractiveNutBolt({ theme }: { theme: 'light' | 'dark' }) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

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

  // Stacked cylinder/torus rings for threads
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

  // Track mouse coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // 1. Smoothly spin around Y axis
    groupRef.current.rotation.y += 0.003;
    
    // 2. Parallax response to mouse
    const targetX = mouse.current.y * 0.25 + 0.2; // slight tilt forward default
    const targetZ = -mouse.current.x * 0.25;
    
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetZ, 0.04);

    // 3. Gentle float up and down
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef} scale={1.25} position={[0, 0, 0]}>
      {/* 3D Bolt Shank & Head */}
      <group>
        {/* Head */}
        <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <extrudeGeometry args={[hexHeadShape, extrudeSettings]} />
          <meshPhysicalMaterial
            color={theme === 'dark' ? '#cbd5e1' : '#64748b'}
            metalness={1.0}
            roughness={0.16}
            clearcoat={1.0}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Shank */}
        <mesh position={[0, -1.6, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 3.2, 32]} />
          <meshPhysicalMaterial
            color={theme === 'dark' ? '#94a3b8' : '#475569'}
            metalness={1.0}
            roughness={0.2}
            clearcoat={0.6}
          />
        </mesh>

        {/* Thread Ridges */}
        {threads.map((yVal, idx) => (
          <mesh key={idx} position={[0, yVal, 0]} rotation={[0.04, 0, 0.04]}>
            <torusGeometry args={[0.92, 0.06, 8, 32]} />
            <meshPhysicalMaterial
              color={theme === 'dark' ? '#e2e8f0' : '#94a3b8'}
              metalness={1.0}
              roughness={0.15}
              clearcoat={1.0}
              clearcoatRoughness={0.05}
            />
          </mesh>
        ))}
      </group>

      {/* Nut set at dynamic position */}
      <group position={[0, -1.4, 0]} rotation={[0, Math.PI / 3, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <extrudeGeometry args={[hexNutShape, extrudeSettings]} />
          <meshPhysicalMaterial
            color={theme === 'dark' ? '#ffffff' : '#94a3b8'}
            metalness={1.0}
            roughness={0.12}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
          />
        </mesh>
      </group>
    </group>
  );
}

// Sparkly floating metal dust particles
function FloatingDust() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 120;

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Cylindrical or spherical distribution around center
      const r = 2.5 + Math.random() * 5.0;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6.0;

      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r;

      spd[i] = 0.05 + Math.random() * 0.15;
    }
    return [pos, spd];
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    
    const arr = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      // Slowly rotate points around Y axis
      const xIdx = i * 3;
      const zIdx = i * 3 + 2;
      const yIdx = i * 3 + 1;

      const x = arr[xIdx];
      const z = arr[zIdx];
      
      const speed = speeds[i] * 0.25;
      const cos = Math.cos(speed * delta * 5);
      const sin = Math.sin(speed * delta * 5);

      arr[xIdx] = x * cos - z * sin;
      arr[zIdx] = x * sin + z * cos;

      // Small vertical wave drift
      arr[yIdx] += Math.sin(time + i) * 0.002;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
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
        color="#00d2ff"
        size={0.04}
        sizeAttenuation={true}
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function NutBolt3D() {
  const { theme } = useTheme();

  return (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        {/* Dynamic theme reactive lights */}
        <ambientLight intensity={theme === 'dark' ? 0.3 : 0.6} />
        
        {/* Main dramatic highlight */}
        <spotLight
          position={[4, 8, 4]}
          intensity={theme === 'dark' ? 2.5 : 1.8}
          angle={0.4}
          penumbra={1}
          color={theme === 'dark' ? '#ffffff' : '#0070f3'}
          castShadow
        />
        
        {/* Cyber highlights */}
        <directionalLight
          position={[-5, 2, 2]}
          intensity={theme === 'dark' ? 1.5 : 0.8}
          color={theme === 'dark' ? '#00d2ff' : '#00d2ff'}
        />
        <directionalLight
          position={[0, -5, -2]}
          intensity={0.5}
        />

        <Environment preset="city" />

        <InteractiveNutBolt theme={theme} />
        <FloatingDust />
      </Canvas>
    </div>
  );
}
