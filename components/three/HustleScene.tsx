"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

// The Side Hustles hero scene — a floating "workspace" of orbiting product
// glyphs over a drifting particle field.
//
// This is the ONLY WebGL context on the page. Every other 3D effect in
// components/hustles is a CSS transform (see components/ui/TiltCard.tsx), which
// is what keeps a 12-section page inside a 95+ Lighthouse budget. It carries the
// same three guards as HeroScene.tsx: reduced motion, mobile downscale, and an
// IntersectionObserver that parks the frameloop once the hero scrolls away.

function generateParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color("#7c3aed"),
    new THREE.Color("#3b82f6"),
    new THREE.Color("#22d3ee"),
    new THREE.Color("#34d399"),
  ];
  for (let i = 0; i < count; i++) {
    const r = 5 + Math.random() * 11;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.55;
    positions[i * 3 + 2] = r * Math.cos(phi) - 5;
    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  return { positions, colors };
}

function Particles({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const { positions, colors } = useMemo(() => generateParticles(count), [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.025;
    const { x, y } = state.pointer;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, y * 0.12, 0.05);
    ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, x * 0.08, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Product/venture words rather than currency symbols — the page deliberately
// makes no claim about revenue amounts.
const GLYPHS: { label: string; pos: [number, number, number]; color: string }[] = [
  { label: "SaaS", pos: [-4.8, 1.9, -2], color: "#a78bfa" },
  { label: "Freelance", pos: [4.7, 2.2, -3], color: "#f59e0b" },
  { label: "Consulting", pos: [-5.4, -1.7, -1.5], color: "#0ea5e9" },
  { label: "Products", pos: [5.1, -1.4, -2], color: "#34d399" },
  { label: "Automation", pos: [-3.1, 3.3, -4], color: "#3b82f6" },
  { label: "Cloud", pos: [3.6, -3, -1.5], color: "#22d3ee" },
  { label: "AI", pos: [0.2, 3.7, -5], color: "#f472b6" },
  { label: "Scale", pos: [-1.9, -3.2, -2.5], color: "#e879f9" },
];

function FloatingGlyphs() {
  return (
    <>
      {GLYPHS.map((g) => (
        <Float key={g.label} speed={1.5} rotationIntensity={0.25} floatIntensity={1.5}>
          <Text
            position={g.pos}
            fontSize={0.32}
            color={g.color}
            anchorX="center"
            anchorY="middle"
            fillOpacity={0.88}
          >
            {g.label}
          </Text>
        </Float>
      ))}
    </>
  );
}

// A slowly turning torus knot — reads as "compounding" without being literal.
function CoreShape() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.1;
    ref.current.rotation.y += delta * 0.14;
    ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.04);
  });
  return (
    <mesh ref={ref} position={[0, 0.1, -3.5]}>
      <torusKnotGeometry args={[1.9, 0.42, 128, 20]} />
      <meshStandardMaterial
        color="#7c3aed"
        emissive="#3b0a91"
        emissiveIntensity={0.4}
        wireframe
        transparent
        opacity={0.14}
      />
    </mesh>
  );
}

function MovingLights() {
  const l1 = useRef<THREE.PointLight>(null);
  const l2 = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    l1.current?.position.set(Math.sin(t * 0.35) * 6, 2.4, Math.cos(t * 0.35) * 4);
    l2.current?.position.set(Math.cos(t * 0.28) * -6, -2.2, Math.sin(t * 0.28) * 4);
  });
  return (
    <>
      <pointLight ref={l1} color="#7c3aed" intensity={28} distance={20} />
      <pointLight ref={l2} color="#22d3ee" intensity={22} distance={20} />
    </>
  );
}

function CameraRig() {
  useFrame((state) => {
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.7, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 0.45, 0.04);
    state.camera.lookAt(0, 0, -3);
  });
  return null;
}

export default function HustleScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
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
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // No canvas at all under reduced motion — not a paused one.
  if (!enabled) return null;

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <Canvas
        className="!absolute inset-0"
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, compact ? 1.25 : 1.5]}
        frameloop={visible ? "always" : "never"}
        gl={{ antialias: false, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.45} />
        <MovingLights />
        <Particles count={compact ? 500 : 1400} />
        <CoreShape />
        {!compact && <FloatingGlyphs />}
        <CameraRig />
      </Canvas>
    </div>
  );
}
