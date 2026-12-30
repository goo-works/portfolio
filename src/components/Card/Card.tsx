import { Link } from 'react-router-dom';
import type { WorksContent } from '@/types/works';
import type { AboutContent } from '@/types/about';
import { useState } from 'react';

type CardProps = 

  | { type: 'A' | 'C'; item: WorksContent }
  | { type: 'B'; item: AboutContent };

export function Card(props: CardProps) {
  const [isError, setIsError] = useState<boolean>(false);
  const [isOpen, setIsOpen] = useState(false);

  if (props.type === 'B') {
    const { item } = props;
    const shouldShowImage = item.imageSrc && !isError;

    return (
      <div
        onClick={() => setIsOpen((prev) => !prev)}
        className={`group relative bg-neutral-900 aspect-[3/4] rounded-2xl overflow-hidden w-full transition-all duration-400 cursor-pointer select-none ${
          isOpen
            ? 'rounded-tl-[280px] rounded-tr-[280px] rounded-br-[280px] rounded-bl-2xl'
            : ""
        }`}
      >
        {shouldShowImage ? (
          <div className="w-full h-full scale-110">
            <img
              src={item.imageSrc}
              className="w-full h-full object-cover opacity-90"
              alt={item.title || ''}
              draggable="false"
              data-swiper-parallax="15%"
              onError={() => setIsError(true)}
            />
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[clamp(0.85rem,1vw,0.95rem)] font-semibold text-neutral-400 dark:text-[#A6ADB5] tracking-wider uppercase bg-neutral-800 dark:bg-[#162230]">
            No Image
          </div>
        )}

        <div
          className={`absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent transition-opacity duration-300 ${
            isOpen ? 'opacity-0' : 'opacity-80'
          }`}
        />

        <div
          className={`absolute inset-0 flex flex-col justify-end p-4 transition-opacity duration-300 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="space-y-3">
            {item.category && (
              <div className="flex flex-wrap gap-1.5">
                {item.category.slice(0, 3).map((cat, id) => (
                  <span
                    key={id}
                    className="text-[10px] font-bold tracking-wider text-white/80 bg-white/10 px-2 py-0.5 rounded backdrop-blur-sm"
                  >
                    #{cat}
                  </span>
                ))}
                {item.category.length > 3 && (
                  <span className="text-white/70 text-xs">・・・</span>
                )}
              </div>
            )}
            {item.title && (
              <h3 className="font-outfit text-lg md:text-xl font-black text-white tracking-tight leading-snug">
                {item.title}
              </h3>
            )}
          </div>
        </div>

        <div
          className={`absolute inset-0 z-10 flex flex-col justify-center items-center text-center p-6 bg-neutral-950/55 backdrop-blur-md transition-all duration-300 ${
            isOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          }`}
        >
          {item.title && (
            <h4 className="font-outfit text-base md:text-lg font-bold text-white mb-3 tracking-tight">
              {item.title}
            </h4>
          )}
          <p className="text-xs md:text-sm text-white/95 leading-relaxed whitespace-pre-line">
            {item.description || 'ここに説明テキストが入ります。'}
          </p>
          <span className="mt-4 text-[10px] font-outfit tracking-widest uppercase text-white/60">
            Tap to close
          </span>
        </div>
      </div>
    );
  }

  const { type, item } = props;
  const shouldShowImage = item.eyeCatch?.url && !isError;

  const getPath = () => {
    switch (item.linkType) {
      case 'normal': return 'works';
      case 'card': return 'works-card';
      default: return 'works';
    }
  };

  if (type === 'C') {
    return (
      <Link to={`/${getPath()}/${item.id}`} className="group block w-full">
        <div className="space-y-4">
          <div className="w-full aspect-[16/9] bg-neutral-50 dark:bg-[#162230] rounded-xl overflow-hidden border border-neutral-100/60 dark:border-[#26313D] relative transition-colors">
            {shouldShowImage ? (
              <img 
                src={item.eyeCatch?.url} 
                alt={item.title} 
                className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] transition-transform duration-500 ease-out" 
                draggable="false"
                onError={() => setIsError(true)} 
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[clamp(0.85rem,1vw,0.95rem)] font-semibold text-neutral-400 dark:text-[#A6ADB5] tracking-wider uppercase bg-bg-secondary dark:bg-[#162230]">
                No Image
              </div>
            )}
          </div>
          <div className="space-y-1 px-1">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-outfit text-base font-black text-black dark:text-[#F5F5F3] tracking-tight group-hover:text-neutral-500 dark:group-hover:text-[#60a5fa] transition-colors duration-300">
                {item.title}
              </h3>
              <svg className="w-3 h-3 text-neutral-400 dark:text-[#60a5fa] opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
            {item.subTitle && (
              <p className="text-[clamp(0.85rem,1vw,0.95rem)] font-medium text-neutral-400 dark:text-[#A6ADB5] truncate">
                {item.subTitle}
              </p>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/${getPath()}/${item.id}`} className="group block h-full w-full">
      <div className="flex flex-col h-full bg-white dark:bg-[#162230] rounded-2xl border border-neutral-200/80 dark:border-[#26313D] overflow-hidden transition-colors duration-300">
        
        <div className="w-full aspect-[16/9] bg-bg-secondary dark:bg-[#101923] overflow-hidden relative">
          {shouldShowImage ? (
            <img 
              src={item.eyeCatch?.url} 
              alt={item.title} 
              className="w-full h-full object-cover transform scale-100 group-hover:scale-[1.02] transition-transform duration-500 ease-out" 
              draggable="false"
              onError={() => setIsError(true)} 
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[clamp(0.85rem,1vw,0.95rem)] font-semibold text-neutral-400 dark:text-[#A6ADB5] tracking-wider uppercase">
              No Image
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between p-4 xl:p-8 min-h-[200px] md:min-h-[273px]">
          <div className="space-y-3">
            <h3 className="font-outfit text-base md:text-lg font-black text-black dark:text-[#F5F5F3] tracking-tight leading-snug group-hover:text-neutral-500 dark:group-hover:text-[#60a5fa] transition-colors duration-300">
              {item.title}
            </h3>
            {item.subTitle && (
              <p className="text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm text-neutral-400 dark:text-[#D1D5DB] font-medium line-clamp-2 leading-relaxed">
                {item.subTitle}
              </p>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-neutral-100/60 dark:border-[#26313D] flex items-end justify-between gap-4">
            <div className="flex flex-wrap gap-1.5 max-w-[85%] text-neutral-400 dark:text-[#A6ADB5]">
              {item.category?.slice(0, 3).map((cat, id) => {
                const text = typeof cat === 'object' && cat !== null ? cat.itemText : cat;
                return (
                  <span
                    key={id}
                    className="inline-flex items-center font-outfit px-2.5 py-1 bg-white dark:bg-[#101923] border border-neutral-200/60 dark:border-[#26313D] rounded-md text-neutral-500 dark:text-[#D1D5DB] tracking-wide text-xs font-semibold transition-colors"
                  >
                    #{text}
                  </span>
                );
              })}
              {item.category ? item.category.length > 3 && "..." : ""}
            </div>

            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-neutral-50 dark:bg-[#101923] border border-neutral-100 dark:border-[#26313D] text-neutral-400 dark:text-[#A6ADB5] transition-all duration-300 group-hover:bg-black dark:group-hover:bg-[#60a5fa] group-hover:text-white dark:group-hover:text-[#101923] group-hover:border-transparent">
              <svg className="w-2.5 h-2.5 transition-transform duration-300 transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </div>

      </div>
    </Link>
  );
}
