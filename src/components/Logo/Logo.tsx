import { useUI } from '@/context/UIContext';
import { Link } from 'react-router-dom';
import logoWhite from '@/assets/images/logo_white.svg';
import logoBlack from '@/assets/images/logo.svg';

export function Logo() {
  const { isDarkMode } = useUI();

  return (
    <Link to="/" className="w-6/12 sm:w-[110px] md:[90px] lg:w-[110px] max-w-[200px] inline-block select-none">
      {isDarkMode ? (
        <img src={logoWhite} alt="GOO WORKS" draggable="false" className="w-full h-auto" />
      ) : (
        <img src={logoBlack} alt="GOO WORKS" draggable="false" className="w-full h-auto" />
      )}
    </Link>
  );
}
