"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { 
  OrbitControls, 
  Sphere, 
  MeshDistortMaterial, 
  Float, 
  Stars,
  PerspectiveCamera,
  ContactShadows,
  Point
} from "@react-three/drei";
import * as THREE from "three";
// import { motion } from "framer-motion-3d"; // Removed to fix peer dependency issue
import { Button } from "@/components/ui/button";
import { motion as motionDom } from "framer-motion";
import { Zap, ChevronDown } from "lucide-react";
import { EV_DATA } from "@/data/ev_data";

// Helper to convert Lat/Long to 3D Cartesian
function latLongToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  
  return new THREE.Vector3(x, y, z);
}

const STATE_COORDINATES: Record<string, [number, number]> = {
  "Tamil Nadu": [11.1271, 78.6569],
  "Maharashtra": [19.7515, 75.7139],
  "Uttar Pradesh": [26.8467, 80.9462],
  "Karnataka": [15.3173, 75.7139],
  "Delhi": [28.7041, 77.1025],
  "Gujarat": [22.2587, 71.1924],
  "Telangana": [18.1124, 79.0193],
  "Kerala": [10.8505, 76.2711],
};

function Pin({ position, color, size = 0.05, label }: { position: THREE.Vector3, color: string, size?: number, label: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      const scale = 1 + Math.sin(time * 3) * 0.3;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <mesh>
        <sphereGeometry args={[size * 2, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

function Atmosphere({ radius }: { radius: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001;
      meshRef.current.rotation.z += 0.001;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[radius * 1.1, 64, 64]} />
      <meshStandardMaterial 
        color="#64ffda" 
        transparent 
        opacity={0.05} 
        wireframe 
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function Globe() {
  const globeRef = useRef<THREE.Group>(null);
  const radius = 2.5;

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.002;
    }
  });

  const pins = useMemo(() => {
    return Object.entries(STATE_COORDINATES).map(([state, coords]) => {
      const pos = latLongToVector3(coords[0], coords[1], radius + 0.05);
      return { pos, state };
    });
  }, [radius]);

  return (
    <group ref={globeRef} rotation={[0.4, 0, 0]}>
      {/* Main Globe */}
      <Sphere args={[radius, 64, 64]}>
        <meshStandardMaterial 
          color="#0a192f" 
          emissive="#64ffda" 
          emissiveIntensity={0.1}
          roughness={0.1}
          metalness={0.9}
        />
      </Sphere>
      
      {/* Cinematic Glow / Atmosphere */}
      <Atmosphere radius={radius} />
      
      {/* Fresnel-style Outer Halo */}
      <mesh scale={[1.15, 1.15, 1.15]}>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshBasicMaterial 
          color="#64ffda" 
          transparent 
          opacity={0.03} 
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* State Pins */}
      {pins.map((pin, i) => (
        <Pin 
          key={i} 
          position={pin.pos} 
          color="#64ffda" 
          label={pin.state} 
        />
      ))}
      
    </group>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#64ffda" />
          <Globe />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motionDom.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] uppercase tracking-[0.2em] font-bold mb-6">
            <Zap size={12} className="fill-current" />
            2020 — 2026 Evolution
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground leading-[0.9]">
            EV INDIA <span className="text-white drop-shadow-[0_0_20px_rgba(100,255,218,0.4)]">2026</span>
          </h1>
          
          <p className="mt-8 text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto leading-relaxed">
            Exploring the exponential shift toward cleaner mobility across Indian states through 
            <span className="text-foreground"> interactive data visualization</span> and real-time policy impact analysis.
          </p>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-4">
            <motionDom.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(100,255,218,0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('national')?.scrollIntoView({ behavior: 'smooth' })}
              suppressHydrationWarning
              className="px-8 py-4 bg-primary text-background font-bold rounded-xl transition-all duration-300 flex items-center gap-2"
            >
              Explore Now
              <ChevronDown size={20} />
            </motionDom.button>
          </div>
        </motionDom.div>
      </div>

      {/* Stats Bottom Bar */}
      <motionDom.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-0 w-full flex justify-center px-6 pointer-events-none"
      >
        <div className="flex gap-8 md:gap-24 opacity-50 font-mono text-[10px] md:text-xs">
          <div className="flex flex-col items-center">
            <span className="text-primary">GROWTH_INDEX</span>
            <span className="text-foreground mt-1">452.8x</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-primary">INFRA_DENSITY</span>
            <span className="text-foreground mt-1">12.5k / ST</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-primary">AVG_READINESS</span>
            <span className="text-foreground mt-1">84.2%</span>
          </div>
        </div>
      </motionDom.div>

      {/* Decorative gradient mask */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,25,47,0.4)_100%)]" />
    </section>
  );
}
