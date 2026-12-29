import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '@/components/Logo/Logo.tsx';
import { useUI } from '@/context/UIContext';

type HeaderNavContent = {
  id: number;
  name: string;
  path: string;
}

const navList: HeaderNavContent[] = [
  { id: 1, name: "WORKS", path: "/#works" },
  { id: 2, name: "ABOUT ME", path: "/#about" },
  { id: 3, name: "BLOG", path: "/#blog" },
  { id: 4, name: "CONTACT", path: "/#contact" }
];

type HeaderProps = {
  isLoaded?: boolean;
};

export function Header({ isLoaded = true }: HeaderProps) {
  const [flagToggle, setFlagToggle] = useState<boolean>(false);
  const [navToggle, setNavToggle] = useState<boolean>(false);
  const { isDarkMode, setIsDarkMode } = useUI()

  const handleToggle = () => {
    if (!flagToggle) {
      setFlagToggle(true);
    } else {
      setNavToggle(false);
    }
  };

  useEffect(() => {
    const root = document.documentElement;

    root.setAttribute(
      "data-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  useEffect(() => {

    let timer: ReturnType<typeof setTimeout> | undefined;

    if (flagToggle && !navToggle) {
      timer = setTimeout(() => {
        setNavToggle(true);
      }, 50);
    } else if (!flagToggle && navToggle) {
      setNavToggle(false);
    }

    return () => clearTimeout(timer);
  }, [flagToggle]);

  useEffect(() => {

    let timer: ReturnType<typeof setTimeout> | undefined;

    if (!navToggle && flagToggle) {
      timer = setTimeout(() => {
        setFlagToggle(false);
      }, 500);
    }

    if (navToggle) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => clearTimeout(timer);
  }, [navToggle]);

  return (
    <>
      <header className="w-full bg-transparent">
        <div className={`w-full flex items-center justify-between py-6 xl:py-8 transition-opacity ease-in-out duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>

          <Logo />

          <div className='flex items-center gap-0 sm:gap-20 pr-20 xs:pr-10'>


            <div className="toggleSection">
              <label className="toggleSwitch">
                <input
                  type="checkbox"
                  checked={isDarkMode}
                  onChange={(e) => setIsDarkMode(e.target.checked)}
                />
                <span className="toggleSlider round">
                  <div className="toggleKnob">
                    <div className="iconWrapper sunIcon">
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
                    </div>

                    <div className="iconWrapper moonIcon">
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

                    </div>
                  </div>
                </span>
              </label>
            </div>

            <div className="flex items-center gap-20">
              <nav className="font-outfit font-bold tracking-wider">
               <ul className="hidden md:flex md:gap-8 lg:gap-20 md:text-[clamp(12px,1.5vw,14px)] lg:text-[clamp(14px,1.094vw,16px)]">
                  {navList.map((nav) => (
                    <li key={nav.id}>
                      <Link 
                        to={nav.path} 
                        className="relative cursor-pointer py-1 hover:text-black transition-colors duration-300 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-green after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 hover:text-green"
                      >
                        {nav.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {!navToggle ? (
                <button 
                  className="fixed top-10 right-10 md:top-13 md:right-10 xl:top-12 xl:right-12 bg-black dark:bg-white flex flex-col items-center justify-center gap-[3px] rounded-full cursor-pointer w-10 h-10 z-50 border-none shadow-none" 
                  onClick={(e) => { e.stopPropagation(); handleToggle(); }}
                >
                  {[...Array(3)].map((_, index) => (
                    <span key={index} className="bg-white dark:bg-black w-3 h-[2px] rounded-full" />
                  ))}
                </button>
              ) : (
                <button 
                  className="fixed top-10 right-10 md:top-13 md:right-10 xl:top-12 xl:right-12 bg-black dark:bg-white flex flex-col items-center justify-center rounded-full cursor-pointer w-10 h-10 z-50 border-none shadow-none" 
                  onClick={(e) => { e.stopPropagation(); handleToggle(); }}
                >
                  <span className="bg-white dark:bg-black w-3 h-[2px] rounded-full absolute rotate-45" />
                  <span className="bg-white dark:bg-black w-3 h-[2px] rounded-full absolute -rotate-45" />
                </button>
              )}
            </div>


          </div>
          

        </div>
      </header>

      {flagToggle && (
        <>
          <div className="fixed inset-0 w-full h-full z-40 bg-transparent">
            <div className="w-full p-10 pl-8  xl:p-12 xl:pl-14">
              <div className={`w-full flex items-center justify-between duration-400 z-40 ${navToggle ? "opacity-100" : "opacity-0" }`}>
                <Logo />
                <div className="flex items-center">
                  <nav className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-outfit font-bold tracking-wider">
                    <ul className="flex flex-col gap-2 text-lg">
                      {navList.map((nav) => (
                        <li 
                          key={nav.id} 
                          onClick={() => handleToggle()} 
                          className="text-2xl xl:text-3xl hover:translate-x-1 transition-transform ease-in-out duration-200 mb-2"
                        >
                          <Link to={nav.path} className="cursor-pointer">{nav.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </div>
          <div className={`fixed top-16 right-6 md:right-10 xl:top-18 xl:right-14 w-5 h-5 bg-bg-secondary dark:bg-gray-800 rounded-full duration-700 transition-transform z-30 ${navToggle ? "scale-[18000%]" : "scale-0" } pointer-events-none`}></div>
        </>
      )}
    </>
  );
}
