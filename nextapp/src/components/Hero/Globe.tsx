"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

function GlobeMesh() {
  const globeRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.15;
      globeRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group ref={globeRef}>
      {/* Wireframe Sphere */}
      <Sphere args={[2, 48, 48]}>
        <meshBasicMaterial 
          color="#0066FF" 
          wireframe 
          transparent 
          opacity={0.15} 
        />
      </Sphere>

      {/* Inner Solid Sphere */}
      <Sphere args={[1.95, 32, 32]}>
        <meshBasicMaterial 
          color="#07111F" 
          transparent 
          opacity={0.8} 
        />
      </Sphere>

      <pointLight position={[0, 0, 0]} color="#0066FF" distance={5} intensity={2} />
      <pointLight position={[3, 3, 3]} color="#FFD60A" distance={8} intensity={2} />
      <pointLight position={[-3, -3, -3]} color="#0066FF" distance={8} intensity={2} />
    </group>
  );
}

export default function Globe() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-60 mix-blend-screen">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <GlobeMesh />
        <Stars radius={4} depth={20} count={1500} factor={3} saturation={1} fade speed={0.5} />
      </Canvas>
    </div>
  );
}
