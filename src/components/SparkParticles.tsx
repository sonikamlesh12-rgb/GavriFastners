'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Spark {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  scale: number;
  opacity: number;
  life: number;
  maxLife: number;
}

interface SparkParticlesProps {
  active: boolean;
  position?: [number, number, number];
}

export default function SparkParticles({ active, position = [0, -1.2, 0] }: SparkParticlesProps) {
  const pointsRef = useRef<THREE.Group>(null);
  const count = 40;

  // Initialize sparks data
  const sparks = useMemo(() => {
    const items: Spark[] = [];
    for (let i = 0; i < count; i++) {
      // Direct sparks radially outwards
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const speed = 1.5 + Math.random() * 3.5;

      const velocity = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * speed,
        (Math.abs(Math.sin(phi) * Math.sin(theta)) + 0.5) * speed * 0.8, // eject upwards slightly
        Math.cos(phi) * speed
      );

      items.push({
        position: new THREE.Vector3(0, 0, 0),
        velocity,
        scale: 0.03 + Math.random() * 0.08,
        opacity: 1,
        life: 0,
        maxLife: 30 + Math.random() * 40, // frames of life
      });
    }
    return items;
  }, [active]); // Re-create when active turns true

  useFrame(() => {
    if (!active || !pointsRef.current) return;

    const children = pointsRef.current.children;
    sparks.forEach((spark, index) => {
      const mesh = children[index] as THREE.Mesh;
      if (!mesh) return;

      if (spark.life < spark.maxLife) {
        // Move particle
        spark.position.addScaledVector(spark.velocity, 0.016);
        // Apply gravity & air drag
        spark.velocity.y -= 0.08; // gravity pulling sparks down
        spark.velocity.multiplyScalar(0.96); // drag

        spark.life += 1;
        spark.opacity = 1 - spark.life / spark.maxLife;

        mesh.position.copy(spark.position);
        mesh.scale.setScalar(spark.scale * (1 - spark.life / spark.maxLife * 0.5));
        
        // Update opacity in material
        const mat = mesh.material as THREE.MeshBasicMaterial;
        if (mat) mat.opacity = spark.opacity;
      } else {
        mesh.visible = false;
      }
    });
  });

  if (!active) return null;

  return (
    <group ref={pointsRef} position={position}>
      {sparks.map((spark, idx) => (
        <mesh key={idx}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? '#00d2ff' : '#0070f3'} // Electric blue colors
            transparent
            opacity={1}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
