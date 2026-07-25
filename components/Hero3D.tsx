"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, type ThreeElements } from "@react-three/fiber";
import * as THREE from "three";

function Cabin() {
  const group = useRef<THREE.Group>(null);
  const cab = useRef<THREE.Mesh>(null);
  const cables = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      // gentle mouse parallax
      const targetX = state.pointer.x * 0.35;
      const targetY = state.pointer.y * 0.15;
      group.current.rotation.y += (targetX - group.current.rotation.y) * 0.03;
      group.current.rotation.x += (-targetY - group.current.rotation.x) * 0.03;
    }
    if (cab.current) {
      cab.current.position.y = Math.sin(t * 0.4) * 0.12;
    }
    if (cables.current) {
      cables.current.children.forEach((c, i) => {
        const mat = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat && "emissiveIntensity" in mat) {
          mat.emissiveIntensity = 0.4 + Math.sin(t * 1.5 + i) * 0.2;
        }
      });
    }
  });

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* shaft frame */}
      <mesh position={[0, 0, -0.6]}>
        <boxGeometry args={[3.4, 4.4, 0.1]} />
        <meshStandardMaterial color="#0b0e14" roughness={0.9} metalness={0.2} />
      </mesh>

      {/* rails */}
      {[-1.5, 1.5].map((x) => (
        <mesh key={x} position={[x, 0, -0.3]}>
          <boxGeometry args={[0.06, 4.4, 0.06]} />
          <meshStandardMaterial color="#5c6472" roughness={0.3} metalness={0.8} />
        </mesh>
      ))}

      {/* cables */}
      <group ref={cables} position={[0, 2.1, -0.3]}>
        {[-0.5, -0.15, 0.15, 0.5].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 0.9, 8]} />
            <meshStandardMaterial
              color="#33d6ff"
              emissive="#33d6ff"
              emissiveIntensity={0.4}
              roughness={0.4}
            />
          </mesh>
        ))}
      </group>

      {/* cabin */}
      <mesh ref={cab} position={[0, -0.2, 0]}>
        <boxGeometry args={[1.7, 1.9, 1.4]} />
        <meshPhysicalMaterial
          color="#111827"
          roughness={0.15}
          metalness={0.6}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* glass front */}
      <mesh position={[0, -0.2, 0.71]}>
        <planeGeometry args={[1.5, 1.7]} />
        <meshPhysicalMaterial
          color="#33d6ff"
          transparent
          opacity={0.12}
          roughness={0.05}
          metalness={0}
          transmission={0.9}
        />
      </mesh>

      {/* brass trim */}
      {[-0.86, 0.86].map((x) => (
        <mesh key={x} position={[x, -0.2, 0.71]}>
          <boxGeometry args={[0.04, 1.9, 0.04]} />
          <meshStandardMaterial color="#c9a227" roughness={0.25} metalness={0.9} />
        </mesh>
      ))}

      {/* floor indicator */}
      <mesh position={[0, 0.85, 0.72]}>
        <planeGeometry args={[0.3, 0.14]} />
        <meshStandardMaterial color="#050505" emissive="#33d6ff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 3]} intensity={40} color="#c9a227" />
      <pointLight position={[-3, 1, 2]} intensity={25} color="#33d6ff" />
      <directionalLight position={[0, 5, 5]} intensity={0.6} color="#f4f1e9" />
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [2.4, 0.6, 3.6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Lights />
          <Cabin />
          <fog attach="fog" args={["#050505", 5, 11]} />
        </Suspense>
      </Canvas>
    </div>
  );
}
