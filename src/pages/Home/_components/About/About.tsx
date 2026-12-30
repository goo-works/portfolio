import { CustomSwiper } from '@/components/CustomSwiper/CustomSwiper';
import { Title } from '@/components/Title/Title';
import personImg from '@/assets/images/about/person-image.jpg';
import about05 from '@/assets/images/about/image05.jpg';
import about02 from '@/assets/images/about/image02.jpg';
import about06 from '@/assets/images/about/image06.jpg';
import about08 from '@/assets/images/about/image08.jpg';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useInView } from '@/hooks/useInView';

const mockDataB = [
  {
    id: "about-5",
    imageSrc: about05,
    title: "Macodes petola",
    category: ["Photography"],
    description: "趣味で育てているジュエルオーキッドの一種、マコデス・ペトラです。\nボトルテラリウムの中で湿度や環境を管理しながら、\n独特な葉の模様や日々の成長を楽しんでいます。"
  },
  {
    id: "about-8",
    imageSrc: about08,
    title: "Lepanthes tsubotae",
    category: ["Photography"],
    description: "趣味で栽培している、南米エクアドル原産の小型着生ランです。\n希少な原種ランを育てています。"
  },
  {
    id: "about-2",
    imageSrc: about02,
    title: "Scindapsus 'Green Diamond'",
    category: ["Photography"],
    description: "スキンダプサスの品種、グリーンダイヤモンドです。\n葉の質感や模様が美しいです。"
  },
  {
    id: "about-6",
    imageSrc: about06,
    title: "Amethyst",
    category: ["Photography"],
    description: "鉱物や天然石を集めることも好きです。"
  }
];

export function About() {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });
  
  return (
    <div id='about' className="w-full bg-transparent py-16 md:py-24 border-b border-neutral-200 dark:border-[#26313D]" ref={targetRef}>
      <div className="w-full flex flex-col lg:flex-row items-start gap-12 lg:gap-0">
        
        <div className="w-full px-4 md:px-8 xl:px-12 lg:w-6/12 lg:pr-8">
          <Title size="L" title={"ABOUT\nME."} />

          <div className="w-full flex flex-col sm:flex-row gap-8 mt-6 items-start">
            
              <VisibleItem
                isVisible={isVisible}
                speed={3}
                category="object"
                color="white"
              >
                <div className="w-60 sm:w-48 sm:w-5/12 flex flex-col items-start shrink-0">
                  <div className="w-full aspect-[184/226] rounded-xl overflow-hidden border border-neutral-100/60 bg-bg-secondary">
                    <img 
                      src={personImg} 
                      alt="UCHIDA NAOKI" 
                      draggable="false" 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <p className="font-outfit font-normal tracking-widest text-[clamp(0.85rem,1vw,0.95rem)] text-left pt-3 w-full text-black">
                    UCHIDA NAOKI
                  </p>
                </div>

            </VisibleItem>

            <div className="w-full sm:w-7/12 flex flex-col justify-between items-start text-black dark:text-white min-h-[180px] sm:min-h-[226px]">
              <VisibleItem
                isVisible={isVisible}
                speed={4}
                category="object"
                color="white"
              >
              <div className="space-y-4">
                <h3 className="font-noto font-black text-lg md:text-xl xl:text-2xl leading-snug tracking-tight">
                  デザインと技術を大切にする<br />
                  フロントエンドエンジニア
                </h3>
                <p className="font-noto text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-black dark:text-white font-normal leading-relaxed">
                  デザイン制作会社で5年間、コーダー・フロントエンドエンジニアとしてサイト制作に携わってきました。<br />
                  デザインの意図を細部まで忠実に再現することを大切にしています。<br />
                  現在はReactを中心に、デザインの良さと機能性を兼ね備えた、心地よいUI実装に取り組んでいます。
                </p>
              </div>

              </VisibleItem>

            </div>

          </div>
        </div>

        <div className="w-full lg:w-6/12 overflow-hidden mt-4 lg:mt-0">
          <CustomSwiper type="B" items={mockDataB} />  
        </div>

      </div>
    </div>
  );
}
