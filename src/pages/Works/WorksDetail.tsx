import { useParams, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { client } from '@/libs/microcms';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Loading } from '@/components/Loading/Loading';
import * as cheerio from 'cheerio';
import { useUI } from '@/context/UIContext';
import type { WorksContent } from '@/types/works';
import { WorksGrid } from '@/components/WorksGrid/WorksGrid';
import { Footer } from '@/components/Footer/Footer';
import CustomScrollArea from '@/components/CustomScrollArea/CustomScrollArea';

export const mockGridItems2: WorksContent[] = [
  {
    id: "grid-01",
    title: "MPL.",
    subTitle: "写真のフチと傾きで魅せる、どこか懐かしくも新しいポラロイド風のエディトリアル表現。",
    content: "",
    publishedAt: "2026-10-29T00:00:00.000Z",
    linkType: "img",
    eyeCatch: {
      url: "/src/assets/logo/MPL_logo.jpg"
    }
  },
];

export const mockGridItems: WorksContent[] = [
  {
    id: "grid-01",
    title: "MONSTERA AUREA",
    subTitle: "写真のフチと傾きで魅せる、どこか懐かしくも新しいポラロイド風のエディトリアル表現。",
    content: "",
    publishedAt: "2026-10-29T00:00:00.000Z",
    linkType: "blender",
    category: [
      { itemText: "Photography" },
      { itemText: "ArtDirection" }
    ],
    eyeCatch: {
      url: "/src/assets/modeling/monstera.glb"
    }
  },
  {
    id: "grid-02",
    title: "AROCASIA BLACK VELVET",
    subTitle: "Blenderでモデリングした立体的なワイヤーフレームをそのままビューポートに投影。",
    content: "",
    publishedAt: "2026-10-28T00:00:00.000Z",
    linkType: "blender",
    category: [
      { itemText: "Blender" },
      { itemText: "3D-Modeling" }
    ],
    eyeCatch: {
      url: "/src/assets/modeling/alocasia.glb"
    }
  },
];

