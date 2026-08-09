import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

// Moon Texture URL (Standard publicly available texture)
const MOON_TEXTURE_URL = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg';
// A bump map gives it texture depth
const MOON_BUMP_URL = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/moon_1024.jpg'; 

const MoonMesh: React.FC = () => {
  const moonRef = useRef<THREE.Mesh>(null);
  const [colorMap, bumpMap] = useLoader(THREE.TextureLoader, [MOON_TEXTURE_URL, MOON_BUMP_URL]);

  useFrame(() => {
    if (moonRef.current) {
      moonRef.current.rotation.y += 0.001; // Slow rotation
    }
  });

  return (
    <mesh ref={moonRef} scale={2.5}>
      <sphereGeometry args={[1, 64, 64]} />
      {/* Increased light responsiveness and base color */}
      <meshStandardMaterial 
        map={colorMap} 
        bumpMap={bumpMap} 
        bumpScale={0.05}
        color="#ffffff"
        emissive="#111111"
        metalness={0.1}
        roughness={0.8}
      />
      {/* Markers for "Missions" */}
      <group rotation={[0.5, 0.5, 0]}>
         <mesh position={[1, 0, 0]}>
            <sphereGeometry args={[0.02, 16, 16]} />
            <meshBasicMaterial color="#ff0000" />
            <Html distanceFactor={10}>
              <div className="bg-black/80 text-white text-[8px] p-1 border border-white font-mono whitespace-nowrap">
                Chandrayaan 3 Landing
              </div>
            </Html>
         </mesh>
      </group>
    </mesh>
  );
};

export const Moon3D: React.FC = () => {
  return (
    <div className="w-full h-full relative bg-black rounded-xl overflow-hidden border-4 border-gray-700 shadow-2xl">
      <div className="absolute top-4 left-4 z-10 bg-black/50 p-2 rounded border border-gray-600 backdrop-blur-sm">
        <h2 className="text-white font-display text-sm tracking-wider">LUNAR SURVEY MODULE</h2>
        <p className="text-gray-400 text-xs font-mono">ORBITAL VIEW: ACTIVE</p>
      </div>
      
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <Suspense fallback={null}>
          {/* Significantly increased lighting intensity to ensure white moon */}
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 3, 5]} intensity={3} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4444ff" />
          
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <MoonMesh />
          <OrbitControls enablePan={false} minDistance={3.5} maxDistance={10} />
        </Suspense>
      </Canvas>
      
      {/* Loading overlay for suspense fallback */}
      <div className="absolute bottom-4 right-4 z-10">
         <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-green-500 font-mono text-xs">LIVE TELEMETRY</span>
         </div>
      </div>
    </div>
  );
};