import { Button } from '@/components/Button/Button';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useInView } from '@/hooks/useInView';

type TitleProps = {
  size?: "S" | "M" | "L";
  title: string;
  titleLanguage?: "EN" | "JN";
  text?: string;
  date?: boolean | null;
  buttonText?: string;
  link?: string;
  color?: "white" | "beige"
};

export function Title({ 
  size = "M", 
  title, 
  titleLanguage = "EN",
  text, 
  date = false ,
  buttonText,
  link,
  color
}: TitleProps) {

  const { targetRef, isVisible } = useInView({ threshold: 0.1 });

  const getTextSizeClass = () => {
    if (titleLanguage === "EN") {
      switch (size) {
        case "S":
          return "text-base md:text-xl lg:text-2xl";
        case "M":
          return "text-8xl md:text-7xl xl:text-[105px] leading-[0.85]";
        case "L":
          return "text-[8.4rem] md:text-8xl xl:text-[200px] leading-[0.8]";
      }
    } else {
      switch (size) {
        case "S":
          return "text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm lg:text-base font-bold leading-relaxed tracking-wider";
        case "M":
          return "text-xl sm:text-2xl md:text-3xl xl:text-[38px] font-black leading-snug tracking-tight";
        case "L":
          return "text-2xl sm:text-4xl md:text-5xl xl:text-[64px] font-black leading-tight tracking-tighter";
      }
    }
  };

  const fontClass = titleLanguage === "EN" ? "font-bebas text-black dark:text-white" : "font-noto text-black dark:text-white";

  return (
    <div className="w-full flex flex-col items-start" ref={targetRef}>

       <VisibleItem isVisible={isVisible} speed={1} category="text" color={color || "white"}>

        <h2 className={`w-full pt-4 whitespace-pre-wrap mb-4 md:mb-6 ${getTextSizeClass()} ${fontClass}`}>
          {title}
        </h2>

       </VisibleItem>

        <VisibleItem isVisible={isVisible} speed={2} category="text"  color={color || "white"}>

            {!date && text && (
              <p className="w-full font-noto text-[clamp(0.85rem,1vw,0.95rem)] sm:text-sm text-neutral-500 dark:text-white font-normal leading-relaxed whitespace-pre-wrap mb-6 md:mb-8 pl-1">
                {text}
              </p>
            )}

            {date && text && (
              <p className='font-noto text-[clamp(0.85rem,1vw,0.95rem)] sm:text-sm text-neutral-500 font-semibold dark:text-white '>
                {text}
              </p>
            )}

            {buttonText && link && (
              <div className="pt-2">
                <Button text={buttonText} link={link} />
              </div>
            )}

        </VisibleItem>

    </div>
  );
}
