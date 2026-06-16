import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Cylinder, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { random } from 'maath';

function Platform() {
  const platformRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (platformRef.current) {
      platformRef.current.rotation.y += delta * 0.5;
    }
    if (ringRef.current) {
      ringRef.current.rotation.y -= delta * 0.8;
      // Gentle pulsing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
      ringRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={[0, -2, 0]}>
      {/* Base cylinder */}
      <Cylinder ref={platformRef} args={[2.5, 3, 0.5, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#1e3a8a" // dark blue
          metalness={0.8}
          roughness={0.2}
          transparent
          opacity={0.8}
        />
      </Cylinder>

      {/* Inner glowing ring */}
      <Cylinder ref={ringRef} args={[2.2, 2.2, 0.6, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial
          color="#60a5fa" // light blue
          wireframe={true}
          transparent
          opacity={0.5}
        />
      </Cylinder>
    </group>
  );
}

function FloatingParticles() {
  const ref = useRef<THREE.Points>(null);
  const sphere = new Float32Array(random.inSphere(new Float32Array(500), { radius: 3.5 }) as Float32Array);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group position={[0, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#93c5fd"
          size={0.05}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
}

export default function RobotPlatform() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 2, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <FloatingParticles />
        
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2 + 0.1}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
