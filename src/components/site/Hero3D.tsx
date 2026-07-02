import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, RoundedBox, Html } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";

function Laptop() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const { x, y } = state.pointer;
    ref.current.rotation.y = x * 0.35;
    ref.current.rotation.x = -y * 0.15 - 0.15;
  });
  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {/* Base */}
      <RoundedBox args={[3.2, 0.12, 2.1]} radius={0.06} smoothness={4} position={[0, -0.6, 0]}>
        <meshStandardMaterial color="#e5e7eb" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      {/* Screen */}
      <group position={[0, 0.05, -0.95]} rotation={[-0.15, 0, 0]}>
        <RoundedBox args={[3.2, 2.0, 0.08]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#111827" metalness={0.4} roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[3.02, 1.82]} />
          <meshBasicMaterial color="#FAFAFA" />
        </mesh>
        {/* Fake browser UI */}
        <group position={[0, 0, 0.052]}>
          <mesh position={[0, 0.78, 0]}>
            <planeGeometry args={[3.02, 0.26]} />
            <meshBasicMaterial color="#F5F5F4" />
          </mesh>
          <mesh position={[-1.4, 0.78, 0.001]}>
            <circleGeometry args={[0.04, 24]} />
            <meshBasicMaterial color="#EF4444" />
          </mesh>
          <mesh position={[-1.28, 0.78, 0.001]}>
            <circleGeometry args={[0.04, 24]} />
            <meshBasicMaterial color="#F59E0B" />
          </mesh>
          <mesh position={[-1.16, 0.78, 0.001]}>
            <circleGeometry args={[0.04, 24]} />
            <meshBasicMaterial color="#10B981" />
          </mesh>
          {/* Content blocks */}
          <mesh position={[-0.85, 0.3, 0]}>
            <planeGeometry args={[1.15, 0.7]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
          <mesh position={[0.55, 0.42, 0]}>
            <planeGeometry args={[1.5, 0.14]} />
            <meshBasicMaterial color="#111827" />
          </mesh>
          <mesh position={[0.4, 0.22, 0]}>
            <planeGeometry args={[1.2, 0.08]} />
            <meshBasicMaterial color="#6B7280" />
          </mesh>
          <mesh position={[0.4, 0.08, 0]}>
            <planeGeometry args={[1.35, 0.08]} />
            <meshBasicMaterial color="#6B7280" />
          </mesh>
          <mesh position={[-0.85, -0.42, 0]}>
            <planeGeometry args={[1.15, 0.32]} />
            <meshBasicMaterial color="#14B8A6" />
          </mesh>
          <mesh position={[0.55, -0.42, 0]}>
            <planeGeometry args={[1.5, 0.32]} />
            <meshBasicMaterial color="#E5E7EB" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Phone() {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group position={[2.1, -0.4, 1]} rotation={[0, -0.5, 0.15]}>
        <RoundedBox args={[0.8, 1.6, 0.08]} radius={0.12} smoothness={4}>
          <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.7, 1.5]} />
          <meshBasicMaterial color="#2563EB" />
        </mesh>
        <mesh position={[0, 0.35, 0.05]}>
          <planeGeometry args={[0.5, 0.5]} />
          <meshBasicMaterial color="#FAFAFA" />
        </mesh>
      </group>
    </Float>
  );
}

function CodeCard() {
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={[-2.3, 0.6, 0.8]} rotation={[0.05, 0.5, -0.08]}>
        <RoundedBox args={[1.6, 1.0, 0.06]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.5} />
        </RoundedBox>
        <group position={[0, 0, 0.032]}>
          <mesh position={[-0.55, 0.35, 0]}>
            <planeGeometry args={[0.4, 0.06]} />
            <meshBasicMaterial color="#14B8A6" />
          </mesh>
          <mesh position={[-0.3, 0.2, 0]}>
            <planeGeometry args={[0.8, 0.06]} />
            <meshBasicMaterial color="#6B7280" />
          </mesh>
          <mesh position={[-0.2, 0.05, 0]}>
            <planeGeometry args={[1.0, 0.06]} />
            <meshBasicMaterial color="#2563EB" />
          </mesh>
          <mesh position={[-0.35, -0.1, 0]}>
            <planeGeometry args={[0.7, 0.06]} />
            <meshBasicMaterial color="#111827" />
          </mesh>
          <mesh position={[-0.45, -0.25, 0]}>
            <planeGeometry args={[0.5, 0.06]} />
            <meshBasicMaterial color="#6B7280" />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function Chip({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  return (
    <Float speed={1.6} rotationIntensity={0.5} floatIntensity={0.4}>
      <group position={position}>
        <RoundedBox args={[0.9, 0.32, 0.08]} radius={0.16} smoothness={4}>
          <meshStandardMaterial color={color} metalness={0.2} roughness={0.5} />
        </RoundedBox>
        <Html center distanceFactor={6} style={{ pointerEvents: "none" }}>
          <span
            style={{
              color: "white",
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: 0.2,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        </Html>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#14B8A6" />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <Laptop />
      <Phone />
      <CodeCard />
      <Chip position={[-1.8, -1.2, 1.4]} color="#2563EB" label="React" />
      <Chip position={[2.0, 1.3, 0.4]} color="#14B8A6" label="TypeScript" />
      <Chip position={[0.2, 1.8, -0.2]} color="#111827" label="Next.js" />
    </>
  );
}

export function Hero3D() {
  return (
    <div className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]">
      {/* Soft animated background shapes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <div
          className="animate-float absolute -right-16 -top-10 h-72 w-72 rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, oklch(0.85 0.12 240 / 0.5), transparent 70%)" }}
        />
        <div
          className="animate-float absolute -bottom-16 -left-10 h-80 w-80 rounded-full opacity-60 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.88 0.1 190 / 0.55), transparent 70%)",
            animationDelay: "-3s",
          }}
        />
      </div>

      <Canvas
        camera={{ position: [0, 0.6, 6.2], fov: 40 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