export function WorksDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [work, setWork] = useState<WorksContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const { formatRelativeTime } = useUI();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!id) return;

    client.get({
      endpoint: 'works',
      contentId: id,     
    })
    .then((res: WorksContent) => {
      setWork(res);
    })
    .catch((err: unknown) => {
      console.error("実績内容取得エラー:", err);
    })
    .finally(() => {
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!work) {
    return (
      <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
        <div className="w-full">
          
          <div className="w-full px-4 md:px-8 xl:px-12">
            <Header isLoaded={isLoaded} />
          </div>

          <div className="w-full px-4 md:px-8 xl:px-12 py-12 md:py-48 flex flex-col items-start max-w-2xl">
            <Title 
              Size="M"
              Title={"404\nNOT FOUND."}
              Text="お探しの制作実績は、削除されたかURLが変更された可能性があります。"
            />

            <div className="pl-1 pt-2">
              <Link 
                to="/" 
                className="group inline-flex items-center font-outfit text-xs font-bold tracking-widest text-black dark:text-[#F5F5F3] border-b border-black dark:border-[#F5F5F3] pb-1 uppercase transition-colors duration-300 hover:text-neutral-400 dark:hover:text-[#60a5fa] hover:border-neutral-400 dark:hover:border-[#60a5fa]"
              >
                BACK TO TOP
                <svg className="w-3 h-3 ml-2 transition-transform duration-300 transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

        </div>

        <Contact />
        <Footer />
      </div>
    );
  }

  const dateTimestamp = Date.parse(work.publishedAt);
  const displayDate = formatRelativeTime(dateTimestamp);

  const $ = cheerio.load(work.content || '');
  const toc: { id: string; text: string; name: string }[] = [];
  
  $('h2, h3, h4, h5').each((index, element) => {
    const text = $(element).text(); 
    const headingId = `heading-${index}`;   
    $(element).attr('id', headingId);

    toc.push({
      id: headingId,
      text: text,
      name: element.name, 
    });
  });

  const processedContent = $.html();

  const extractedPalettes: { color: string; name: string }[] = [];
  
  Object.keys(work).forEach((key) => {
    const value = work[key];
    if (Array.isArray(value)) {
      value.forEach((item: any) => {
        if (item && typeof item === 'object') {
          const color = item.color || item.colorCode || item.code || '';
          const name = item['color-name'] || item.colorName || item.name || '';
          
          if (color && color.startsWith('#')) {
            extractedPalettes.push({
              color: color,
              name: name || 'Untitled'
            });
          }
        }
      });
    }
  });

  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        
        <div className="w-full px-4 md:px-8 xl:px-12">
          <Header isLoaded={isLoaded} />
        </div>

        <div className={`w-full px-4 md:px-8 xl:px-12 py-16 md:py-24 transition-opacity ease-in-out duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>

          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            
            <div className="w-full lg:w-4/12 lg:sticky lg:top-8 space-y-8">

              <div className="w-full lg:hidden">
                {work.eyeCatch && (
                  <div className="rounded-xl overflow-hidden border border-neutral-100/60 dark:border-[#26313D] mb-10 aspect-[16/9] w-full relative">
                    <img src={work.eyeCatch.url} alt={work.title} className="w-full h-full object-cover" draggable="false" />
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <Title
                  Size="L"
                  Title={work.title} 
                  TitleLanguage="JN"
                  Text={`公開日: ${displayDate}`}
                  date={true}
                  ButtonText="BACK TO WORKS" 
                  Link="/"
                />

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {work.category && work.category.slice(0, 3).map((cat: any, idx: number) => {
                    const text = typeof cat === 'object' && cat !== null ? cat.itemText : cat;
                    return (
                      <span
                        key={idx}
                        className="inline-flex items-center justify-center font-outfit text-[11px] font-bold px-2.5 py-1 bg-white dark:bg-[#162230] border border-neutral-200/60 dark:border-[#26313D] rounded-md text-neutral-500 dark:text-[#D1D5DB] tracking-wide transition-colors"
                      >
                        #{text}
                      </span>
                    );
                  })}
                </div>
              </div>

              {toc.length > 0 && (
                <div className="border-t border-neutral-100 dark:border-[#26313D] pt-6 w-full transition-colors">
                  <h3 className="font-outfit text-xs font-bold text-neutral-400 dark:text-[#A6ADB5] uppercase tracking-widest mb-4">
                    INDEX
                  </h3>
                  <div className="rounded-2xl bg-white dark:bg-[#162230] border border-neutral-100/80 dark:border-[#26313D] w-full overflow-hidden min-h-0 py-2 pr-1 transition-colors">
                    <CustomScrollArea maxHeight={320}>
                      <nav className="p-5">
                        <ul className="space-y-3 text-xs md:text-sm">
                          {toc.map((item) => {
                            let levelClass = "font-black text-[#222222] dark:text-[#F5F5F3]";
                            let paddingStyle: React.CSSProperties = {};

                            if (item.name === 'h3') {
                              levelClass = "text-[0.8rem] text-[#525252] dark:text-[#D1D5DB]";
                              paddingStyle = { paddingLeft: '0.75rem' };
                            } else if (item.name === 'h4') {
                              levelClass = "text-[0.75rem] text-[#737373] dark:text-[#A6ADB5]";
                              paddingStyle = { paddingLeft: '1.5rem' };
                            } else if (item.name === 'h5') {
                              levelClass = "text-[0.75rem] text-[#a3a3a3] dark:text-[#A6ADB5]/70";
                              paddingStyle = { paddingLeft: '2.25rem' };
                            }

                            return (
                              <li key={item.id} className={`leading-relaxed ${levelClass}`} style={paddingStyle}>
                                <Link 
                                  to={`${location.pathname}#${item.id}`} 
                                  className="hover:text-neutral-400 dark:hover:text-[#60a5fa] block transition-colors duration-200"
                                >
                                  {item.name !== 'h2' && '- '} {item.text}
                                </Link>
                              </li>
 );
                          })}
                        </ul>
                      </nav>
                    </CustomScrollArea>
                  </div>
                </div>
              )}
            </div>

            <div className="w-full lg:w-8/12">
              <div className="bg-white dark:bg-[#162230] rounded-2xl border border-neutral-100 dark:border-[#26313D] p-6 sm:p-8 md:p-10 xl:p-12 w-full transition-colors duration-300">
                <div className="w-full">

                  <div className="w-full hidden lg:block">
                    {work.eyeCatch && (
                      <div className="rounded-xl overflow-hidden border border-neutral-100/60 dark:border-[#26313D] mb-10 aspect-[16/9] w-full relative">
                        <img src={work.eyeCatch.url} alt={work.title} className="w-full h-full object-cover" draggable="false" />
                      </div>
                    )}
                  </div>

                  {work.linkType && work.linkType.includes("normal") && (
                    <>
                      {extractedPalettes.length > 0 && (
                        <div className="mb-10 w-full pb-8 border-b border-neutral-100 dark:border-[#26313D]">
                          <h3 className="font-outfit text-xs font-bold text-neutral-400 dark:text-[#A6ADB5] uppercase tracking-widest mb-4">
                            COLOR PALETTE
                          </h3>
                          <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-4 w-full">
                            {extractedPalettes.map((palette, i) => (
                              <div key={i} className="flex flex-col items-start bg-bg-secondary dark:bg-[#101923] p-3 rounded-xl border border-neutral-100/40 dark:border-[#26313D] transition-colors">
                                <div 
                                  className="w-full aspect-square rounded-lg border border-neutral-200/40 dark:border-[#26313D] mb-2 shadow-none"
                                  style={{ backgroundColor: palette.color }}
                                />
                                <p className="font-outfit text-[10px] font-black text-black dark:text-[#F5F5F3] truncate w-full tracking-wide uppercase">{palette.name}</p>
                                <p className="font-outfit text-[9px] text-neutral-400 dark:text-[#A6ADB5] font-bold tracking-widest mt-0.5 uppercase">{palette.color}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div 
                        className="blog-rich-text w-full"
                        dangerouslySetInnerHTML={{ __html: processedContent }}
                      />
                    </>
                  )}

                  {work.linkType && work.linkType.includes("blender") && (
                    <WorksGrid items={mockGridItems} />
                  )}

                  {work.linkType && work.linkType.includes("card") && (
                    <WorksGrid items={mockGridItems2} />
                  )}

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}