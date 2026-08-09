'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { readScrollVelocity, subscribeScrollVelocity } from '@/lib/scrollVelocity';

/**
 * Сцена главной: низкополигональная мельница в тёплом объёмном свете
 * и облако муки вокруг.
 *
 * Три источника движения, намеренно разной природы:
 *  1. базовое медленное вращение лопастей — «пекарня работает всегда»;
 *  2. добавка от скорости скролла (ScrollTrigger.getVelocity) — скролл
 *     физически раскручивает мельницу, а не просто листает блоки;
 *  3. наклон всей сцены за курсором ±5° — «вдох» камеры.
 */

const PALETTE = {
  crust: '#B87333',
  rye: '#6B4A2F',
  dough: '#E8DCC8',
  flour: '#F7F3EC',
  wheat: '#D9A441',
  char: '#241C16',
};

/* ------------------------------------------------------------------ */
/* Мука в воздухе                                                      */
/* ------------------------------------------------------------------ */

function FlourDust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.04 + Math.random() * 0.12;
    }
    return { positions, speeds };
  }, [count]);

  // Мягкая круглая точка вместо квадратного пикселя
  const sprite = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame((state, delta) => {
    const pts = ref.current;
    if (!pts) return;
    const arr = pts.geometry.attributes.position.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      // медленный подъём + боковой снос, как пыль в луче света
      arr[i3 + 1] += speeds[i] * delta;
      arr[i3] += Math.sin(t * 0.3 + i) * 0.0015;
      if (arr[i3 + 1] > 5) arr[i3 + 1] = -5;
    }
    pts.geometry.attributes.position.needsUpdate = true;
    pts.rotation.y = t * 0.015;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={sprite}
        size={0.055}
        sizeAttenuation
        transparent
        opacity={0.55}
        color={PALETTE.flour}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Мельница                                                            */
/* ------------------------------------------------------------------ */

function Blades({ segments }: { segments: number }) {
  const ref = useRef<THREE.Group>(null);
  const extra = useRef(0);

  useEffect(() => subscribeScrollVelocity(), []);

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;

    // скорость скролла в px/с → добавочная угловая скорость
    const v = readScrollVelocity();
    const target = THREE.MathUtils.clamp(Math.abs(v) / 900, 0, 9);
    extra.current += (target - extra.current) * Math.min(1, delta * 3);

    g.rotation.z += delta * (0.32 + extra.current);
  });

  return (
    <group ref={ref} position={[0, 0.95, 0.72]}>
      {[0, 1, 2, 3].map((i) => (
        <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}>
          {/* лонжерон */}
          <mesh position={[0.95, 0, 0]} castShadow>
            <boxGeometry args={[1.9, 0.07, 0.07]} />
            <meshStandardMaterial color={PALETTE.rye} roughness={0.75} metalness={0.05} />
          </mesh>
          {/* полотно крыла */}
          <mesh position={[1.05, 0.16, 0]} castShadow>
            <boxGeometry args={[1.5, 0.3, 0.03]} />
            <meshStandardMaterial
              color={PALETTE.dough}
              roughness={0.9}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
      {/* втулка */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.14, 0.14, 0.22, segments]} />
        <meshStandardMaterial color={PALETTE.char} roughness={0.6} />
      </mesh>
    </group>
  );
}

function Mill({ segments }: { segments: number }) {
  return (
    <group position={[0, -0.7, 0]}>
      {/* башня — слегка коническая, как на логотипе */}
      <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
        <cylinderGeometry args={[0.72, 1.08, 2.3, segments]} />
        <meshStandardMaterial color={PALETTE.dough} roughness={0.85} metalness={0} />
      </mesh>
      {/* основание-юбка */}
      <mesh receiveShadow position={[0, -0.44, 0]}>
        <cylinderGeometry args={[1.1, 1.26, 0.3, segments]} />
        <meshStandardMaterial color={PALETTE.rye} roughness={0.9} />
      </mesh>
      {/* крыша-конус */}
      <mesh castShadow position={[0, 2.22, 0]}>
        <coneGeometry args={[0.86, 0.86, segments]} />
        <meshStandardMaterial color={PALETTE.crust} roughness={0.7} metalness={0.08} />
      </mesh>
      {/* дверца */}
      <mesh position={[0, 0.1, 1.0]}>
        <boxGeometry args={[0.34, 0.62, 0.06]} />
        <meshStandardMaterial color={PALETTE.char} roughness={0.6} />
      </mesh>
      {/* окошко — единственная золотая деталь, «в пекарне горит свет» */}
      <mesh position={[0, 1.28, 0.82]}>
        <boxGeometry args={[0.22, 0.22, 0.06]} />
        <meshStandardMaterial
          color={PALETTE.wheat}
          emissive={PALETTE.wheat}
          emissiveIntensity={0.9}
          roughness={0.4}
        />
      </mesh>

      <Blades segments={segments} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Наклон сцены за курсором                                            */
/* ------------------------------------------------------------------ */

const MAX_TILT = THREE.MathUtils.degToRad(5);

function ParallaxRig({ children }: { children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const k = Math.min(1, delta * 2.4);
    g.rotation.y += (pointer.x * MAX_TILT - g.rotation.y) * k;
    g.rotation.x += (-pointer.y * MAX_TILT * 0.6 - g.rotation.x) * k;
  });

  return <group ref={ref}>{children}</group>;
}

/* ------------------------------------------------------------------ */
/* Canvas                                                              */
/* ------------------------------------------------------------------ */

export default function MillScene({ active = true }: { active?: boolean }) {
  const isMobile = useIsMobile();

  // Мобильный бюджет: втрое меньше частиц, грубее меши, dpr до 1.5
  const particles = isMobile ? 450 : 1300;
  const segments = isMobile ? 12 : 28;
  const dpr: [number, number] = isMobile ? [1, 1.5] : [1, 2];

  return (
    <Canvas
      dpr={dpr}
      // 'demand', а не 'never': never не даёт R3F выполнить первый resize,
      // и канвас навсегда остаётся 300×150. На demand кадр рисуется только
      // по необходимости (в том числе при ресайзе окна) — GPU так же свободен.
      frameloop={active ? 'always' : 'demand'}
      shadows={!isMobile}
      gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: true }}
      camera={{ position: [0, 0.4, 7.2], fov: 42 }}
      // сцена декоративная: смысл продублирован текстом рядом
      aria-hidden
    >
      <color attach="background" args={[PALETTE.flour]} />
      <fog attach="fog" args={[PALETTE.flour, 9, 18]} />

      {/* Утренний свет: низкое тёплое солнце сбоку + мягкая заливка */}
      <ambientLight intensity={0.75} color={PALETTE.flour} />
      <directionalLight
        position={[4.5, 5, 3]}
        intensity={2.1}
        color="#FFE0B2"
        castShadow={!isMobile}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-5, 2, -2]} intensity={0.5} color={PALETTE.crust} />
      {/* Заполняющий снизу — имитирует отражение от мучного пола.
          HDR-окружение из drei намеренно не берём: это сетевой запрос
          на сторонний CDN ради эффекта, который здесь дают три источника. */}
      <hemisphereLight args={[PALETTE.flour, PALETTE.rye, 0.6]} />

      <ParallaxRig>
        <Mill segments={segments} />
        <FlourDust count={particles} />
      </ParallaxRig>

      <AdaptiveDpr pixelated={false} />
    </Canvas>
  );
}
