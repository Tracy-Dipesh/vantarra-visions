import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh, Group } from "three";

type Variant = "orb" | "torus" | "stack";

function GlassIco({ scale = 1 }: { scale?: number }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.15;
    ref.current.rotation.y += dt * 0.2;
  });
  return (
    <mesh ref={ref} scale={scale}>
      <icosahedronGeometry args={[1, 0]} />
      <MeshTransmissionMaterial
        thickness={0.6}
        roughness={0.05}
        transmission={1}
        ior={1.4}
        chromaticAberration={0.04}
        anisotropy={0.2}
        distortion={0.15}
        distortionScale={0.3}
        temporalDistortion={0.05}
        backside
      />
    </mesh>
  );
}

function ChromeTorus({ position = [0, 0, 0] as [number, number, number], scale = 1 }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.x += dt * 0.25;
    ref.current.rotation.z += dt * 0.1;
  });
  return (
    <mesh ref={ref} position={position} scale={scale}>
      <torusGeometry args={[0.75, 0.22, 64, 128]} />
      <meshStandardMaterial color="#e8ecf1" metalness={1} roughness={0.15} />
    </mesh>
  );
}

function Scene({ variant }: { variant: Variant }) {
  const group = useRef<Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y += (x * 0.4 - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (-y * 0.25 - group.current.rotation.x) * 0.05;
  });

  return (
    <group ref={group}>
      {variant === "orb" && (
        <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.8}>
          <GlassIco scale={1.6} />
        </Float>
      )}
      {variant === "torus" && (
        <>
          <Float speed={1.2} rotationIntensity={0.5} floatIntensity={0.7}>
            <ChromeTorus scale={1.6} />
          </Float>
          <Float speed={1.6} floatIntensity={1}>
            <GlassIco scale={0.7} />
          </Float>
        </>
      )}
      {variant === "stack" && (
        <>
          <Float speed={1.1} floatIntensity={0.9}>
            <GlassIco scale={1.2} />
          </Float>
          <Float speed={1.8} floatIntensity={1.2}>
            <ChromeTorus position={[1.6, 0.6, -0.4]} scale={0.55} />
          </Float>
          <Float speed={0.9} floatIntensity={1}>
            <mesh position={[-1.5, -0.5, 0.2]}>
              <sphereGeometry args={[0.35, 48, 48]} />
              <meshStandardMaterial color="#b8c2cc" metalness={1} roughness={0.1} />
            </mesh>
          </Float>
        </>
      )}
    </group>
  );
}

export default function GlassScene({ variant = "orb" }: { variant?: Variant }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 4.5], fov: 40 }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 3]} intensity={1.2} />
      <directionalLight position={[-3, -2, -2]} intensity={0.4} color="#a5b4fc" />
      <Scene variant={variant} />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.35} scale={8} blur={2.8} far={3} />
      <Environment preset="studio" />
    </Canvas>
  );
}
