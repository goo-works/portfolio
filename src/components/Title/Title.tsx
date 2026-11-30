import { Button } from '@/components/Button/Button';

type TitleProps = {
  Size?: "S" | "M" | "L";
  Title: string;
  TitleLanguage?: "EN" | "JN";
  Text?: string;
  date?: boolean | null;
  ButtonText?: string;
  Link?: string;
};

export function Title({ 
  Size = "M", 
  Title, 
  TitleLanguage = "EN",
  Text, 
  date = false ,
  ButtonText,
  Link
}: TitleProps) {

  const getTextSizeClass = () => {
    if (TitleLanguage === "EN") {
      switch (Size) {
        case "S":
          return "text-base md:text-xl lg:text-2xl";
        case "M":
          return "text-8xl md:text-7xl xl:text-[105px] leading-[0.85]";
        case "L":
          return "text-[8.4rem] md:text-8xl xl:text-[200px] leading-[0.8]";
      }
    } else {
      switch (Size) {
        case "S":
          return "text-xs md:text-sm lg:text-base font-bold leading-relaxed tracking-wider";
        case "M":
          return "text-xl sm:text-2xl md:text-3xl xl:text-[38px] font-black leading-snug tracking-tight";
        case "L":
          return "text-2xl sm:text-4xl md:text-5xl xl:text-[64px] font-black leading-tight tracking-tighter";
      }
    }
  };

  const fontClass = TitleLanguage === "EN" ? "font-bebas text-black dark:text-white" : "font-noto text-black dark:text-white";

  return (
    <div className="w-full flex flex-col items-start">
      <h2 className={`w-full pt-4 whitespace-pre-wrap mb-4 md:mb-6 ${getTextSizeClass()} ${fontClass}`}>
        {Title}
      </h2>

      {!date && Text && (
        <p className="w-full text-base text-black dark:text-white font-normal leading-relaxed whitespace-pre-wrap mb-6 md:mb-8 pl-1">
          {Text}
        </p>
      )}

      {date && Text && (
        <p className='text-xs font-semibold text-neutral-400'>
          {Text}
        </p>
      )}

      {ButtonText && Link && (
        <div className="pt-2">
          <Button text={ButtonText} link={Link} />
        </div>
      )}
    </div>
  );
}
