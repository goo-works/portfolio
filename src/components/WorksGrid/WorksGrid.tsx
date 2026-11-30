import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import type { WorksContent } from '@/types/works';

interface ModelProps {
  url: string;
}

function Model({ url }: ModelProps) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} scale={0.3} position={[0, -1.2, 0]} />;
}

interface WorksGridProps {
  items: WorksContent[];
}

export function WorksGrid({ items }: WorksGridProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="w-full bg-transparent">
      <div className="w-full">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {items.map((item) => {
            const hasImgError = imgErrors[item.id];
            const targetPath = item.eyeCatch?.url || "";
            const isGlb = typeof targetPath === 'string' && targetPath.endsWith('.glb');
            const shouldShowImage = targetPath && !isGlb && !hasImgError;

            return (
              <div 
                key={item.id} 
                className="w-full aspect-square relative flex flex-col justify-end items-start p-4 overflow-hidden bg-bg-secondary select-none"
              >
                {isGlb ? (
                  <div className="absolute inset-0 w-full h-full z-0">
                    <Suspense fallback={
                      <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-action-gold tracking-wider uppercase">
                        Loading 3D...
                      </div>
                    }>
                      <Canvas 
                        camera={{ position: [0, 0, 5.5], fov: 40 }} 
                        gl={{ alpha: true }}
                        className="w-full h-full"
                      >
                        <ambientLight intensity={2} />
                        <spotLight
                          castShadow
                          position={[-4, 6, 4]} 
                          intensity={500}          
                          angle={Math.PI / 2}        
                          penumbra={0.6}            
                          distance={15}             
                          decay={2}                  
                        />
                        <directionalLight position={[5, -3, -3]} intensity={0.5} />
                        
                        <Model url={targetPath} />
                        
                        <OrbitControls 
                          enableZoom={false} 
                          enablePan={false}
                          minPolarAngle={Math.PI / 3}
                          maxPolarAngle={Math.PI / 2}
                        />
                      </Canvas>
                    </Suspense>
                  </div>
                ) : shouldShowImage ? (
                  <img 
                    src={targetPath} 
                    className="absolute inset-0 w-full h-full object-cover z-0" 
                    alt={item.title || ""} 
                    draggable="false"
                    onError={() => handleImageError(item.id)} 
                  />
                ) : (
                  <div className="absolute inset-0 w-full h-full flex items-center justify-center text-xs font-semibold text-action-gold tracking-wider uppercase bg-bg-secondary z-0">
                    No Image
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-neutral-950/20 to-transparent pointer-events-none z-10" />

                <div className="relative z-20 w-full">
                  <h3 className="font-outfit text-base md:text-lg font-black text-white tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  {isGlb && (
                    <p className="font-outfit text-[9px] text-white font-bold tracking-widest mt-0.5 uppercase">
                      3D VIEWPORT
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}