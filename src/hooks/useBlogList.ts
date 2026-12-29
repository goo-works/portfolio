// src/hooks/useBlogList.ts
import { useEffect, useState } from 'react';
import { client } from '@/libs/microcms';
import type { BlogContent } from '@/types/blog';

export function useBlogList(perPage: number) {
  const [blogs, setBlogs] = useState<BlogContent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    client
      .get<{ contents: BlogContent[]; totalCount: number }>({
        endpoint: 'blogs',
        queries: {
          orders: '-publishedAt',
          limit: perPage,
          offset: (currentPage - 1) * perPage,
        },
      })
      .then((res) => {
        if (!isMounted) return;
        setBlogs(res.contents);
        setTotalCount(res.totalCount);
      })
      .catch((error: unknown) => {
        console.error('ブログ一覧取得エラー:', error);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [currentPage, perPage]);

  const totalPages = Math.ceil(totalCount / perPage);

  return {
    blogs,
    loading,
    currentPage,
    totalPages,
    hasPrev: currentPage > 1,
    hasNext: currentPage < totalPages,
    setCurrentPage,
  };
}
