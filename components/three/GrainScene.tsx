'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useMediaQuery';

/**
 * Тонкий 3D-акцент для /contacts: одно зерно, медленно вращающееся
 * в тёмном углу карточки. Ровно столько 3D, сколько уместно на
 * странице, где главное — телефон и адрес.
 *
 * Зерно = сфера, сжатая по двум осям, с продольной бороздкой.
 */

function Grain() {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += delta * 0.35;
    g.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.18;
  });

  return (
    <group ref={ref} scale={1.5}>
      <mesh scale={[0.62, 1, 0.62]}>
        <sphereGeometry args={[1, 40, 28]} />
        <meshStandardMaterial color="#D9A441" roughness={0.55} metalness={0.12} />
      </mesh>
      {/* бороздка */}
      <mesh position={[0, 0, 0.6]} scale={[0.07, 0.86, 0.12]}>
        <sphereGeometry args={[1, 20, 12]} />
        <meshStandardMaterial color="#6B4A2F" roughness={0.9} />
      </mesh>
      {/* хохолок */}
      <mesh position={[0, 1.02, 0]} scale={[0.1, 0.22, 0.1]}>
        <coneGeometry args={[1, 1.6, 8]} />
        <meshStandardMaterial color="#B87333" roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function GrainScene({ active = true }: { active?: boolean }) {
  const isMobile = useIsMobile();

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0, 5], fov: 38 }}
      aria-hidden
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[2, 3, 4]} intensity={2.4} color="#FFE6BC" />
      <directionalLight position={[-3, -1, -2]} intensity={0.5} color="#B87333" />
      <Grain />
    </Canvas>
  );
}
