import { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import monsteraUrl from '@/assets/modeling/monstera.glb?url';

interface MonsteraModelProps {
  scale?: number;
  position?: [number, number, number];
  [key: string]: any;
}

export function MonsteraModel({ scale = 0.4, position = [0, -1.75, 0], ...props }: MonsteraModelProps) {
  const { scene } = useGLTF(monsteraUrl);
  const modelRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (modelRef.current) {
      const time = state.clock.getElapsedTime();
      modelRef.current.rotation.y = time * 0.1;
      modelRef.current.position.y = position[1] + Math.sin(time * 1.0) * 0.05;
    }
  });

  return (
    <primitive 
      ref={modelRef} 
      object={scene} 
      scale={scale} 
      position={position} 
      {...props} 
    />
  );
}

useGLTF.preload(monsteraUrl);
