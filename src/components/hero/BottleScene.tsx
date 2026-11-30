import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, useGLTF } from '@react-three/drei';
import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Box3, Color, Group, Mesh, MeshPhysicalMaterial, Vector3, type Material } from 'three';
import { gsap } from '../../animation/gsap';
import { bottlePose } from './bottlePose';

export const editionColors = { nocturne: { liquid: '#553018', metal: '#b9a47d' }, solaris: { liquid: '#b77a2b', metal: '#d6b56d' }, velours: { liquid: '#682b35', metal: '#a88a65' } };
export const modelPaths: Record<string, string> = { nocturne: '/models/bottle-triangle.glb', solaris: '/models/bottle.glb', velours: '/models/bottle-three.glb' };

export function FlaconModel({ edition = 'nocturne' }: { edition?: string }) {
  const modelPath = modelPaths[edition] ?? modelPaths.nocturne;
  const model = useGLTF(modelPath, '/draco/');
  const content = useMemo(() => {
    const root = model.scene.clone(true);
    const bounds = new Box3().setFromObject(root);
    const size = bounds.getSize(new Vector3());
    const center = bounds.getCenter(new Vector3());
    const scale = 2.16 / Math.max(size.y, 0.001);
    root.scale.setScalar(scale);
    root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    root.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.castShadow = true; object.receiveShadow = true;
      const source = Array.isArray(object.material) ? object.material : [object.material];
      const cloned = source.map((original) => {
        const material = original.clone();
        const name = `${object.name} ${original.name}`.toLowerCase();
        if ((/glass|flacon|bottle|crystal/.test(name) || (material instanceof MeshPhysicalMaterial && material.transmission > 0)) && material instanceof MeshPhysicalMaterial) {
          material.transmission = Math.max(material.transmission, 0.88); material.ior = 1.5; material.thickness = 0.5; material.roughness = 0.05;
        }
        return material;
      });
      object.material = Array.isArray(object.material) ? cloned : cloned[0];
    });
    return root;
  }, [model.scene]);
  const initial = editionColors[edition as keyof typeof editionColors] ?? editionColors.nocturne;
  const tint = useRef({ liquid: new Color(initial.liquid), metal: new Color(initial.metal) });
  useEffect(() => {
    const chosen = editionColors[edition as keyof typeof editionColors] ?? editionColors.nocturne;
    gsap.to(tint.current.liquid, { r: new Color(chosen.liquid).r, g: new Color(chosen.liquid).g, b: new Color(chosen.liquid).b, duration: 1 });
    gsap.to(tint.current.metal, { r: new Color(chosen.metal).r, g: new Color(chosen.metal).g, b: new Color(chosen.metal).b, duration: 1 });
  }, [edition]);
  useFrame(() => {
    content.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      const name = `${object.name} ${object.material instanceof Array ? object.material.map((m: Material) => m.name).join(' ') : object.material.name}`.toLowerCase();
      const mats = Array.isArray(object.material) ? object.material : [object.material];
      if (/liquid|juice|fragrance|perfume|tube/.test(name)) mats.forEach((m) => { if ('color' in m) (m as MeshPhysicalMaterial).color.copy(tint.current.liquid); });
      if (/cap|neck|metal|gold/.test(name)) mats.forEach((m) => { if ('color' in m) (m as MeshPhysicalMaterial).color.copy(tint.current.metal); });
    });
  });
  useEffect(() => () => { content.traverse((object) => { if (object instanceof Mesh) { const mats = Array.isArray(object.material) ? object.material : [object.material]; mats.forEach((material) => material.dispose()); } }); }, [content]);
  return <primitive object={content} />;
}

export function Bottle({ edition = 'nocturne' }: { edition?: string }) {
  const group = useRef<Group>(null);
  useFrame(({ pointer, clock }) => {
    if (!group.current) return;
    group.current.rotation.y = bottlePose.rotation + Math.sin(clock.elapsedTime * 0.22) * 0.045 + pointer.x * 0.025;
    group.current.rotation.x = pointer.y * 0.018;
    group.current.position.set(bottlePose.x + pointer.x * 0.018, bottlePose.y + Math.sin(clock.elapsedTime * 0.6) * 0.018, bottlePose.z);
    group.current.scale.setScalar(bottlePose.scale);
  });
  return <group ref={group} position={[0, -0.12, 0]}><FlaconModel edition={edition} /></group>;
}
useGLTF.preload('/models/bottle.glb', '/draco/');
useGLTF.preload('/models/bottle-triangle.glb', '/draco/');
useGLTF.preload('/models/bottle-compressed.glb', '/draco/');
useGLTF.preload('/models/bottle-three.glb', '/draco/');

export function BottleScene({ edition = 'nocturne' }: { edition?: string }) {
  return <div className="persistent-bottle-stage" aria-hidden="true"><div className="persistent-bottle-viewport"><Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.1, 5.4], fov: 34 }} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} fallback={<div className="hero-webgl-fallback">ÉLIXIR</div>}>
    <Suspense fallback={null}><ambientLight intensity={0.5} /><spotLight position={[-3, 3, 3]} intensity={45} angle={0.5} penumbra={1} color={edition === 'velours' ? '#bd746c' : edition === 'solaris' ? '#f5d58a' : '#f3e3c4'} /><spotLight position={[3, 1, -2]} intensity={65} angle={0.42} penumbra={0.8} color={edition === 'velours' ? '#8f443d' : edition === 'solaris' ? '#e2b755' : '#c9a66b'} /><Environment preset="studio" /><Bottle edition={edition} /><ContactShadows position={[0, -1.55, 0]} opacity={0.5} scale={4} blur={2.5} far={3} /></Suspense>
  </Canvas></div></div>;
}
