"use client";

import React, { useRef, useMemo, useState } from "react";
import { Canvas, useFrame, ThreeEvent, useThree } from "@react-three/fiber";
import { 
  OrbitControls, 
  PerspectiveCamera, 
  Text,
  ContactShadows,
  Environment,
  Stars,
  SpotLight,
  Float
} from "@react-three/drei";
import * as THREE from "three";
import { motion as motionDom } from "framer-motion";
import { Map as MapIcon, Info, Maximize2, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getStateSummary, formatNumber } from "@/lib/data-utils";
import { geoMercator } from "d3-geo";

// Floating tech-dots component
function TechDots({ count, depth }: { count: number, depth: number }) {
  const group = useRef<THREE.Group>(null);
  const dots = useMemo(() => {
    return new Array(Math.min(count, 5)).fill(0).map(() => ({
      pos: [Math.random() * 2 - 1, Math.random() * 2 - 1, depth + Math.random() * 2],
      size: 0.05 + Math.random() * 0.1
    }));
  }, [count, depth]);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.z += 0.01;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2;
    }
  });

  return (
    <group ref={group}>
      {dots.map((dot, i) => (
        <mesh key={i} position={dot.pos as any}>
          <sphereGeometry args={[dot.size, 8, 8]} />
          <meshBasicMaterial color="#64ffda" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

// Futuristic Scan-Line Effect
function ScanLine({ height, width = 5 }: { height: number, width?: number }) {
  const lineRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (lineRef.current) {
      // Move up and down on the state surface
      lineRef.current.position.z = height + 0.1 + Math.sin(state.clock.elapsedTime * 4) * 0.5;
    }
  });

  return (
    <mesh ref={lineRef}>
      <planeGeometry args={[width, width]} />
      <meshBasicMaterial 
        color="#64ffda" 
        transparent 
        opacity={0.3} 
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

// Realistic 3D State Component
function StateMesh({ feature, totalSales, onHover, onClick, isSelected, index }: any) {
  const [hovered, setHovered] = useState(false);
  const meshRef = useRef<THREE.Group>(null);
  const stateName = feature.properties.ST_NM || feature.properties.NAME_1 || feature.properties.name || "State";

  const shapes = useMemo(() => {
    if (!feature || !feature.geometry || !feature.geometry.coordinates) return [];

    const projection = geoMercator()
      .center([78.9629, 22.5937])
      .scale(50) 
      .translate([0, 0]);

    const coords = feature.geometry.type === "MultiPolygon" 
      ? feature.geometry.coordinates 
      : [feature.geometry.coordinates];

    return coords.map((polygon: any) => {
      if (!polygon || polygon.length === 0) return new THREE.Shape();
      const s = new THREE.Shape();
      polygon.forEach((ring: any, ringIndex: number) => {
        if (!ring || ring.length === 0) return;
        const points = ring.map((coord: any) => {
          const projected = projection(coord);
          return new THREE.Vector2(projected![0], -projected![1]);
        });

        if (ringIndex === 0) {
          s.moveTo(points[0].x, points[0].y);
          points.slice(1).forEach((p: any) => s.lineTo(p.x, p.y));
        } else {
          const hole = new THREE.Path();
          hole.moveTo(points[0].x, points[0].y);
          points.slice(1).forEach((p: any) => hole.lineTo(p.x, p.y));
          s.holes.push(hole);
        }
      });
      return s;
    });
  }, [feature]);


  useFrame((state) => {
    if (meshRef.current) {
      // Selection/Hover movement - Lifting in 2D space
      const targetZ = isSelected ? 4 : hovered ? 1 : 0;
      meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, targetZ, 0.1);
      
      // Dynamic tilt based on mouse position relative to center of group
      if (hovered && !isSelected) {
        const mouseX = (state.mouse.x * 2);
        const mouseY = (state.mouse.y * 2);
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, -mouseY * 0.05, 0.1);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouseX * 0.05, 0.1);
      } else {
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0, 0.1);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, 0.1);
      }

      // Dynamic emissive intensity
      meshRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material) {
          (child.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 
            isSelected ? 1.5 : hovered ? 0.8 : 0.05;
        }
      });
    }
  });

  return (
    <group
      ref={meshRef}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        setHovered(true);
        onHover(stateName);
      }}
      onPointerOut={() => {
        setHovered(false);
        onHover(null);
      }}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onClick(stateName);
      }}
    >
      {shapes.map((shape: THREE.Shape, i: number) => (
        <mesh key={i} castShadow receiveShadow>
          <shapeGeometry args={[shape]} />
          <meshPhysicalMaterial 
            color={isSelected ? "#64ffda" : hovered ? "#34d399" : "#1e293b"} 
            emissive={isSelected ? "#64ffda" : hovered ? "#34d399" : "#0ea5e9"}
            emissiveIntensity={0.1}
            metalness={0.5}
            roughness={0.4}
            transparent={true}
            opacity={0.9}
            side={THREE.DoubleSide}
          />
          <lineSegments>
            <edgesGeometry args={[new THREE.ShapeGeometry(shape)]} />
            <meshBasicMaterial color="#334155" />
          </lineSegments>
        </mesh>
      ))}
      
      {isSelected && (
        <Text
          position={[0, 0, 3]}
          fontSize={1.8}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.12}
          outlineColor="#000000"
        >
          {stateName}
        </Text>
      )}
    </group>
  );
}


