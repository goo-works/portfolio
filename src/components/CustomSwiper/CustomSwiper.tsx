import { useState } from 'react';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import { Card } from '@/components/Card/Card';
import type { WorksContent } from '@/types/works';
import type { AboutContent } from '@/types/about';
import 'swiper/css';
import { Parallax } from 'swiper/modules'
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useInView } from '@/hooks/useInView';

type SwiperNavButtonsProps = {
  totalSlides: number;
}

function SwiperNavButtons({ totalSlides }: SwiperNavButtonsProps) { 
  const swiper = useSwiper();
  const snapsCount = swiper.snapGrid ? swiper.snapGrid.length : totalSlides;
  const currentSnapIndex = swiper.snapIndex || 0;
  
  const progressPercent = snapsCount > 1 
    ? (currentSnapIndex / (snapsCount - 1)) * 100 
    : 100;

  const arrowBaseClass = "relative inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-white dark:bg-[#162230] border border-black dark:border-[#26313D] rounded-full cursor-pointer transition-all duration-300 ease-in-out active:scale-95 group hover:bg-black dark:hover:bg-[#60a5fa] dark:hover:border-[#60a5fa]";

  return (
    <>
      <div className="font-outfit flex gap-4 md:gap-6 justify-end items-center mt-6 md:mt-8 pr-4 md:pr-8 xl:pr-12">
        <div className="relative w-24 md:w-32 h-[1px] bg-neutral-200 dark:bg-[#26313D] rounded-full overflow-hidden transition-colors">
          <div 
            className="absolute top-0 left-0 h-full bg-black dark:bg-[#F5F5F3] transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        
        <div className="flex items-center gap-2 md:gap-4 relative">
          <button 
            onClick={() => swiper.slidePrev()} 
            className={arrowBaseClass}
            aria-label="前へ"
          >
            <svg className="w-3 h-3 text-black dark:text-[#F5F5F3] group-hover:text-white dark:group-hover:text-[#101923] transition-colors duration-300 transform -translate-x-px" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={() => swiper.slideNext()} 
            className={arrowBaseClass}
            aria-label="次へ"
          >
            <svg className="w-3 h-3 text-black dark:text-[#F5F5F3] group-hover:text-white dark:group-hover:text-[#101923] transition-colors duration-300 transform translate-x-px" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      
      <p className="font-outfit text-right text-[10px] text-neutral-400 dark:text-[#A6ADB5] font-bold tracking-widest mt-3 pr-4 md:pr-8 xl:pr-12 uppercase transition-colors">
        TOTAL WORKS / {String(totalSlides).padStart(2, "0")}
      </p>
    </>
  );
}


type CustomSwiperProps = 

  | { type: 'A' | 'C'; items: WorksContent[] }
  | { type: 'B'; items: AboutContent[] };

export function CustomSwiper(props: CustomSwiperProps) {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });   
  const { type, items } = props;
  const isTypeA = type === "A";
  const isTypeB = type === "B"; 
  const pcSlides = isTypeA ? 2.8 : 1.3;
  const pcSpace = isTypeA ? 24 : 16;
  const spSlides = isTypeA ? 1.4 : 1.2; 
  const spSpace = 16;
  const beforeSpace = 24;
  const afterSpace = 24;
  const speed= 800

  const [, setActiveIndex] = useState<number>(0);

  return (
    <div className="w-full relative" ref={targetRef}>
      <Swiper
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex); 
        }}
        modules={[Parallax]}
        parallax={isTypeB} 
        speed={speed}
        slidesPerView={spSlides}
        spaceBetween={spSpace}
        slidesOffsetBefore={beforeSpace}
        slidesOffsetAfter={afterSpace}
        className="w-full !overflow-visible [&>.swiper-wrapper]:h-auto"
        breakpoints={{
          768: {
            slidesPerView: pcSlides,
            spaceBetween: pcSpace,
          },
        }}
      >

        {type === 'B'
          ? (items as AboutContent[]).slice(0, 8).map((item, index) => (
              <SwiperSlide key={item.id} className="h-auto">
                <VisibleItem
                  isVisible={isVisible}
                  speed={index}
                  category="object"
                  color="white"
                >
                  <Card type="B" item={item} />
                </VisibleItem>
              </SwiperSlide>
            ))
          : (items as WorksContent[]).slice(0, 8).map((item, index) => (
              <SwiperSlide key={item.id} className="h-auto">
                <VisibleItem
                  isVisible={isVisible}
                  speed={index}
                  category="object"
                  color="white"
                >
                <Card type={type} item={item} />
              </VisibleItem>
              </SwiperSlide>
            ))}


        {isTypeA && <SwiperNavButtons totalSlides={items.length} />}
      </Swiper>
    </div>
  );
}
