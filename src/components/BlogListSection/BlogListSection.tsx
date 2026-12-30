import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { client } from '@/libs/microcms';
import { Loading } from '@/components/Loading/Loading';
import { useUI } from '@/context/UIContext';
import SimpleBar from 'simplebar-react';
import 'simplebar-react/dist/simplebar.min.css';
import { ViewToggle, type ViewType } from '@/components/ViewToggle/ViewToggle';
import type { BlogContent } from '@/types/blog';

interface BlogListSectionProps {
  excludeId?: string;
  maxHeight?: number;
}

export function BlogListSection({ excludeId, maxHeight = 520 }: BlogListSectionProps) {
  const [view, setView] = useState<ViewType>('card');
  const [blogs, setBlogs] = useState<BlogContent[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const { formatRelativeTime } = useUI();

  useEffect(() => {
    client
      .get({
        endpoint: 'blogs',
        queries: {
          orders: '-publishedAt',
          limit: 100,
        },
      })
      .then((res: { contents: BlogContent[]; totalCount: number }) => {
        setBlogs(res.contents);
        setTotalCount(res.totalCount);
      })
      .catch((err: unknown) => {
        console.error('ブログ一覧取得エラー:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // 詳細ページで閲覧中の記事を除外
  const filteredBlogs = excludeId
    ? blogs.filter((blog) => blog.id !== excludeId)
    : blogs;

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Loading />
      </div>
    );
  }

  if (filteredBlogs.length === 0) {
    return (
      <div className="text-left py-12 pl-1 w-full">
        <p className="text-sm text-neutral-400 dark:text-[#A6ADB5] font-medium">
          記事がありません。
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-end mb-3">
        <ViewToggle view={view} onChange={setView} />
      </div>

      <div className="bg-white dark:bg-[#162230] rounded-2xl border border-neutral-100 dark:border-[#26313D] p-2 md:p-4 w-full transition-colors duration-300">
        <SimpleBar style={{ maxHeight }} autoHide={false} forceVisible="y">
          <div className="divide-y divide-neutral-100/60 dark:divide-[#26313D]">
            {filteredBlogs.map((blog) => {
              const dateTimestamp = Date.parse(blog.publishedAt);
              const displayDate = formatRelativeTime(dateTimestamp);

              const categoryName =
                typeof blog.category === 'object'
                  ? blog.category?.name
                  : blog.category;

              const plainTextContent = blog.content
                ? blog.content.replace(/<[^>]*>/g, '')
                : '';

              return (
                <article
                  key={blog.id}
                  className={`group hover:bg-bg-secondary dark:hover:bg-[#1d2c3e] transition-colors duration-300 ${
                    view === 'card' ? 'p-4 sm:p-6' : 'px-4 py-4 sm:px-6'
                  }`}
                >
                  <Link
                    to={`/blog/${blog.id}`}
                    className={
                      view === 'card'
                        ? 'block space-y-3'
                        : 'flex items-center gap-3 min-w-0'
                    }
                  >
                    {view === 'card' ? (
                      <>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-[clamp(0.85rem,1vw,0.95rem)] font-semibold text-neutral-400 dark:text-[#A6ADB5]">
                            {displayDate}
                          </span>

                          {categoryName && (
                            <span className="inline-flex items-center text-[10px] font-bold px-2 py-0.5 bg-white dark:bg-[#101923] border border-neutral-200/60 dark:border-[#26313D] rounded text-neutral-500 dark:text-[#D1D5DB] tracking-wide transition-colors">
                              #{categoryName}
                            </span>
                          )}
                        </div>

                        <h3 className="font-outfit text-base sm:text-lg font-black text-black dark:text-[#F5F5F3] group-hover:text-blue dark:group-hover:text-[#60a5fa] tracking-tight leading-snug transition-colors">
                          {blog.title}
                        </h3>

                        <p className="font-noto text-[clamp(0.85rem,1vw,0.95rem)] sm:text-sm text-neutral-500 dark:text-[#D1D5DB] font-normal leading-relaxed line-clamp-2">
                          {plainTextContent || '記事の概要がここに表示されます。'}
                        </p>
                      </>
                    ) : (
                      <>
                        <span className="shrink-0 w-[76px] text-[clamp(0.85rem,1vw,0.95rem)] font-semibold tabular-nums text-neutral-400 dark:text-[#A6ADB5]">
                          {displayDate}
                        </span>

                        <h3 className="min-w-0 flex-1 truncate font-outfit text-sm sm:text-base font-black text-black dark:text-[#F5F5F3] group-hover:text-blue dark:group-hover:text-[#60a5fa] tracking-tight transition-colors">
                          {blog.title}
                        </h3>

                        {categoryName && (
                          <span className="hidden sm:inline-flex shrink-0 items-center text-[10px] font-bold px-2 py-0.5 bg-white dark:bg-[#101923] border border-neutral-200/60 dark:border-[#26313D] rounded text-neutral-500 dark:text-[#D1D5DB] tracking-wide">
                            {categoryName}
                          </span>
                        )}
                      </>
                    )}
                  </Link>
                </article>
              );
            })}
          </div>
        </SimpleBar>
      </div>

      {/* Article Count */}
      <div className="w-full flex justify-end">
        <div className="mt-2 inline-flex items-center gap-2 border border-neutral-200/60 dark:border-[#26313D] bg-transparent dark:bg-[#162230] rounded px-3.5 py-1 text-[clamp(0.85rem,1vw,0.95rem)] font-medium text-black dark:text-[#D1D5DB] transition-colors">
          <span>合計記事数</span>
          <span className="h-3 w-[1px] bg-gray-300 dark:bg-[#26313D]" />
          <span className="text-sm font-bold text-black dark:text-[#F5F5F3]">
            {totalCount}
          </span>
        </div>
      </div>
    </>
  );
}
