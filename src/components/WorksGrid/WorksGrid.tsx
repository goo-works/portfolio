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

export interface GridWorkItem extends Omit<WorksContent, 'category'> {
  category?: string[] | any[];
  tools?: string[];
  projectType?: string[];
  file?: {
    url: string;
  };
  glbUrl?: string;
}

interface WorksGridProps {
  items: GridWorkItem[];
}

export function WorksGrid({ items }: WorksGridProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  if (!items || items.length === 0) {
    return (
      <div className="w-full py-12 text-center font-outfit text-xs font-bold text-neutral-400 dark:text-[#A6ADB5] tracking-widest uppercase">
        No Works Found.
      </div>
    );
  }

  return (
    <div className="w-full bg-transparent">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => {
          const hasImgError = imgErrors[item.id];
          // ★ 3Dのパス（glbUrl）があれば3D表示、なければ画像フィールド（file.url）を表示
          const glbPath = item.glbUrl?.trim() || '';
          const imagePath = item.file?.url || item.eyeCatch?.url || '';
          const isGlb = Boolean(glbPath);
          const shouldShowImage = Boolean(imagePath) && !isGlb && !hasImgError;

          const projectTypeLabel = Array.isArray(item.projectType)
            ? item.projectType[0]
            : item.projectType;
          const toolsList = Array.isArray(item.tools) ? item.tools : [];

          return (
            <div
              key={item.id}
              className="group flex flex-col rounded-2xl overflow-hidden bg-neutral-50/70 dark:bg-[#101923] border border-neutral-200/60 dark:border-[#26313D] transition-all duration-300 hover:border-neutral-300 dark:hover:border-[#3b4b5e]"
            >
              {/* 上部：メディアエリア（画像 or 3Dビューワー） */}
              <div className="w-full aspect-square relative overflow-hidden bg-neutral-100 dark:bg-[#0B1219] select-none">
                {isGlb ? (
                  <div className="absolute inset-0 w-full h-full z-0 cursor-grab active:cursor-grabbing">
                    <Suspense
                      fallback={
                        <div className="w-full h-full flex items-center justify-center font-outfit text-[11px] font-bold text-neutral-400 dark:text-[#A6ADB5] tracking-widest uppercase">
                          Loading 3D...
                        </div>
                      }
                    >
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

                        <Model url={glbPath} />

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
                    src={imagePath}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    alt={item.title || ''}
                    draggable="false"
                    onError={() => handleImageError(item.id)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-outfit text-xs font-bold text-neutral-400 dark:text-[#A6ADB5] tracking-widest uppercase">
                    No Image
                  </div>
                )}

                {/* 3Dビューワー操作のヒントバッジ（左上） */}
                {isGlb && (
                  <span className="absolute top-3 left-3 z-10 pointer-events-none font-outfit text-[9px] font-black px-2 py-0.5 rounded-md bg-black/60 text-white backdrop-blur-sm tracking-widest uppercase">
                    3D / DRAG
                  </span>
                )}

                {/* プロジェクトタイプバッジ（右上） */}
                {projectTypeLabel && (
                  <span className="absolute top-3 right-3 z-10 pointer-events-none font-outfit text-[9px] font-bold px-2 py-0.5 rounded-md bg-white/85 dark:bg-[#162230]/85 text-neutral-600 dark:text-[#D1D5DB] border border-neutral-200/50 dark:border-[#26313D] backdrop-blur-sm tracking-wider uppercase">
                    {projectTypeLabel}
                  </span>
                )}
              </div>

              {/* 下部：テキスト＆使用ソフト情報エリア */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-outfit text-sm md:text-base font-black text-neutral-900 dark:text-[#F5F5F3] tracking-tight leading-snug">
                    {item.title}
                  </h3>
                  {item.subTitle && (
                    <p className="mt-1.5 text-xs text-neutral-500 dark:text-[#A6ADB5] leading-relaxed line-clamp-2">
                      {item.subTitle}
                    </p>
                  )}
                </div>

                {/* 使用ソフト（tools）タグ */}
                {toolsList.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-2 border-t border-neutral-200/50 dark:border-[#26313D]/80">
                    {toolsList.map((tool, idx) => (
                      <span
                        key={idx}
                        className="font-outfit text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-[#162230] border border-neutral-200/60 dark:border-[#26313D] text-neutral-500 dark:text-[#D1D5DB] tracking-wide"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
