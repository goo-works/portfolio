import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo/Logo.tsx';
import { useUI } from '@/context/UIContext';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useInView } from '@/hooks/useInView';

type HeaderNavContent = {
  id: number;
  name: string;
  path: string;
};

const navList: HeaderNavContent[] = [
  { id: 1, name: 'WORKS', path: '/#works' },
  { id: 2, name: 'ABOUT ME', path: '/#about' },
  { id: 3, name: 'BLOG', path: '/#blog' },
  { id: 4, name: 'CONTACT', path: '/#contact' },
];

export function Header() {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });  
  const [flagToggle, setFlagToggle] = useState<boolean>(false);
  const [navToggle, setNavToggle] = useState<boolean>(false);
  const { isDarkMode, setIsDarkMode } = useUI();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleToggle = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (!flagToggle) {
      setFlagToggle(true);
      timerRef.current = setTimeout(() => {
        setNavToggle(true);
      }, 50);
    } else {
      setNavToggle(false);
      timerRef.current = setTimeout(() => {
        setFlagToggle(false);
      }, 500);
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  useEffect(() => {
    document.body.style.overflow = navToggle ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [navToggle]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <>
      <header className="w-full bg-transparent" ref={targetRef}>
        <div className="w-full flex justify-between px-4 xl:px-10 py-6 xl:py-8">
          <div className="relative z-50">
            <VisibleItem isVisible={isVisible} speed={1} category="object" color="beige">
              <Logo />
            </VisibleItem>
          </div>

          <VisibleItem isVisible={isVisible} speed={2} category="object" color="beige">
            <div className="flex items-center gap-6 sm:gap-12 pr-14 xl:pr-16">
              <div className="toggleSection">
                <label className="toggleSwitch">
                  <input
                    type="checkbox"
                    checked={isDarkMode}
                    onChange={(e) => setIsDarkMode(e.target.checked)}
                  />
                  <span className="toggleSlider round">
                    <span className="toggleKnob">
                      <span className="iconWrapper sunIcon">
                        <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="5" />
                          <line x1="12" y1="1" x2="12" y2="3" />
                          <line x1="12" y1="21" x2="12" y2="23" />
                          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                          <line x1="1" y1="12" x2="3" y2="12" />
                          <line x1="21" y1="12" x2="23" y2="12" />
                          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                      </span>
                      <span className="iconWrapper moonIcon">
                        <svg
                          className="icon"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </label>
              </div>

              <nav className="font-outfit font-bold tracking-wider">
                <ul className="hidden md:flex md:gap-8 lg:gap-16 md:text-[clamp(12px,1.5vw,14px)] lg:text-[clamp(14px,1.094vw,16px)]">
                  {navList.map((nav) => (
                    <li key={nav.id}>
                      <Link
                        to={nav.path}
                        className="relative cursor-pointer py-1 transition-colors duration-300 hover:text-green dark:text-white dark:hover:text-green after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-green after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
                      >
                        {nav.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </VisibleItem>
        </div>
      </header>

      <button
        type="button"
        aria-label={navToggle ? 'メニューを閉じる' : 'メニューを開く'}
        className="fixed top-10 right-10 xl:top-11 xl:right-13 bg-black dark:bg-white flex flex-col items-center justify-center gap-[3px] rounded-full cursor-pointer w-10 h-10 z-50 border-none shadow-none"
        onClick={(e) => {
          e.stopPropagation();
          handleToggle();
        }}
      >
        {!navToggle ? (
          [...Array(3)].map((_, index) => (
            <span key={index} className="bg-white dark:bg-black w-3 h-[2px] rounded-full" />
          ))
        ) : (
          <>
            <span className="bg-white dark:bg-black w-3 h-[2px] rounded-full absolute rotate-45" />
            <span className="bg-white dark:bg-black w-3 h-[2px] rounded-full absolute -rotate-45" />
          </>
        )}
      </button>

      {flagToggle && (
        <>
          <div
            className={`fixed inset-0 w-full h-full z-40 bg-transparent transition-opacity duration-300 ${
              navToggle ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <nav className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-outfit font-bold tracking-wider">
              <ul className="flex flex-col gap-4 text-center">
                {navList.map((nav) => (
                  <li
                    key={nav.id}
                    onClick={handleToggle}
                    className="text-2xl xl:text-3xl dark:text-white hover:translate-x-1 transition-transform ease-in-out duration-200"
                  >
                    <Link to={nav.path} className="cursor-pointer">
                      {nav.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div
            className={`fixed top-8 right-8 xl:top-10 xl:right-10 w-5 h-5 bg-bg-secondary dark:bg-gray-800 rounded-full duration-700 transition-transform z-30 pointer-events-none ${
              navToggle ? 'scale-[18000%]' : 'scale-0'
            }`}
          />
        </>
      )}
    </>
  );
}
