import { useParams, Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { client } from '@/libs/microcms';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Loading } from '@/components/Loading/Loading';
import * as cheerio from 'cheerio';
import { useUI } from '@/context/UIContext';
import type { BlogContent } from '@/types/blog';
import { Footer } from '@/components/Footer/Footer';
import CustomScrollArea from '@/components/CustomScrollArea/CustomScrollArea';
import { BlogListSection } from '@/components/BlogListSection/BlogListSection';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';

export function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [blog, setBlog] = useState<BlogContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const { formatRelativeTime } = useUI();

  useEffect(() => {
    setIsLoaded(false);
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    client
      .get({
        endpoint: 'blogs',
        contentId: id,
      })
      .then((res: BlogContent) => {
        setBlog(res);
      })
      .catch((err: unknown) => {
        console.error('ブログ内容取得エラー:', err);
        setBlog(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <Loading />;
  }

  if (!blog) {
    return (
      <div className="w-full min-h-screen bg-transparent flex flex-col">
        <div className="w-full px-2 sm:px-4 pt-4">
          <Header />
        </div>
        <div className="w-full flex-1 flex flex-col items-center justify-center py-24 space-y-4 px-4 text-black dark:text-[#F5F5F3]">
          <p className="text-sm text-neutral-400 dark:text-[#A6ADB5] font-medium">
            記事が見つかりませんでした。
          </p>
          <Link
            to="/blog"
            className="text-[clamp(0.85rem,1vw,0.95rem)] font-bold border-b border-black dark:border-[#F5F5F3] pb-0.5 hover:text-neutral-500 dark:hover:text-[#60a5fa] hover:border-neutral-500 dark:hover:border-[#60a5fa] transition-colors"
          >
            ブログ一覧へ戻る
          </Link>
        </div>
      </div>
    );
  }

  const dateTimestamp = Date.parse(blog.publishedAt);
  const displayDate = formatRelativeTime(dateTimestamp);

  const $ = cheerio.load(blog.content || '');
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

  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        <div className="w-full px-2 sm:px-4 pt-4">
          <Header />
        </div>

        <div className="w-full px-4 md:px-8 xl:px-12 pt-16 md:pt-24 pb-16">
          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            <div className="w-full lg:w-4/12 lg:sticky lg:top-8 space-y-8">
              <div className="space-y-4">
                <Title
                  size="M"
                  title={blog.title}
                  titleLanguage="JN"
                  text={`投稿日: ${displayDate}`}
                  date={true}
                  buttonText="BACK TO BLOGS"
                  link="/blog"
                />

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {blog.category && (
                    <span className="inline-flex items-center justify-center font-outfit text-[11px] font-bold px-2.5 py-1 bg-white dark:bg-[#162230] border border-neutral-200/60 dark:border-[#26313D] rounded-md text-neutral-500 dark:text-[#D1D5DB] tracking-wide transition-colors">
                      #{typeof blog.category === 'object' ? blog.category.name : blog.category}
                    </span>
                  )}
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
                              let levelClass = 'font-black text-[#222222] dark:text-[#F5F5F3]';
                              let paddingStyle: React.CSSProperties = {};

                              if (item.name === 'h3') {
                                levelClass = 'text-[0.8rem] text-[#525252] dark:text-[#D1D5DB]';
                                paddingStyle = { paddingLeft: '0.75rem' };
                              } else if (item.name === 'h4') {
                                levelClass = 'text-[0.75rem] text-[#737373] dark:text-[#A6ADB5]';
                                paddingStyle = { paddingLeft: '1.5rem' };
                              } else if (item.name === 'h5') {
                                levelClass = 'text-[0.75rem] text-[#a3a3a3] dark:text-[#A6ADB5]/70';
                                paddingStyle = { paddingLeft: '2.25rem' };
                              }

                              return (
                                <li
                                  key={item.id}
                                  className={`leading-relaxed ${levelClass}`}
                                  style={paddingStyle}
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
                  <div className="block md:hidden text-[clamp(0.85rem,1vw,0.95rem)] text-neutral-400 dark:text-[#A6ADB5] font-semibold tracking-wider mb-4 uppercase">
                    POSTED: {displayDate}
                  </div>
                  <div className="w-full">
                    <div
                      className="blog-rich-text w-full"
                      dangerouslySetInnerHTML={{ __html: processedContent }}
                    />
                  </div>
                </div>
              </VisibleItem>
            </div>
          </div>
        </div>

        <section className="w-full px-4 md:px-8 xl:px-12 py-16 border-t border-neutral-200/60 dark:border-[#26313D] transition-colors">
          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            <div className="w-full lg:w-4/12">
              <Title
                size="M"
                title="BLOG."
                text="技術的な備忘録や、デザインに関する日々の思考を綴っています。"
                buttonText="BACK TO TOP"
                link="/"
              />
            </div>

            <div className="w-full lg:w-8/12">
              <BlogListSection excludeId={blog.id} maxHeight={420} />
            </div>
          </div>
        </section>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}
