import { useParams, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Works } from '@/pages/Home/_components/Works/Works';
import { Loading } from '@/components/Loading/Loading';
import { WorksGrid } from '@/components/WorksGrid/WorksGrid';
import { Footer } from '@/components/Footer/Footer';
import { NotFoundView } from '@/components/NotFoundView/NotFoundView';
import CustomScrollArea from '@/components/CustomScrollArea/CustomScrollArea';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';
import { useUI } from '@/context/UIContext';
import { useWorksDetail } from '@/hooks/useWorksDetail';

const TOC_INDENT_STYLES: Record<string, { className: string; paddingLeft?: string }> = {
  h2: { className: 'font-black text-[#222222] dark:text-[#F5F5F3]' },
  h3: { className: 'text-[0.8rem] text-[#525252] dark:text-[#D1D5DB]', paddingLeft: '0.75rem' },
  h4: { className: 'text-[0.75rem] text-[#737373] dark:text-[#A6ADB5]', paddingLeft: '1.5rem' },
  h5: { className: 'text-[0.75rem] text-[#a3a3a3] dark:text-[#A6ADB5]/70', paddingLeft: '2.25rem' },
};

export function WorksDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const { formatRelativeTime } = useUI();

  const { work, gridItems, loading, processedContent, toc, extractedPalettes } = useWorksDetail(id);

  useEffect(() => {
    setIsLoaded(false);
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!work) {
    return (
      <NotFoundView
        message="お探しの制作実績は、削除されたかURLが変更された可能性があります。"
      />
    );
  }

  const displayDate = formatRelativeTime(Date.parse(work.publishedAt));

  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        <div className="w-full px-2 sm:px-4 pt-4">
          <Header />
        </div>

        <div className="w-full px-4 md:px-8 xl:px-12 pt-16 md:pt-24 pb-16">
          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            <div className="w-full lg:w-4/12 lg:sticky lg:top-8 space-y-8">
              {work.eyeCatch && (
                <div className="w-full lg:hidden rounded-xl overflow-hidden border border-neutral-100/60 dark:border-[#26313D] mb-10 aspect-[16/9] relative">
                  <img
                    src={work.eyeCatch.url}
                    alt={work.title}
                    className="w-full h-full object-cover"
                    draggable="false"
                  />
                </div>
              )}

              <div className="space-y-4">
                <Title
                  size="L"
                  title={work.title}
                  titleLanguage="JN"
                  text={`公開日: ${displayDate}`}
                  date={true}
                  buttonText="BACK TO WORKS"
                  link="/"
                />

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {work.category?.slice(0, 3).map((cat, idx) => {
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
                <VisibleItem
                  isVisible={isLoaded}
                  category="object"
                  color="white"
                  speed={2}
                >
                  <div className="border-t border-neutral-100 dark:border-[#26313D] pt-6 w-full transition-colors">
                    <h3 className="font-outfit text-[clamp(0.85rem,1vw,0.95rem)] font-bold text-neutral-400 dark:text-[#A6ADB5] uppercase tracking-widest mb-4">
                      INDEX
                    </h3>
                    <div className="rounded-2xl bg-white dark:bg-[#162230] border border-neutral-100/80 dark:border-[#26313D] w-full overflow-hidden min-h-0 py-2 pr-1 transition-colors">
                      <CustomScrollArea maxHeight={320}>
                        <nav className="p-5">
                          <ul className="space-y-3 text-[clamp(0.85rem,1vw,0.95rem)] md:text-sm">
                            {toc.map((item) => {
                              const styleConfig = TOC_INDENT_STYLES[item.name] || TOC_INDENT_STYLES.h2;
                              return (
                                <li
                                  key={item.id}
                                  className={`leading-relaxed ${styleConfig.className}`}
                                  style={{ paddingLeft: styleConfig.paddingLeft }}
                                >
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
                </VisibleItem>
              )}
            </div>

            <div className="w-full lg:w-8/12">
              <VisibleItem
                isVisible={isLoaded}
                category="object"
                color="white"
                speed={3}
              >
                <div className="bg-white dark:bg-[#162230] rounded-2xl border border-neutral-100 dark:border-[#26313D] p-6 sm:p-8 md:p-10 xl:p-12 w-full transition-colors duration-300">
                  {work.eyeCatch && (
                    <div className="w-full hidden lg:block rounded-xl overflow-hidden border border-neutral-100/60 dark:border-[#26313D] mb-10 aspect-[16/9] relative">
                      <img
                        src={work.eyeCatch.url}
                        alt={work.title}
                        className="w-full h-full object-cover"
                        draggable="false"
                      />
                    </div>
                  )}

                  {work.linkType?.includes('normal') && (
                    <>
                      {extractedPalettes.length > 0 && (
                        <div className="mb-10 w-full pb-8 border-b border-neutral-100 dark:border-[#26313D]">
                          <h3 className="font-outfit text-[clamp(0.85rem,1vw,0.95rem)] font-bold text-neutral-400 dark:text-[#A6ADB5] uppercase tracking-widest mb-4">
                            COLOR PALETTE
                          </h3>
                          <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-6 gap-4 w-full">
                            {extractedPalettes.map((palette, i) => (
                              <div
                                key={i}
                                className="flex flex-col items-start bg-bg-secondary dark:bg-[#101923] p-3 rounded-xl border border-neutral-100/40 dark:border-[#26313D] transition-colors"
                              >
                                <div
                                  className="w-full aspect-square rounded-lg border border-neutral-200/40 dark:border-[#26313D] mb-2"
                                  style={{ backgroundColor: palette.color }}
                                />
                                <p className="font-outfit text-[10px] font-black text-black dark:text-[#F5F5F3] truncate w-full tracking-wide uppercase">
                                  {palette.name}
                                </p>
                                <p className="font-outfit text-[9px] text-neutral-400 dark:text-[#A6ADB5] font-bold tracking-widest mt-0.5 uppercase">
                                  {palette.color}
                                </p>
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

                  {work.linkType?.includes('blender') && (
                    <WorksGrid
                      items={gridItems.filter(
                        (item) =>
                          Array.isArray(item.category) &&
                          item.category.some((c) => String(c).toLowerCase() === 'blender')
                      )}
                    />
                  )}

                  {work.linkType?.includes('logo') && (
                    <WorksGrid
                      items={gridItems.filter(
                        (item) =>
                          Array.isArray(item.category) &&
                          item.category.some((c) => String(c).toLowerCase() === 'logo')
                      )}
                    />
                  )}
                </div>
              </VisibleItem>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-200/60 dark:border-[#26313D]">
          <Works
            excludeId={work.id}
            title={'SELECTED\nWORKS.'}
            text="制作したプロジェクトの一部をご紹介します。"
            buttonText="BACK TO TOP"
            link="/"
          />
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}