// Camera rigging for cinematic 2D political perspective
function CameraRig({ selectedState, controlsTarget }: any) {
  const { camera } = useThree();
  const basePos = new THREE.Vector3(0, 0, 25); // Straight top-down
  const targetPos = useMemo(() => {
    if (selectedState && controlsTarget) {
      return new THREE.Vector3(controlsTarget.x, controlsTarget.y, 15);
    }
    return basePos;
  }, [selectedState, controlsTarget]);

  useFrame(() => {
    camera.position.lerp(targetPos, 0.05);
    camera.lookAt(targetPos.x, targetPos.y, 0);
  });

  return null;
}

function Scene({ onStateSelect }: { onStateSelect: (name: string | null) => void }) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [geoData, setGeoData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    fetch("/data/india_states.geojson")
      .then(async res => {
        const text = await res.text();
        if (!res.ok) {
          throw new Error(`HTTP_${res.status}: ${text.substring(0, 50)}`);
        }
        
        if (text.includes("<!DOCTYPE html>") || text.startsWith("404")) {
           throw new Error("Invalid GeoJSON: Source returned HTML/404 instead of JSON");
        }

        try {
          return JSON.parse(text);
        } catch (e) {
          throw new Error("Invalid GeoJSON: Failed to parse JSON content");
        }
      })
      .then(data => setGeoData(data))
      .catch(err => {
        console.error("Map Load Error:", err);
        setError(err.message);
      });
  }, []);

  const handleStateClick = (name: string) => {
    setSelectedState(name === selectedState ? null : name);
    onStateSelect(name === selectedState ? null : name);
  };

  const controlsRef = useRef<any>(null);

  const controlsTarget = useMemo(() => {
    if (selectedState && geoData) {
      const feature = geoData.features.find((f: any) => 
        (f.properties.ST_NM || f.properties.NAME_1 || f.properties.name)?.toLowerCase() === selectedState.toLowerCase()
      );
      if (feature && feature.geometry && feature.geometry.coordinates) {
        const projection = geoMercator().center([78.9629, 22.5937]).scale(50).translate([0, 0]);
        let coords = [];
        if (feature.geometry.type === "MultiPolygon") {
          coords = feature.geometry.coordinates[0]?.[0] || [];
        } else if (feature.geometry.type === "Polygon") {
          coords = feature.geometry.coordinates[0] || [];
        }

        if (coords.length > 0) {
          const avg = coords.reduce((acc: any, curr: any) => [acc[0] + curr[0], acc[1] + curr[1]], [0, 0]);
          const center = [avg[0] / coords.length, avg[1] / coords.length];
          const projected = projection(center as any);
          if (projected) {
            return new THREE.Vector3(projected[0] * 0.6, projected[1] * -0.6, 0);
          }
        }
      }
    }
    return new THREE.Vector3(0, 0, 0); // Default centered overview
  }, [selectedState, geoData]);

  return (
    <>
      <color attach="background" args={["#020617"]} />
      
      {error ? (
        <group>
          <Text position={[0,0,0]} fontSize={1} color="red">ERROR_SYNC_FAILED: {error}</Text>
        </group>
      ) : !geoData ? (
        <group>
          <Text position={[0,0,-2]} fontSize={1} color="cyan">INITIALIZING_3D_SPATIAL...</Text>
        </group>
      ) : (
        <>
          <fog attach="fog" args={["#020617", 15, 60]} />
          <CameraRig selectedState={selectedState} controlsTarget={controlsTarget} />
          <PerspectiveCamera makeDefault fov={35} far={150} />
          
        <OrbitControls 
          ref={controlsRef}
          target={[controlsTarget.x, controlsTarget.y, 0]}
          makeDefault 
          enableZoom={true} 
          maxDistance={50}
          minDistance={10}
          autoRotate={false} 
          enableDamping
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={0}
        />
          
          <ambientLight intensity={0.6} />
          <pointLight position={[0, 0, 30]} intensity={1.5} color="#64ffda" />
          
          <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={0} />

          <group rotation={[0, 0, 0]} position={[0, 0, 0]} scale={0.6}>
            
            {geoData.features.map((feature: any, i: number) => {
              const stateName = feature.properties.ST_NM || feature.properties.NAME_1 || feature.properties.name || `S-${i}`;
              const dataSummary = getStateSummary(stateName);
              
              return (
                <StateMesh 
                  key={stateName || i} 
                  feature={feature} 
                  totalSales={dataSummary.total_sales || 1000}
                  onHover={setHoveredState}
                  onClick={handleStateClick}
                  isSelected={selectedState?.toLowerCase() === stateName.toLowerCase()}
                  index={i}
                />
              );
            })}
          </group>

          <Environment preset="night" />
          <ContactShadows position={[0, -15, 0]} opacity={0.4} scale={60} blur={2.5} far={30} color="#64ffda" />
        </>
      )}
    </>
  );
}

