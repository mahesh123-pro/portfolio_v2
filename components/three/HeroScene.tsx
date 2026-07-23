"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

// Helper function to generate particle positions and colors outside of the render context.
function generateParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#7c3aed"),
    new THREE.Color("#3b82f6"),
    new THREE.Color("#22d3ee"),
    new THREE.Color("#a78bfa"),
  ];
  for (let i = 0; i < count; i++) {
    const r = 6 + Math.random() * 10;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = (r * Math.sin(phi) * Math.sin(theta)) * 0.6;
    positions[i * 3 + 2] = r * Math.cos(phi) - 4;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  return { positions, colors };
}

// Drifting particle field that leans toward the mouse.
function Particles({ count = 1600 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => generateParticles(count), [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    const { x, y } = state.pointer;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, y * 0.15, 0.05);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, x * 0.1, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Floating glowing tech labels orbiting the scene.
const TECHS: { label: string; pos: [number, number, number]; color: string }[] = [
  { label: "React", pos: [-4.5, 1.8, -2], color: "#22d3ee" },
  { label: "Next.js", pos: [4.6, 2.4, -3], color: "#a78bfa" },
  { label: "Node.js", pos: [-5.2, -1.6, -1], color: "#34d399" },
  { label: "AWS", pos: [5.2, -1.2, -2], color: "#f59e0b" },
  { label: "TypeScript", pos: [-3.2, 3.2, -4], color: "#3b82f6" },
  { label: "MongoDB", pos: [3.4, -2.8, -1.5], color: "#4ade80" },
  { label: "AI", pos: [0, 3.6, -5], color: "#f472b6" },
  { label: "Three.js", pos: [-1.8, -3, -2.5], color: "#e879f9" },
];

function FloatingTech() {
  return (
    <>
      {TECHS.map((t) => (
        <Float key={t.label} speed={1.6} rotationIntensity={0.3} floatIntensity={1.6}>
          <Text
            position={t.pos}
            fontSize={0.34}
            color={t.color}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0.9}
          >
            {t.label}
          </Text>
        </Float>
      ))}
    </>
  );
}

// Wireframe icosahedron as a subtle centerpiece behind the portrait.
function CoreShape() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.08;
    ref.current.rotation.y += delta * 0.12;
    const s = 1 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
    ref.current.scale.setScalar(s);
  });
  return (
    <mesh ref={ref} position={[0, 0.2, -3]}>
      <icosahedronGeometry args={[2.6, 1]} />
      {/* standard material so the orbiting point lights visibly sweep across it */}
      <meshStandardMaterial
        color="#7c3aed"
        emissive="#3b0a91"
        emissiveIntensity={0.35}
        wireframe
        transparent
        opacity={0.16}
      />
    </mesh>
  );
}

// Two point lights slowly orbiting for dynamic lighting.
function MovingLights() {
  const l1 = useRef<THREE.PointLight>(null);
  const l2 = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    l1.current?.position.set(Math.sin(t * 0.4) * 6, 2, Math.cos(t * 0.4) * 4);
    l2.current?.position.set(Math.cos(t * 0.3) * -6, -2, Math.sin(t * 0.3) * 4);
  });
  return (
    <>
      <pointLight ref={l1} color="#7c3aed" intensity={30} distance={20} />
      <pointLight ref={l2} color="#22d3ee" intensity={24} distance={20} />
    </>
  );
}

// Camera drifts gently toward the pointer (mouse parallax).
function CameraRig() {
  useFrame((state) => {
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.8, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 0.5, 0.04);
    state.camera.lookAt(0, 0, -3);
  });
  return null;
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  // Rendering only while the hero is on screen — otherwise this canvas burns
  // a full 60fps for the entire length of the page.
  const [visible, setVisible] = useState(true);
  // Phones get a lighter scene; the particle field dominates the frame cost.
  const [compact, setCompact] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEnabled(false);
      return;
    }
    setCompact(window.matchMedia("(max-width: 767px)").matches);

    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!enabled) return null;

  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        className="!absolute inset-0"
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, compact ? 1.25 : 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: false, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      >
        <ambientLight intensity={0.4} />
        <MovingLights />
        <Particles count={compact ? 600 : 1600} />
        <CoreShape />
        {!compact && <FloatingTech />}
        <CameraRig />
      </Canvas>
    </div>
  );
}
