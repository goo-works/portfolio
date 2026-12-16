import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Header } from '@/components/Header/Header';
import { Button } from '@/components/Button/Button';
import { MonsteraModel } from '@/pages/Home/_components/MonsteraModel/MonsteraModel';

type MainVisualProps = {
  isLoaded?: boolean;
};

export function MainVisual({ isLoaded = true }: MainVisualProps) {
  return (
    <div className="p-4">
      <div className="px-4 pb-8 xl:px-10 xl:pb-10 relative w-full bg-bg-secondary dark:bg-gray-800 rounded-xl">

        <Header isLoaded={isLoaded} />

        <div className="inline-flex flex-col w-full md:flex-row gap-8 md:gap-0">
                    
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            
            <div className="w-full">
              <p className={`text-xs md:text-sm text-black dark:text-white tracking-wider uppercase transition-opacity ease-in-out duration-500 delay-400 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                心地よいデジタル体験を作る
              </p>
                            
              <h1
                className={`font-bebas pt-4 tracking-tighter transition-opacity ease-in-out duration-500 delay-800 mt-0 w-full overflow-hidden ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <span className="text-black dark:text-white text-[31vw] md:text-[15vw] xl:text-[210px] block leading-[0.78] whitespace-nowrap">
                  DESIGN
                </span>
                <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                  MEETS
                </span>
                <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                  FRONTEND
                </span>
                <span className="text-black dark:text-white text-[18.8vw] md:text-[9.2vw] xl:text-[156px] block leading-[0.78] whitespace-nowrap">
                  ENGINEERING.
                </span>
              </h1>




              <p className={`text-xs md:text-sm text-black dark:text-white font-normal leading-relaxed max-w-md mt-6 md:mt-8 transition-opacity ease-in-out duration-500 delay-1200 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
                一つひとつのUIやアニメーション、余白にこだわり、<br />
                ユーザーが自然に使える体験を大切にしています。
              </p>
            </div>

            <div className={`self-baseline static pt-6 md:pt-0 md:absolute md:self-auto bottom-8 right-8 transition-opacity ease-in-out duration-500 delay-1200 ${isLoaded ? 'opacity-100' : 'opacity-0'} z-20`}>
              <Button text="view my works" link="/#works"  />
            </div>

          </div>

          <div className="w-full aspect-square md:w-[47%] md:aspect-auto">
            <div className={`absolute bottom-0 right-0 w-full aspect-square shrink-0 h-auto bg-transparent md:static duration-500 delay-1200 z-10 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
              <Canvas 
                shadows
                camera={{ position: [0, 0, 5.5], fov: 40 }}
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
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                  shadow-bias={-0.0001}
                />
                <directionalLight position={[5, -3, -3]} intensity={0.5} />
                
                <MonsteraModel scale={0.4} position={[0, -1.5, 0]} />

                <OrbitControls 
                  enableZoom={false} 
                  enablePan={false}  
                  minPolarAngle={Math.PI / 3} 
                  maxPolarAngle={Math.PI / 2} 
                  minAzimuthAngle={-Math.PI / 4} 
                  maxAzimuthAngle={Math.PI / 4}  
                />
              </Canvas>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
