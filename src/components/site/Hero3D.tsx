import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Environment,
  RoundedBox,
  ContactShadows,
  PresentationControls,
  Html,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Group } from "three";

/* ---------------- Laptop ---------------- */

function Screen() {
  return (
    <group position={[0, 0, 0.052]}>
      {/* Top bar */}
      <mesh position={[0, 0.86, 0]}>
        <planeGeometry args={[3.02, 0.22]} />
        <meshBasicMaterial color="#F5F5F4" />
      </mesh>
      {[["-1.36", "#EF4444"], ["-1.24", "#F59E0B"], ["-1.12", "#10B981"]].map(
        ([x, c]) => (
          <mesh key={x} position={[Number(x), 0.86, 0.001]}>
            <circleGeometry args={[0.035, 24]} />
            <meshBasicMaterial color={c} />
          </mesh>
        ),
      )}
      {/* URL pill */}
      <mesh position={[0.2, 0.86, 0.001]}>
        <planeGeometry args={[1.8, 0.11]} />
        <meshBasicMaterial color="#FFFFFF" />
      </mesh>

      {/* Sidebar */}
      <mesh position={[-1.28, -0.05, 0]}>
        <planeGeometry args={[0.46, 1.55]} />
        <meshBasicMaterial color="#FAFAFA" />
      </mesh>
      {[0.55, 0.35, 0.15, -0.05, -0.25].map((y) => (
        <mesh key={y} position={[-1.28, y, 0.001]}>
          <planeGeometry args={[0.32, 0.06]} />
          <meshBasicMaterial color="#E5E7EB" />
        </mesh>
      ))}
      <mesh position={[-1.28, 0.55, 0.002]}>
        <planeGeometry args={[0.32, 0.06]} />
        <meshBasicMaterial color="#2563EB" />
      </mesh>

      {/* Hero headline */}
      <mesh position={[0.15, 0.52, 0]}>
        <planeGeometry args={[1.8, 0.14]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
      <mesh position={[-0.05, 0.35, 0]}>
        <planeGeometry args={[1.4, 0.14]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
      <mesh position={[0.05, 0.15, 0]}>
        <planeGeometry args={[1.6, 0.06]} />
        <meshBasicMaterial color="#6B7280" />
      </mesh>
      <mesh position={[0.1, 0.05, 0]}>
        <planeGeometry args={[1.7, 0.06]} />
        <meshBasicMaterial color="#6B7280" />
      </mesh>

      {/* Buttons */}
      <mesh position={[-0.35, -0.15, 0]}>
        <planeGeometry args={[0.55, 0.15]} />
        <meshBasicMaterial color="#2563EB" />
      </mesh>
      <mesh position={[0.28, -0.15, 0]}>
        <planeGeometry args={[0.55, 0.15]} />
        <meshBasicMaterial color="#F5F5F4" />
      </mesh>

      {/* Metric cards */}
      <mesh position={[-0.32, -0.5, 0]}>
        <planeGeometry args={[0.7, 0.32]} />
        <meshBasicMaterial color="#F0FDFA" />
      </mesh>
      <mesh position={[-0.32, -0.44, 0.001]}>
        <planeGeometry args={[0.3, 0.05]} />
        <meshBasicMaterial color="#14B8A6" />
      </mesh>
      <mesh position={[-0.32, -0.55, 0.001]}>
        <planeGeometry args={[0.5, 0.09]} />
        <meshBasicMaterial color="#111827" />
      </mesh>

      <mesh position={[0.45, -0.5, 0]}>
        <planeGeometry args={[0.7, 0.32]} />
        <meshBasicMaterial color="#EFF6FF" />
      </mesh>
      <mesh position={[0.45, -0.44, 0.001]}>
        <planeGeometry args={[0.3, 0.05]} />
        <meshBasicMaterial color="#2563EB" />
      </mesh>
      <mesh position={[0.45, -0.55, 0.001]}>
        <planeGeometry args={[0.5, 0.09]} />
        <meshBasicMaterial color="#111827" />
      </mesh>
    </group>
  );
}

function Laptop() {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
  });
  return (
    <group ref={ref} position={[0, -0.2, 0]}>
      {/* Base (keyboard deck) */}
      <RoundedBox
        args={[3.4, 0.12, 2.2]}
        radius={0.05}
        smoothness={4}
        position={[0, -0.7, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#e8e8ea" metalness={0.7} roughness={0.28} />
      </RoundedBox>
      {/* Keyboard well */}
      <mesh position={[0, -0.638, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.0, 1.85]} />
        <meshStandardMaterial color="#1a1a1c" roughness={0.9} />
      </mesh>
      {/* Trackpad */}
      <mesh position={[0, -0.635, 0.65]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.2, 0.7]} />
        <meshStandardMaterial color="#d4d4d6" roughness={0.6} metalness={0.2} />
      </mesh>

      {/* Screen assembly (tilted back like an open laptop) */}
      <group position={[0, -0.63, -1.05]} rotation={[-0.08, 0, 0]}>
        <group position={[0, 1.0, 0]}>
          {/* Screen back */}
          <RoundedBox args={[3.4, 2.15, 0.08]} radius={0.05} smoothness={4} castShadow>
            <meshStandardMaterial color="#e8e8ea" metalness={0.7} roughness={0.28} />
          </RoundedBox>
          {/* Bezel */}
          <mesh position={[0, 0, 0.045]}>
            <planeGeometry args={[3.3, 2.05]} />
            <meshStandardMaterial color="#0a0a0c" roughness={0.6} />
          </mesh>
          {/* Screen content */}
          <mesh position={[0, 0, 0.048]}>
            <planeGeometry args={[3.02, 1.82]} />
            <meshBasicMaterial color="#FAFAFA" />
          </mesh>
          <Screen />
        </group>
      </group>
    </group>
  );
}

/* ---------------- Floating cards ---------------- */

function Phone() {
  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.55}>
      <group position={[2.4, -0.55, 1.1]} rotation={[0, -0.55, 0.12]}>
        {/* Frame */}
        <RoundedBox args={[0.85, 1.7, 0.09]} radius={0.14} smoothness={5} castShadow>
          <meshStandardMaterial color="#0a0a0c" metalness={0.6} roughness={0.4} />
        </RoundedBox>
        {/* Screen bg */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[0.76, 1.6]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        {/* Status bar */}
        <mesh position={[0, 0.7, 0.052]}>
          <planeGeometry args={[0.76, 0.1]} />
          <meshBasicMaterial color="#F5F5F4" />
        </mesh>
        {/* Notch */}
        <mesh position={[0, 0.76, 0.055]}>
          <planeGeometry args={[0.28, 0.06]} />
          <meshBasicMaterial color="#0a0a0c" />
        </mesh>
        {/* Hero block */}
        <mesh position={[0, 0.35, 0.052]}>
          <planeGeometry args={[0.66, 0.42]} />
          <meshBasicMaterial color="#2563EB" />
        </mesh>
        <mesh position={[-0.15, 0.4, 0.053]}>
          <planeGeometry args={[0.24, 0.05]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[-0.09, 0.32, 0.053]}>
          <planeGeometry args={[0.36, 0.05]} />
          <meshBasicMaterial color="#FFFFFF" />
        </mesh>
        {/* Cards */}
        {[0.02, -0.2, -0.42].map((y) => (
          <group key={y}>
            <mesh position={[0, y, 0.052]}>
              <planeGeometry args={[0.66, 0.16]} />
              <meshBasicMaterial color="#F5F5F4" />
            </mesh>
            <mesh position={[-0.22, y, 0.053]}>
              <planeGeometry args={[0.14, 0.1]} />
              <meshBasicMaterial color="#14B8A6" />
            </mesh>
            <mesh position={[-0.02, y + 0.02, 0.053]}>
              <planeGeometry args={[0.3, 0.04]} />
              <meshBasicMaterial color="#111827" />
            </mesh>
            <mesh position={[-0.06, y - 0.03, 0.053]}>
              <planeGeometry args={[0.22, 0.03]} />
              <meshBasicMaterial color="#6B7280" />
            </mesh>
          </group>
        ))}
        {/* Home indicator */}
        <mesh position={[0, -0.75, 0.053]}>
          <planeGeometry args={[0.22, 0.02]} />
          <meshBasicMaterial color="#111827" />
        </mesh>
      </group>
    </Float>
  );
}

