import { useUI } from '@/context/UIContext';
import { Link } from 'react-router-dom';
import arrowIconBlack from '@/assets/icons/arrow-icon_black.svg';
import arrowIconWhite from '@/assets/icons/arrow-icon.svg';

type ButtonProps = {
  text: string;
  link: string;
}

export function Button({ text, link }: ButtonProps) {
  const { isDarkMode } = useUI();

  return (
    <Link 
      to={link} 
      className="group inline-flex items-center justify-center gap-2"
    >
      <span className="font-outfit text-[clamp(0.85rem,1vw,0.95rem)] font-bold tracking-widest uppercase transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:text-green">
        {text}
      </span>

      <span className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-black dark:bg-white rounded-full transition-colors duration-300 ease-out group-hover:bg-green">
        {isDarkMode ? (
          <img 
            src={arrowIconBlack} 
            alt="矢印" 
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          />
        ) : (
          <img 
            src={arrowIconWhite} 
            alt="矢印" 
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          />
        )}
      </span>
    </Link>
  );
}
