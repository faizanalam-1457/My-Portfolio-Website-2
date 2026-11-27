'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Line } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import { Color, Group, Mesh, Vector3 } from 'three';

const orbitLayers = [
  { rotation: [0.6, 0.25, 0], radius: 1.62, color: '#b9a0ff', count: 7 },
  { rotation: [1.54, -0.48, 0.45], radius: 1.87, color: '#7af4d0', count: 9 },
  { rotation: [-0.55, 0.65, 0.35], radius: 2.1, color: '#79caff', count: 8 },
] as const;
const colors = ['#b58aff', '#65e5b7', '#80c7ff', '#ff94cf', '#ffca80', '#a9b9ff'];
type Pointer = { x: number; y: number };

function Orbit({ index, active, domain }: { index: number; active: boolean; domain: number }) {
  const g = useRef<Group>(null);
  const ring = orbitLayers[index];
  const points = useMemo(
    () =>
      Array.from({ length: 81 }, (_, i) => {
        const angle = (i / 80) * Math.PI * 2;
        return new Vector3(Math.cos(angle) * ring.radius, Math.sin(angle) * ring.radius, 0);
      }),
    [ring.radius],
  );
  useFrame((_, dt) => {
    if (g.current && active) g.current.rotation.z += dt * (index === 1 ? -0.12 : 0.08 + index * 0.035);
  });
  const focused = domain % 3 === index;
  return (
    <group rotation={[...ring.rotation]}>
      <group ref={g}>
        <Line
          points={points}
          color={focused ? colors[domain] : ring.color}
          transparent
          opacity={focused ? 0.73 : 0.34}
          lineWidth={1}
        />
        {Array.from({ length: ring.count }, (_, j) => {
          const theta = (j / ring.count) * Math.PI * 2;
          const size = 0.018 + (j % 4 === 0 ? 0.026 : 0);
          return (
            <mesh key={j} position={[Math.cos(theta) * ring.radius, Math.sin(theta) * ring.radius, 0]}>
              {index === 1 ? (
                <boxGeometry args={[size * 1.4, size * 2.2, size]} />
              ) : (
                <sphereGeometry args={[size, 10, 8]} />
              )}
              <meshBasicMaterial color={focused ? colors[domain] : ring.color} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
function Core({
  domain,
  active,
  pointer,
}: {
  domain: number;
  active: boolean;
  pointer: { current: Pointer };
}) {
  const group = useRef<Group>(null);
  const model = useRef<Mesh>(null);
  const tint = useMemo(() => new Color(colors[domain]), [domain]);
  useFrame(({ clock }, delta) => {
    if (!group.current || !active) return;
    const dt = Math.min(delta, 0.032);
    group.current.rotation.y += (pointer.current.x * 0.4 - group.current.rotation.y) * dt * 3.5;
    group.current.rotation.x += (-pointer.current.y * 0.34 - group.current.rotation.x) * dt * 3.5;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.67) * 0.09;
    if (model.current) {
      model.current.rotation.y += dt * 0.2;
      model.current.rotation.z += dt * 0.1;
    }
  });
  return (
    <group ref={group} scale={0.96}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[2, 4, 3]} color="#ede9ff" intensity={3.2} />
      <pointLight position={[-4, -1, 2]} color="#3272ff" intensity={32} />
      <pointLight position={[0, 2, -2]} color={tint} intensity={18} />
      <mesh ref={model} rotation={[0.3, 0.45, 0.08]}>
        {domain === 1 ? (
          <icosahedronGeometry args={[1.05, 1]} />
        ) : domain === 2 ? (
          <octahedronGeometry args={[1.12, 0]} />
        ) : domain === 3 ? (
          <dodecahedronGeometry args={[1.04, 0]} />
        ) : domain === 4 ? (
          <icosahedronGeometry args={[1.07, 0]} />
        ) : domain === 5 ? (
          <boxGeometry args={[1.45, 1.45, 1.45, 3, 3, 3]} />
        ) : (
          <torusKnotGeometry args={[0.67, 0.225, 144, 24, 2, 3]} />
        )}
        <meshStandardMaterial
          color={tint}
          emissive={tint}
          emissiveIntensity={0.12}
          metalness={0.54}
          roughness={0.27}
          flatShading={domain !== 0}
        />
        <Edges threshold={domain === 0 ? 20 : 12} color={colors[domain]} opacity={0.56} transparent />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.31, 1]} />
        <meshBasicMaterial color={tint} wireframe transparent opacity={0.115} />
      </mesh>
      {orbitLayers.map((_, index) => (
        <Orbit key={index} index={index} domain={domain} active={active} />
      ))}
    </group>
  );
}
export default function IntelligenceScene({
  domain,
  active,
  pointer,
  pixelRatio,
}: {
  domain: number;
  active: boolean;
  pointer: { current: Pointer };
  pixelRatio: number;
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.5], fov: 43 }}
      dpr={pixelRatio}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      frameloop={active ? 'always' : 'demand'}
      fallback={null}
    >
      <Core domain={domain} active={active} pointer={pointer} />
    </Canvas>
  );
}
