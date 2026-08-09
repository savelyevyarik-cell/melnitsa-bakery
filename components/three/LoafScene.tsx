'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useMediaQuery';

/**
 * Ржаная буханка для /about. Вращение привязано к прогрессу скролла
 * секции: пользователь буквально проворачивает хлеб, пока читает
 * про путь буханки.
 *
 * Форма собрана из сферы, сплющенной по Y и растянутой по X, —
 * получается подовый батон. Надрез — узкая тёмная вставка сверху.
 */

const PALETTE = {
  crustDark: '#6B4A2F',
  crust: '#B87333',
  crumb: '#E8DCC8',
  char: '#241C16',
};

function Loaf({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const current = useRef(0);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    // догоняем целевой угол — резкий скролл не дёргает модель
    current.current += (progressRef.current - current.current) * Math.min(1, delta * 3.5);
    g.rotation.y = current.current * Math.PI * 2;
    g.rotation.z = Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
  });

  return (
    <group ref={group} scale={1.25}>
      {/* тело буханки */}
      <mesh castShadow scale={[1.45, 0.82, 1]}>
        <sphereGeometry args={[1, 48, 32]} />
        <meshStandardMaterial color={PALETTE.crust} roughness={0.92} metalness={0} flatShading={false} />
      </mesh>
      {/* тёмная припечённая верхушка */}
      <mesh position={[0, 0.28, 0]} scale={[1.38, 0.62, 0.94]}>
        <sphereGeometry args={[1, 40, 24]} />
        <meshStandardMaterial color={PALETTE.crustDark} roughness={0.95} />
      </mesh>
      {/* надрезы */}
      {[-0.42, 0, 0.42].map((x) => (
        <mesh key={x} position={[x, 0.78, 0]} rotation={[0, 0, -0.35]}>
          <boxGeometry args={[0.1, 0.06, 0.9]} />
          <meshStandardMaterial color={PALETTE.crumb} roughness={0.9} />
        </mesh>
      ))}
      {/* мука сверху */}
      <mesh position={[0, 0.6, 0]} scale={[1.2, 0.34, 0.8]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial color={PALETTE.crumb} roughness={1} transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

export default function LoafScene({
  progressRef,
  active = true,
}: {
  progressRef: React.MutableRefObject<number>;
  active?: boolean;
}) {
  const isMobile = useIsMobile();
  const dpr: [number, number] = isMobile ? [1, 1.5] : [1, 2];

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? 'always' : 'demand'}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0, 1.1, 4.6], fov: 40 }}
      aria-hidden
    >
      <ambientLight intensity={0.8} color="#F7F3EC" />
      <directionalLight position={[3, 4, 2.5]} intensity={2.2} color="#FFE0B2" />
      <directionalLight position={[-3, 1, -2]} intensity={0.4} color={PALETTE.crust} />
      <hemisphereLight args={['#F7F3EC', PALETTE.crustDark, 0.5]} />
      <Loaf progressRef={progressRef} />
    </Canvas>
  );
}