function CodeCard() {
  return (
    <Float speed={1.1} rotationIntensity={0.28} floatIntensity={0.5}>
      <group position={[-2.55, 0.85, 0.9]} rotation={[0.06, 0.55, -0.09]}>
        <RoundedBox args={[1.7, 1.05, 0.06]} radius={0.07} smoothness={5} castShadow>
          <meshStandardMaterial color="#ffffff" metalness={0.05} roughness={0.55} />
        </RoundedBox>
        {/* Traffic lights */}
        <mesh position={[-0.72, 0.42, 0.032]}>
          <circleGeometry args={[0.028, 24]} />
          <meshBasicMaterial color="#EF4444" />
        </mesh>
        <mesh position={[-0.65, 0.42, 0.032]}>
          <circleGeometry args={[0.028, 24]} />
          <meshBasicMaterial color="#F59E0B" />
        </mesh>
        <mesh position={[-0.58, 0.42, 0.032]}>
          <circleGeometry args={[0.028, 24]} />
          <meshBasicMaterial color="#10B981" />
        </mesh>
        {/* Code lines */}
        {[
          { y: 0.24, w: 0.45, c: "#14B8A6" },
          { y: 0.12, w: 1.0, c: "#6B7280" },
          { y: 0.0, w: 1.2, c: "#2563EB" },
          { y: -0.12, w: 0.75, c: "#111827" },
          { y: -0.24, w: 0.9, c: "#6B7280" },
          { y: -0.36, w: 0.55, c: "#14B8A6" },
        ].map((r, i) => (
          <mesh key={i} position={[-0.7 + r.w / 2, r.y, 0.032]}>
            <planeGeometry args={[r.w, 0.045]} />
            <meshBasicMaterial color={r.c} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function Chip({
  position,
  color,
  label,
}: {
  position: [number, number, number];
  color: string;
  label: string;
}) {
  return (
    <Float speed={1.7} rotationIntensity={0.4} floatIntensity={0.35}>
      <group position={position}>
        <RoundedBox args={[0.95, 0.36, 0.09]} radius={0.16} smoothness={5} castShadow>
          <meshStandardMaterial color={color} metalness={0.25} roughness={0.45} />
        </RoundedBox>
        <Html center distanceFactor={5.5} style={{ pointerEvents: "none" }}>
          <span
            style={{
              color: "white",
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: 0.2,
              whiteSpace: "nowrap",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {label}
          </span>
        </Html>
      </group>
    </Float>
  );
}

/* ---------------- Scene ---------------- */

function Scene() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[6, 8, 6]}
        intensity={1.25}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-6, 3, -4]} intensity={0.4} color="#14B8A6" />
      <directionalLight position={[3, -2, 4]} intensity={0.3} color="#2563EB" />

      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>

      <PresentationControls
        global
        polar={[-0.15, 0.15]}
        azimuth={[-0.35, 0.35]}
        config={{ mass: 2, tension: 220, friction: 30 }}
        snap={{ mass: 3, tension: 200, friction: 40 }}
      >
        <group>
          <Laptop />
          <Phone />
          <CodeCard />
          <Chip position={[-1.7, -1.4, 1.6]} color="#2563EB" label="React" />
          <Chip position={[2.1, 1.6, 0.4]} color="#14B8A6" label="TypeScript" />
          <Chip position={[0.1, 2.0, -0.2]} color="#111827" label="Next.js" />
        </group>
      </PresentationControls>

      <ContactShadows
        position={[0, -1.35, 0]}
        opacity={0.35}
        scale={12}
        blur={2.6}
        far={4}
        color="#111827"
      />
    </>
  );
}

export function Hero3D() {
  return (
    <div className="relative h-[440px] w-full sm:h-[540px] lg:h-[620px]">
      {/* Soft background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <div
          className="animate-float absolute -right-16 -top-10 h-72 w-72 rounded-full opacity-70 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.86 0.13 240 / 0.55), transparent 70%)",
          }}
        />
        <div
          className="animate-float absolute -bottom-16 -left-10 h-80 w-80 rounded-full opacity-70 blur-3xl"
          style={{
            background: "radial-gradient(circle, oklch(0.89 0.11 190 / 0.55), transparent 70%)",
            animationDelay: "-3s",
          }}
        />
      </div>

      <Canvas
        camera={{ position: [0, 0.4, 6.4], fov: 38 }}
        dpr={[1, 2]}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>

      {/* Drag hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-[11px] text-muted-foreground backdrop-blur-sm">
        Drag to explore
      </div>
    </div>
  );
}
