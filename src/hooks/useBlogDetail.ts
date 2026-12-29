// src/hooks/useBlogDetail.ts
import { useEffect, useMemo, useState } from 'react';
import { client } from '@/libs/microcms';
import type { BlogContent } from '@/types/blog';
import { parseRichTextWithToc } from '@/utils/parseRichText';

export function useBlogDetail(id: string | undefined) {
  const [blog, setBlog] = useState<BlogContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    client
      .get<BlogContent>({
        endpoint: 'blogs',
        contentId: id,
      })
      .then((res) => {
        if (isMounted) setBlog(res);
      })
      .catch((err: unknown) => {
        console.error('ブログ内容取得エラー:', err);
        if (isMounted) setBlog(null);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  const { processedContent, toc } = useMemo(
    () => parseRichTextWithToc(blog?.content),
    [blog?.content]
  );

  return { blog, loading, processedContent, toc };
}
