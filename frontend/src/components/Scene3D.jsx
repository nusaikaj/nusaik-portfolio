import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Stars } from "@react-three/drei";

function RotatingCore() {
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.35;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.2} rotationIntensity={1.4} floatIntensity={1.4}>
        <mesh>
          <torusKnotGeometry args={[1.1, 0.28, 220, 32]} />
          <meshStandardMaterial
            color="#65d7ff"
            roughness={0.18}
            metalness={0.92}
            emissive="#1ea7ff"
            emissiveIntensity={0.75}
          />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.02, 24, 180]} />
        <meshBasicMaterial color="#8b5cf6" />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0.8, 0]}>
        <torusGeometry args={[2.6, 0.02, 24, 180]} />
        <meshBasicMaterial color="#00e5ff" />
      </mesh>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <color attach="background" args={["#050816"]} />
      <fog attach="fog" args={["#050816", 6, 18]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={2.2} color="#8b5cf6" />
      <pointLight position={[-3, -1, 2]} intensity={18} color="#14d8ff" />
      <pointLight position={[4, 1, -2]} intensity={12} color="#8b5cf6" />

      <Stars
        radius={60}
        depth={25}
        count={2500}
        factor={3}
        saturation={0}
        fade
        speed={1}
      />
      <Sparkles count={90} scale={[8, 6, 6]} size={2.8} speed={0.5} />

      <group position={[0, 0, 0]}>
        <RotatingCore />
      </group>
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="scene-shell" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 6], fov: 52 }}>
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
