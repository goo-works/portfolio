import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { client } from '@/libs/microcms';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Loading } from '@/components/Loading/Loading';
import { useUI } from '@/context/UIContext';
import type { BlogContent } from '@/types/blog';
import { Footer } from '@/components/Footer/Footer';

export function BlogList() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState<BlogContent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  const PER_PAGE = 3;
  const { formatRelativeTime } = useUI();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setLoading(true);
    client.get({
      endpoint: 'blogs', 
      queries: { 
        orders: '-publishedAt', 
        limit: PER_PAGE,
        offset: (currentPage - 1) * PER_PAGE
      }
    })
    .then((res: { contents: BlogContent[]; totalCount: number }) => {
      setBlogs(res.contents); 
      setTotalCount(res.totalCount);
    })
    .catch((err: unknown) => {
      console.error("ブログ一覧取得エラー:", err);
    })
    .finally(() => {
      setLoading(false);
    });
  }, [currentPage]);

  const totalPages = Math.ceil(totalCount / PER_PAGE);
  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  if (loading && !isLoaded) {
    return <Loading />;
  }

  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        
        <div className="w-full px-4 md:px-8 xl:px-12">
          <Header isLoaded={isLoaded} />
        </div>

        <div className={`w-full px-4 md:px-8 xl:px-12 py-16 md:py-24 transition-opacity ease-in-out duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            
            <div className="w-full lg:w-4/12 lg:sticky lg:top-8">
              <Title 
                Size="L" 
                Title="BLOG." 
                TitleLanguage="EN" 
                Text="最新の投稿一覧" 
              />
            </div>  

            <div className="w-full lg:w-8/12">
              {blogs.length > 0 ? (
                <div className="bg-white dark:bg-[#162230] rounded-2xl border border-neutral-100 dark:border-[#26313D] p-2 md:p-4 divide-y divide-neutral-100/60 dark:divide-[#26313D] w-full relative transition-colors duration-300">
                  {loading && (
                    <div className="absolute inset-0 bg-white/60 dark:bg-[#162230]/70 backdrop-blur-xs flex items-center justify-center z-10 rounded-2xl">
                      <Loading />
                    </div>
                  )}
                  {blogs.map((blog) => {
                    const dateTimestamp = Date.parse(blog.publishedAt);
                    const displayDate = formatRelativeTime(dateTimestamp);
                    const plainTextContent = blog.content
                      ? blog.content.replace(/<[^>]*>/g, '')
                      : '';

                    return (
                      <article 
                        key={blog.id} 
                        className="group p-6 first:rounded-t-xl last:rounded-b-xl hover:bg-bg-secondary dark:hover:bg-[#1d2c3e] transition-colors duration-300"
                      >
                        <Link to={`/blog/${blog.id}`} className="block space-y-3">
                          <div className="flex flex-wrap items-center gap-3">
                            <span className="text-xs font-semibold text-neutral-400 dark:text-[#A6ADB5]">
                              {displayDate}
                            </span>
                            {blog.category && (
                              <span className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 bg-white dark:bg-[#101923] border border-neutral-200/60 dark:border-[#26313D] rounded text-neutral-500 dark:text-[#D1D5DB] tracking-wide transition-colors">
                                #{typeof blog.category === 'object' ? blog.category.name : blog.category}
                              </span>
                            )}
                          </div>
                          
                          <h3 className="font-outfit text-base sm:text-lg font-black text-black dark:text-[#F5F5F3] group-hover:text-blue dark:group-hover:text-[#60a5fa] tracking-tight leading-snug transition-colors">
                            {blog.title}
                          </h3>
                          
                          <p className="font-noto text-xs sm:text-sm text-neutral-500 dark:text-[#D1D5DB] font-normal leading-relaxed line-clamp-2">
                            {plainTextContent || "記事の概要がここに表示されます。"}
                          </p>
                        </Link>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="text-left py-12 pl-1 w-full">
                  <p className="text-sm text-neutral-400 dark:text-[#A6ADB5] font-medium">記事がありません。</p>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-neutral-100/60 dark:border-[#26313D] flex justify-between items-center px-1 transition-colors">
                <button 
                  onClick={() => navigate('/')}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white dark:bg-[#162230] border border-neutral-200 dark:border-[#26313D] text-neutral-400 dark:text-[#A6ADB5] transition-all duration-300 transform active:scale-95 group hover:bg-black dark:hover:bg-[#60a5fa] hover:text-white dark:hover:text-[#101923] hover:border-transparent cursor-pointer"
                  aria-label="トップへ戻る"
                >
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                {totalPages > 1 && (
                  <div className="flex items-center gap-4">
                    <button
                      disabled={!hasPrev}
                      onClick={() => {
                        setCurrentPage((prev) => prev - 1);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-[#162230] border border-neutral-200 dark:border-[#26313D] text-black dark:text-[#F5F5F3] font-outfit text-xs font-bold transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none hover:bg-black dark:hover:bg-[#60a5fa] hover:text-white dark:hover:text-[#101923] hover:border-transparent cursor-pointer"
                    >
                      PREV
                    </button>
                    <span className="font-outfit text-xs font-bold text-black dark:text-[#F5F5F3] tracking-widest">
                      {currentPage} / {totalPages}
                    </span>
                    <button
                      disabled={!hasNext}
                      onClick={() => {
                        setCurrentPage((prev) => prev - 1 + 2);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white dark:bg-[#162230] border border-neutral-200 dark:border-[#26313D] text-black dark:text-[#F5F5F3] font-outfit text-xs font-bold transition-all duration-300 disabled:opacity-30 disabled:pointer-events-none hover:bg-black dark:hover:bg-[#60a5fa] hover:text-white dark:hover:text-[#101923] hover:border-transparent cursor-pointer"
                    >
                      NEXT
                    </button>
                  </div>
                )}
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
