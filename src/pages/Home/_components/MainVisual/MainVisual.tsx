import { useEffect, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Header } from '@/components/Header/Header';
import { Button } from '@/components/Button/Button';
import { MonsteraModel } from '@/pages/Home/_components/MonsteraModel/MonsteraModel';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { PresentationControls } from "@react-three/drei";
import { useInView } from '@/hooks/useInView';
import monsteraPcImg from '@/assets/modeling/placeholderImage/monstera-mv_pc.png';
import monsteraSpImg from '@/assets/modeling/placeholderImage/monstera-mv_sp.png';

export type DeviceType = "sp" | "tab" | "pc";

function ModelReadyNotifier({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onReady();
    }, 300); 
    return () => clearTimeout(timer);
  }, [onReady]);

  return null;
}

export function MainVisual() {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });
  const [device, setDevice] = useState<DeviceType>("pc");
  const [is3DReady, setIs3DReady] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setDevice("sp");
      } else if (width < 1024) {
        setDevice("tab");
      } else {
        setDevice("pc");
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getDirectionalLightPosition = (): [number, number, number] => {
    switch (device) {
      case "pc":
      case "tab":
        return [0, -1.5, 0];
      case "sp":
        return [1.4, -1.5, 0];
      default:
        return [0, -1.5, 0];
    }
  };

  const getScale = (): number => {
    switch (device) {
      case "pc":
      case "tab":
        return 0.4;
      case "sp":
        return 0.32;
      default:
        return 0.4;
    }
  };


  const placeholderSrc = device === "sp" ? monsteraSpImg : monsteraPcImg;


  return (
    <div className="p-4" ref={targetRef}>
      <div className="relative w-full bg-bg-secondary dark:bg-gray-800 rounded-xl">
        <Header />

        <div className="inline-flex flex-col w-full md:flex-row gap-8 md:gap-0">
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            <div className="w-full px-4 pb-8 xl:px-10 xl:pb-10 ">
              <VisibleItem isVisible={isVisible} speed={1} category="text" color="beige">
                <p className="text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-black dark:text-white tracking-wider uppercase">
                  心地よいデジタル体験を作る
                </p>
              </VisibleItem>

              <h1 className="font-bebas pt-4 tracking-tighter transition-opacity ease-in-out duration-500 delay-800 mt-0 w-full overflow-hidden">
                <VisibleItem isVisible={isVisible} speed={2} category="text" color="beige">
                  <span className="text-black dark:text-white text-[31vw] md:text-[15vw] xl:text-[210px] block leading-[0.78] whitespace-nowrap pt-[2px]">
                    DESIGN
                  </span>
                </VisibleItem>
                <VisibleItem isVisible={isVisible} speed={3} category="text" color="beige">
                  <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                    MEETS
                  </span>
                </VisibleItem>
                <VisibleItem isVisible={isVisible} speed={4} category="text" color="beige">
                  <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                    FRONTEND
                  </span>
                </VisibleItem>
                <VisibleItem isVisible={isVisible} speed={5} category="text" color="beige">
                  <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                    ENGINEERING.
                  </span>
                </VisibleItem>
              </h1>

              <VisibleItem isVisible={isVisible} speed={6} category="text" color="beige">
                <p className="text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-black dark:text-white font-normal leading-relaxed max-w-md mt-6 md:mt-8">
                  一つひとつのUIやアニメーション、余白にこだわり、<br />
                  ユーザーが自然に使える体験を大切にしています。
                </p>
              </VisibleItem>
            </div>

            <div className="self-baseline static px-4 pt-6 md:pt-0 md:absolute md:self-auto bottom-8 right-8 z-10">
              <Button text="view my works" link="/#works" />
            </div>
          </div>

          <div className="w-full aspect-auto md:w-[47%] sp:aspect-square">
            <VisibleItem isVisible={isVisible} speed={7} category="object" color="beige">
              <div className="absolute bottom-0 right-0 w-full aspect-square shrink-0 h-auto bg-transparent md:static">
                {/* ① 3D読み込み完了まで表示する静止画プレースホルダー */}
                <img
                  src={placeholderSrc}
                  alt="Monstera 3D Model"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                  style={{ WebkitTouchCallout: "none" }}
                  className={`absolute inset-0 w-full h-full object-contain pointer-events-none select-none transition-opacity duration-500 ${
                    is3DReady ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* ② 準備完了後にフェードインする3D Canvas */}
                <div
                  className={`w-full h-full transition-opacity duration-500 ${
                    is3DReady ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Canvas
                    shadows
                    camera={{ position: [0, 0, 5.5], fov: 40 }}
                    className="w-full h-full"
                  >
                    <ambientLight intensity={2} />
                    <spotLight
                      castShadow
                      position={[-4, 6, 4]}
                      intensity={device === "pc" ? 500 : 400}
                      angle={Math.PI / 2}
                      penumbra={0.6}
                      distance={15}
                      decay={2}
                      shadow-mapSize-width={device === "sp" ? 1024 : 2048}
                      shadow-mapSize-height={device === "sp" ? 1024 : 2048}
                      shadow-bias={-0.0001}
                    />
                    <directionalLight position={[5, -3, -3]} intensity={0.5} />
                    <group position={getDirectionalLightPosition()}>
                      <PresentationControls
                        global={false}
                        cursor={true}
                        snap={false}
                        speed={1.5}
                        polar={[-Math.PI / 6, 0]}
                        azimuth={[-Math.PI / 4, Math.PI / 4]}
                      >
                        <Suspense fallback={null}>
                          <MonsteraModel scale={getScale()} position={[0, 0, 0]} />
                          <ModelReadyNotifier onReady={() => setIs3DReady(true)} />
                        </Suspense>
                      </PresentationControls>
                    </group>
                  </Canvas>
                </div>
              </div>
            </VisibleItem>
          </div>
        </div>
      </div>
    </div>
  );
}