export default function IndiaMap3D() {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const summary = useMemo(() => selectedState ? getStateSummary(selectedState) : null, [selectedState]);

  return (
    <section id="map" className="relative h-[600px] w-full bg-background overflow-hidden border-y border-white/5">
      <div className="absolute top-24 left-6 lg:left-12 z-10 pointer-events-none">
        <div className="flex items-center gap-2 text-primary mb-2">
          <Zap size={20} className="animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">2D SPATIAL DYNAMICS</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground">
          CINEMATIC <span className="text-primary opacity-50">INDIA</span>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-sm font-medium leading-relaxed pointer-events-auto">
          Explore the nationwide EV evolution through a sleek 2D planar map with cinematic Three.js motions and interactive depth.
        </p>

        <div className="mt-8 flex gap-4 pointer-events-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-muted-foreground">
            <Maximize2 size={12} />
            ORBIT CONTROLS ENABLED
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            SELECT A STATE
          </div>
        </div>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows>
          <Scene onStateSelect={setSelectedState} />
        </Canvas>
      </div>

      {/* Info Panel overlay */}
      <motionDom.div
        initial={{ x: 400 }}
        animate={{ x: selectedState ? 0 : 400 }}
        className="absolute right-0 top-0 h-full w-full max-w-sm z-20"
      >
        <div className="h-full w-full bg-background/40 backdrop-blur-3xl border-l border-white/5 p-8 pt-32 lg:pt-24 flex flex-col">
          {summary ? (
            <div className="space-y-8">
              <div>
                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">State Deep Dive</span>
                <h3 className="text-4xl font-black tracking-tighter text-foreground mt-2">{summary.state}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  <div className="px-2 py-1 rounded bg-primary/20 text-primary text-[10px] font-bold">TOP_PERFORMER</div>
                  {summary.state === "Tamil Nadu" && <div className="px-2 py-1 rounded bg-yellow-500/20 text-yellow-500 text-[10px] font-bold">GOLD_READY_INDEX</div>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Total Sales</p>
                  <p className="text-xl font-black text-foreground mt-1">{formatNumber(summary.total_sales)}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Stations</p>
                  <p className="text-xl font-black text-foreground mt-1">{formatNumber(summary.stations)}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Readiness</p>
                  <p className="text-xl font-black text-primary mt-1">{summary.avg_readiness}%</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Growth</p>
                  <p className="text-xl font-black text-foreground mt-1">+{Math.round(summary.growth_rate)}%</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Market Dominance</span>
                  <span className="text-xs font-mono text-primary">HIGH</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motionDom.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${summary.avg_readiness}%` }}
                    className="h-full bg-primary" 
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
              <Info size={48} className="mb-4" />
              <p className="text-sm font-bold uppercase tracking-widest">Select a state mesh <br/> on the 3D map</p>
            </div>
          )}
        </div>
      </motionDom.div>


      {/* Bottom Map Legend */}
      <div className="absolute bottom-10 left-6 lg:left-12 flex gap-8 z-10 opacity-60">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[#64ffda]" />
          <span className="text-[10px] font-bold text-muted-foreground uppercase italic">Political Boundary</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-[#0d1117] border border-white/10" />
          <span className="text-[10px] font-bold text-muted-foreground uppercase italic">Baseline Area</span>
        </div>
      </div>
    </section>
  );
}
