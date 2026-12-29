import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { client } from '@/libs/microcms';
import { Title } from '@/components/Title/Title';
import { useUI } from '@/context/UIContext';
import { useInView } from '@/hooks/useInView';
import { VisibleItem } from '@/components/VisibleItem/VisibleItem';

interface BlogContent {
  id: string;
  title: string;
  content?: string;
  publishedAt: string;
  category?: string | { name: string };
}

export function Blog() {
  const { targetRef, isVisible } = useInView({ threshold: 0.1 });
  const [blogs, setBlogs] = useState<BlogContent[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [, setLoading] = useState<boolean>(true);

  const { formatRelativeTime } = useUI();

  useEffect(() => {
    client.get({
      endpoint: 'blogs',
      queries: { 
        orders: '-publishedAt', 
        limit: 3     
      }
    })
    .then((res: { contents: BlogContent[], totalCount: number }) => {
      setBlogs(res.contents); 
      setTotalCount(res.totalCount);
    })
    .catch((err: unknown) => {
      console.error("ブログ一覧取得エラー:", err);
    })
    .finally(() => {
      setLoading(false);
    });
  }, []);

  return (
    <div id="blog" className="w-full bg-transparent py-16 md:py-24 border-b border-neutral-200 dark:border-[#26313D] transition-colors duration-300" ref={targetRef}> 
      <div className="w-full px-4 md:px-8 xl:px-12 flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
        
        <div className="w-full lg:w-4/12 lg:pr-8">
          <Title
            size="M"
            title="BLOG."
            text="技術的な備忘録や、デザインに関する日々の思考を綴っています。"
            buttonText="VIEW MY BLOG"
            link="/blog"
          />
        </div>
          <div className="w-full lg:w-8/12">

            <VisibleItem
              isVisible={isVisible}
              speed={3}
              category="object"
              color="white"
            >
            {blogs.length > 0 ? (
              <>
                <div className="bg-white dark:bg-[#162230] rounded-2xl border border-neutral-100 dark:border-[#26313D] p-2 md:p-4 divide-y divide-neutral-100/60 dark:divide-[#26313D] w-full transition-colors duration-300">
                  {blogs.map((blog) => {
                    const dateTimestamp = Date.parse(blog.publishedAt);
                    const displayDate = formatRelativeTime(dateTimestamp);
                    const plainTextContent = blog.content
                      ? blog.content.replace(/<[^>]*>/g, '')
                      : '';

                    return (
                      <article 
                        key={blog.id} 
                        className="group p-4 sm:p-6 first:rounded-t-xl last:rounded-b-xl hover:bg-bg-secondary dark:hover:bg-[#1d2c3e] transition-colors duration-300"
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

                <div className="w-full flex justify-end">
                  <div className="mt-2 inline-flex items-center gap-2 border border-neutral-200/60 dark:border-[#26313D] bg-transparent dark:bg-[#162230] rounded px-3.5 py-1 text-xs font-medium text-black dark:text-[#D1D5DB] transition-colors">
                    <span>合計記事数</span>
                    <span className="h-3 w-[1px] bg-gray-300 dark:bg-[#26313D]" />
                    <span className="text-sm font-bold text-black dark:text-[#F5F5F3]">{totalCount}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-left py-12 pl-1 w-full">
                <p className="text-sm text-neutral-400 dark:text-[#A6ADB5] font-medium">記事がありません。</p>
              </div>
            )}
            </VisibleItem>
          </div>




      </div>
    </div>
  );
}
