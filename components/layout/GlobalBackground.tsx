"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere } from "@react-three/drei";
import * as THREE from "three";

function AtmosphericGlobe() {
  const globeRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.0005;
      globeRef.current.rotation.x += 0.0002;
    }
  });

  return (
    <group ref={globeRef} position={[0, -5, -20]}>
      {/* Large Dark Base */}
      <Sphere args={[25, 64, 64]}>
        <meshStandardMaterial 
          color="#020617" 
          emissive="#0f172a" 
          emissiveIntensity={0.5} 
          roughness={1}
        />
      </Sphere>

      {/* Glowing Wireframe Grid */}
      <Sphere args={[25.1, 40, 40]}>
        <meshBasicMaterial 
          color="#64ffda" 
          transparent 
          opacity={0.05} 
          wireframe 
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Subtle Fresnel Halo */}
      <mesh scale={[1.05, 1.05, 1.05]}>
        <sphereGeometry args={[25, 64, 64]} />
        <meshBasicMaterial 
          color="#64ffda" 
          transparent 
          opacity={0.02} 
          side={THREE.BackSide} 
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

export function GlobalBackground() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#020617]">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.1} />
        <pointLight position={[0, 20, 10]} intensity={0.5} color="#64ffda" />
        <AtmosphericGlobe />
      </Canvas>
      {/* Cinematic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/80 via-transparent to-[#020617]" />
    </div>
  );
}
