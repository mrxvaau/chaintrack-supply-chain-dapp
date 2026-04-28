import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line } from "@react-three/drei";
import { useMemo, useRef } from "react";

function Network() {
  const group = useRef();
  const nodes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => {
        const angle = (index / 16) * Math.PI * 2;
        const radius = index % 3 === 0 ? 2.6 : 1.7;
        return [Math.cos(angle) * radius, Math.sin(index * 1.3) * 0.8, Math.sin(angle) * radius];
      }),
    []
  );

  useFrame((state) => {
    group.current.rotation.y = state.clock.elapsedTime * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
  });

  return (
    <group ref={group}>
      {nodes.map((position, index) => (
        <Sphere key={index} args={[0.08 + (index % 4) * 0.018, 32, 32]} position={position}>
          <meshStandardMaterial color={index % 2 ? "#22d3ee" : "#8b5cf6"} emissive={index % 2 ? "#22d3ee" : "#8b5cf6"} emissiveIntensity={1.2} />
        </Sphere>
      ))}
      {nodes.slice(0, -1).map((position, index) => (
        <Line key={`${index}-line`} points={[position, nodes[index + 1]]} color={index % 2 ? "#38bdf8" : "#a78bfa"} lineWidth={1} transparent opacity={0.48} />
      ))}
      <mesh rotation={[0.8, 0.5, 0.2]}>
        <boxGeometry args={[1.1, 1.1, 1.1]} />
        <meshStandardMaterial color="#1d4ed8" emissive="#06b6d4" emissiveIntensity={0.22} roughness={0.25} metalness={0.4} wireframe />
      </mesh>
    </group>
  );
}

export default function BlockchainScene() {
  return (
    <div className="h-[360px] w-full sm:h-[460px] lg:h-[560px]">
      <Canvas camera={{ position: [0, 1.1, 6], fov: 50 }}>
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 4, 4]} intensity={5} color="#22d3ee" />
        <pointLight position={[-4, -2, 2]} intensity={3} color="#8b5cf6" />
        <Network />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} />
      </Canvas>
    </div>
  );
}
