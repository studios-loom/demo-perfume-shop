import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import { Suspense, useEffect, useRef } from 'react';
import { Group, MathUtils } from 'three';
import { fragrances } from '../../content/fragrances';
import { FlaconModel } from '../hero/BottleScene';

type TrioItemProps = {
  id: string;
  index: number;
  isActive: boolean;
  spread: number;
  baseScale: number;
  reduced: boolean;
  onSelect: (index: number) => void;
};

function TrioBottle({ id, index, isActive, spread, baseScale, reduced, onSelect }: TrioItemProps) {
  const group = useRef<Group>(null);
  const spinOffset = useRef(0);
  const wasActive = useRef(isActive);

  useEffect(() => {
    if (isActive && !wasActive.current && !reduced) {
      spinOffset.current += Math.PI * 2;
    }
    wasActive.current = isActive;
  }, [isActive, reduced]);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    const step = Math.min(delta, 0.05);
    const targetX = (index - 1) * spread;
    const targetZ = isActive ? 0.42 : -0.32;
    const targetScale = baseScale * (isActive ? 1.06 : 0.84);
    const floatY = reduced ? 0 : Math.sin(clock.elapsedTime * 0.75 + index * 1.4) * 0.025;
    const targetY = (isActive ? 0.04 : -0.05) + floatY;
    const idleYaw = reduced ? 0 : Math.sin(clock.elapsedTime * 0.35 + index * 1.1) * 0.06;
    const targetRotY = spinOffset.current + idleYaw + (isActive ? pointer.x * 0.08 : 0);

    group.current.position.x = MathUtils.damp(group.current.position.x, targetX, 6, step);
    group.current.position.y = MathUtils.damp(group.current.position.y, targetY, 6, step);
    group.current.position.z = MathUtils.damp(group.current.position.z, targetZ, 6, step);
    const nextScale = MathUtils.damp(group.current.scale.x, targetScale, 6, step);
    group.current.scale.setScalar(nextScale);
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, targetRotY, 5, step);
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, isActive && !reduced ? pointer.y * 0.03 : 0, 5, step);
  });

  return (
    <group
      ref={group}
      position={[(index - 1) * spread, isActive ? 0.04 : -0.05, isActive ? 0.42 : -0.32]}
      scale={baseScale * (isActive ? 1.06 : 0.84)}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(index);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
    >
      <FlaconModel edition={id} />
    </group>
  );
}

function TrioStage({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  const { viewport } = useThree();
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const spread = Math.min(1.25, Math.max(0.74, viewport.width * 0.27));
  const baseScale = Math.min(0.95, Math.max(0.68, viewport.width / 4.2));

  useEffect(() => () => {
    document.body.style.cursor = '';
  }, []);

  return (
    <>
      <ambientLight intensity={0.75} />
      <spotLight position={[-3.5, 4, 4]} intensity={42} angle={0.55} penumbra={1} color="#fff3dc" />
      <spotLight position={[3.5, 2.5, 3]} intensity={35} angle={0.55} penumbra={1} color="#e6cfa4" />
      <Environment preset="studio" />
      {fragrances.map((fragrance, i) => (
        <TrioBottle
          key={fragrance.id}
          id={fragrance.id}
          index={i}
          isActive={active === i}
          spread={spread}
          baseScale={baseScale}
          reduced={reduced}
          onSelect={onSelect}
        />
      ))}
      <ContactShadows position={[0, -1.28, 0]} opacity={0.34} scale={5.5} blur={2.4} far={3} />
    </>
  );
}

export function CollectionBottles({ active, onSelect }: { active: number; onSelect: (index: number) => void }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.12, 6.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      fallback={<div className="hero-webgl-fallback">ÉLIXIR</div>}
    >
      <Suspense fallback={null}>
        <TrioStage active={active} onSelect={onSelect} />
      </Suspense>
    </Canvas>
  );
}
