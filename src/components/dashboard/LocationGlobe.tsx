import { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function RotatingGlobe() {
  const meshRef = useRef<THREE.Mesh>(null);
  const colorMap = useLoader(THREE.TextureLoader, 'https://unpkg.com/three-globe/example/img/earth-dark.jpg');

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x += delta * 0.05;
    }
  });

  return (
    <group>
      <Sphere ref={meshRef} args={[1, 64, 64]} scale={1.8}>
        <meshStandardMaterial
          map={colorMap}
          metalness={0.2}
          roughness={0.6}
        />
      </Sphere>
      {/* Decorative orbit rings */}
      <mesh rotation={[Math.PI / 2.5, 0, 0]} scale={2.2}>
        <ringGeometry args={[0.98, 1, 64]} />
        <meshBasicMaterial color="#6B7280" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, 0]} scale={2.2}>
        <ringGeometry args={[0.98, 1, 64]} />
        <meshBasicMaterial color="#9CA3AF" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function LocationGlobe() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} color="#ffffff" />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#9CA3AF" />
        <Suspense fallback={null}>
          <RotatingGlobe />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
