import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Header } from '@/components/Header/Header';
import { Button } from '@/components/Button/Button';
import { MonsteraModel } from '@/pages/Home/_components/MonsteraModel/MonsteraModel';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { PresentationControls } from "@react-three/drei";
import { useInView } from '@/hooks/useInView';

export type DeviceType = "sp" | "tab" | "pc";

export function MainVisual() {

  const { targetRef, isVisible } = useInView({ threshold: 0.1 });
  const [device, setDevice] = useState<DeviceType>("pc");
  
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
      return [0, -1.5, 0];
    case "tab":
      return [0, -1.5, 0];
    case "sp":
      return [1.4, -1.5, 0];
    default:
      return [0, -1.5, 0];
  }
};

  return (
    <div className="p-4" ref={targetRef}>
      <div className="relative w-full bg-bg-secondary dark:bg-gray-800 rounded-xl">

        <Header />

        <div className="inline-flex flex-col w-full md:flex-row gap-8 md:gap-0">
                    
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            
            <div className="w-full px-4 pb-8 xl:px-10 xl:pb-10 ">
              
              <VisibleItem isVisible={isVisible} speed={1} category="text" color="beige">

                <p className={`text-xs md:text-sm text-black dark:text-white tracking-wider uppercase`}>
                  心地よいデジタル体験を作る
                </p>

              </VisibleItem>
                            
                                          
                <h1
                  className={`font-bebas pt-4 tracking-tighter transition-opacity ease-in-out duration-500 delay-800 mt-0 w-full overflow-hidden
                    }`}
                >
                  <VisibleItem isVisible={isVisible} speed={2} category='text' color="beige">
                  <span className="text-black dark:text-white text-[31vw] md:text-[15vw] xl:text-[210px] block leading-[0.78] whitespace-nowrap pt-[2px]">
                    DESIGN
                  </span>
                  </VisibleItem>
                   <VisibleItem isVisible={isVisible} speed={3} category='text' color="beige">

                    <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                      MEETS
                    </span>
                   </VisibleItem>
                    <VisibleItem isVisible={isVisible} speed={4} category='text' color="beige">
                      <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                        FRONTEND
                      </span>
                    </VisibleItem>
                     <VisibleItem isVisible={isVisible} speed={5} category='text' color="beige">

                      <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                        ENGINEERING.
                      </span>
                     </VisibleItem>
                </h1>

               <VisibleItem isVisible={isVisible} speed={6} category='text' color="beige">
                <p className={`text-xs md:text-sm text-black dark:text-white font-normal leading-relaxed max-w-md mt-6 md:mt-8`}>
                  一つひとつのUIやアニメーション、余白にこだわり、<br />
                  ユーザーが自然に使える体験を大切にしています。
                </p>
               </VisibleItem>


            </div>

              <div className={`self-baseline static px-4 pt-6 md:pt-0 md:absolute md:self-auto bottom-8 right-8 z-10`}>
                <Button text="view my works" link="/#works"  />
              </div>

          </div>

          <div className="w-full aspect-auto md:w-[47%] sp:aspect-square">
              <VisibleItem isVisible={isVisible} speed={7} category='object' color="beige">
                <div className={`absolute bottom-0 right-0 w-full aspect-square shrink-0 h-auto bg-transparent md:static`}>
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
                    shadow-mapSize-width={2048}
                    shadow-mapSize-height={2048}
                    shadow-bias={-0.0001}
                  />
                  <directionalLight position={[5, -3, -3]} intensity={0.5} />
                      <group position={getDirectionalLightPosition()}>
                          <PresentationControls
                            global={false} // モデルを直接ドラッグした時だけ反応（画面全体にするなら true）
                            cursor={true}  // ホバー時に掴むカーソルにする
                            snap={false}   // 離した時に元の角度に戻すなら true
                            speed={1.5}    // 回転の感度
                            polar={[-Math.PI / 6, 0]}        // 上下の回転制限（元の minPolarAngle/maxPolarAngle 相当）
                            azimuth={[-Math.PI / 4, Math.PI / 4]} // 左右の回転制限（元の minAzimuthAngle/maxAzimuthAngle と同じ）
                          >
                            <MonsteraModel 
                              scale={device === "pc" ? 0.4 : 0.32} 
                              position={[0, 0, 0]} 
                            />
                          </PresentationControls>
                      </group>
                      
                </Canvas>
                </div>
              </VisibleItem>

          </div>

        </div>

      </div>
    </div>
  );
}
