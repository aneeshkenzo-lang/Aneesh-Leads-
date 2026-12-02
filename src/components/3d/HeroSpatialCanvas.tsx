import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function useScenePrefs() {
  const [prefs, setPrefs] = useState({ reduced: false, isMobile: false });
  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const update = () => setPrefs({ reduced: mqMotion.matches, isMobile: mqMobile.matches });
    update();
    mqMotion.addEventListener('change', update);
    mqMobile.addEventListener('change', update);
    return () => {
      mqMotion.removeEventListener('change', update);
      mqMobile.removeEventListener('change', update);
    };
  }, []);
  return prefs;
}

interface GlassPlaneSpec {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  speed: number;
  phase: number;
}

function FloatingGlassPlanes({ isMobile, reduced }: { isMobile: boolean; reduced: boolean }) {
  const specs: GlassPlaneSpec[] = useMemo(
    () => [
      { position: [-3.4, 1.3, -1.8], rotation: [0.18, 0.35, -0.06], scale: [1.9, 1.2, 0.04], speed: 0.35, phase: 0.2 },
      { position: [3.2, 1.1, -1.4], rotation: [-0.14, -0.42, 0.08], scale: [2.1, 1.3, 0.04], speed: 0.28, phase: 1.5 },
      { position: [-2.2, -1.4, -0.9], rotation: [-0.12, 0.24, 0.05], scale: [1.5, 0.95, 0.04], speed: 0.42, phase: 2.8 },
      { position: [2.6, -1.25, -1.6], rotation: [0.16, -0.28, -0.04], scale: [1.7, 1.05, 0.04], speed: 0.31, phase: 4.1 },
    ],
    []
  );

  const visible = isMobile ? specs.slice(0, 2) : specs;
  const refs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    visible.forEach((s, idx) => {
      const m = refs.current[idx];
      if (!m) return;
      m.position.y = s.position[1] + Math.sin(t * s.speed + s.phase) * 0.16;
      m.rotation.y = s.rotation[1] + Math.cos(t * 0.22 + s.phase) * 0.07;
      m.rotation.x = s.rotation[0] + Math.sin(t * 0.18 + s.phase) * 0.04;
      m.rotation.z += delta * 0.004 * (idx % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group>
      {visible.map((s, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            refs.current[idx] = el;
          }}
          position={s.position}
          rotation={s.rotation}
          scale={s.scale}
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshPhysicalMaterial
            color="#1E293B"
            emissive="#1D4ED8"
            emissiveIntensity={0.14}
            roughness={0.18}
            metalness={0.2}
            transparent
            opacity={0.32}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
}

function DepthParticles({ isMobile, reduced }: { isMobile: boolean; reduced: boolean }) {
  const count = isMobile ? 75 : 170;
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const blue = new THREE.Color('#3B82F6');
    const ice = new THREE.Color('#CBD5E1');
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1.5;
      const c = Math.random() > 0.38 ? ice : blue;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (reduced || !ref.current) return;
    ref.current.rotation.y += delta * 0.015;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.09;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.04 : 0.032}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SubtleCameraRig({ reduced }: { reduced: boolean }) {
  const { camera, pointer } = useThree();
  useFrame((state) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    const targetX = pointer.x * 0.24 + Math.sin(t * 0.18) * 0.1;
    const targetY = pointer.y * 0.14 + Math.cos(t * 0.15) * 0.06;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.03);
    camera.lookAt(0, 0, -1.4);
  });
  return null;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export const HeroSpatialCanvas: React.FC = () => {
  const { reduced, isMobile } = useScenePrefs();

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Subtle Architectural Radial Light */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[960px] max-w-[140vw] h-[520px] rounded-full blur-[130px] opacity-35"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(37,99,235,0.34) 0%, rgba(148,163,184,0.10) 48%, transparent 74%)',
        }}
      />

      <CanvasErrorBoundary>
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.8], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.65} color="#CBD5E1" />
          <pointLight position={[-4, 3, 3]} intensity={18} color="#3B82F6" distance={15} />
          <pointLight position={[4, -2, 3]} intensity={14} color="#E2E8F0" distance={15} />
          <SubtleCameraRig reduced={reduced} />
          <FloatingGlassPlanes isMobile={isMobile} reduced={reduced} />
          <DepthParticles isMobile={isMobile} reduced={reduced} />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#08090D] to-transparent" />
    </div>
  );
};
