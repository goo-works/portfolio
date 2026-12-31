import { Title } from '@/components/Title/Title';
import mailIcon from '@/assets/icons/mail-icon.svg';
import gitIcon from '@/assets/icons/git-icon.svg';
import arrowIcon from '@/assets/icons/arrow-icon_black.svg';
import crystalImg from '@/assets/images/crystal.png';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useInView } from '@/hooks/useInView';

export function Contact() {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });  
  return (
    <div id="contact" className="mx-4 bg-bg-secondary dark:bg-[#162230] pt-14 pb-4 md:pb-8 md:pt-20 dark:border-[#26313D] overflow-hidden transition-colors rounded-xl duration-300" ref={targetRef}>
      <div className="w-full px-4 md:px-8 xl:px-12 relative flex flex-col md:flex-row items-start">
        
        <div className="w-full md:w-6/12 z-20">
          <Title
            size="M"
            title={"LET’S\nWORK\nTOGETHER."}
            text={"お仕事やオファーのご相談は\n下記メールにてご連絡ください。"}
            color="beige"
          />

          <div className="flex gap-6 md:gap-10 xl:gap-16 flex-col md:flex-row mt-8">
            
            <a 
              href="mailto:web.uchida0041@gmail.com" 
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-7 h-7 flex-shrink-0">
                <img 
                  src={mailIcon} 
                  alt="" 
                  className="w-full h-auto object-contain dark:invert dark:opacity-90 transition-all duration-300" 
                  draggable="false" 
                />
              </div>

              <div className="font-outfit text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-black dark:text-[#F5F5F3] group-hover:text-neutral-500 dark:group-hover:text-[#60a5fa] transition-colors duration-300">
                <p className="font-bold tracking-widest text-[10px] text-neutral-400 dark:text-[#A6ADB5] uppercase mb-0.5">EMAIL</p>
                <p className="font-medium tracking-wide">uchida.portfolio.contact@gmail.com</p>
              </div>

              <div className="w-4.5 h-4.5 flex-shrink-0 transform translate-x-0 opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all duration-300 ml-1">
                <img 
                  src={arrowIcon} 
                  alt="" 
                  className="w-full h-auto dark:invert transition-all duration-300" 
                  draggable="false" 
                />
              </div>
            </a>

            <a 
              href="https://github.com/goo-works/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 group cursor-pointer"
            >
              <div className="w-7 h-7 flex-shrink-0">
                <img 
                  src={gitIcon} 
                  alt="" 
                  className="w-full h-auto object-contain dark:invert dark:opacity-90 transition-all duration-300" 
                  draggable="false" 
                />
              </div>

              <div className="font-outfit text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-black dark:text-[#F5F5F3] group-hover:text-neutral-500 dark:group-hover:text-[#60a5fa] transition-colors duration-300">
                <p className="font-bold tracking-widest text-[10px] text-neutral-400 dark:text-[#A6ADB5] uppercase mb-0.5">GITHUB</p>
                <p className="font-medium tracking-wide">https://github.com/goo-works/</p>
              </div>

              <div className="w-4.5 h-4.5 flex-shrink-0 transform translate-x-0 opacity-70 group-hover:translate-x-1 group-hover:opacity-100 transition-all duration-300 ml-1">
                <img 
                  src={arrowIcon} 
                  alt="" 
                  className="w-full h-auto dark:invert transition-all duration-300" 
                  draggable="false" 
                />
              </div>
            </a>

          </div>
        </div>

        <div className="absolute bottom-[-40px] right-[-110px] xl:bottom-[-10px] xl:right-[-80px] md:static w-full md:w-6/12 flex justify-center z-10 mt-8 md:mt-0 pointer-events-none">
            <div className="w-6/12 md:w-8/12 h-auto">
              <VisibleItem
                isVisible={isVisible}
                speed={3}
                category="object"
                color="white"
              >
                  <img src={crystalImg} alt="鉱石" className="w-full h-auto object-contain max-h-[400px]" draggable="false" />
              </VisibleItem>
            </div>
        </div>
        
      </div>
    </div>
  );
}
