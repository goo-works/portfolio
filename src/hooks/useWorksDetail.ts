import { useEffect, useMemo, useState } from "react";
import * as cheerio from 'cheerio';
import { client } from '@/libs/microcms';
import type { WorksContent } from "@/types/works";

export type TocItem = {
  id: string;
  text: string;
  name: string;
}

export type PaletteItem = {
  color: string;
  name: string;
}

export function useWorksDetail(id: string | undefined) {

  const [work, setWork] = useState<WorksContent | null>(null);
  const [gridItems, setGridItems] = useState<WorksContent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if(!id) {
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    const fetchWorkData = async () => {
      try {
        const workRes = await client.get<WorksContent>({
          endpoint: 'works',
          contentId: id,
        });

        if (!isMounted) return;
        setWork(workRes);

        const needsGrid =
        Array.isArray(workRes.linkType) && (workRes.linkType.includes('blender') || workRes.linkType.includes('logo'));

        if (needsGrid) {
          const gridRes = await client.get({
            endpoint: 'grid',
            queries: { limit: 30 },
          });

          if (isMounted) {
            setGridItems(gridRes.contents || []);
          }
        }

      } catch (error: unknown) {
        console.log('実績内容取得できませんでした:', error);
        if (isMounted) setWork(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchWorkData();

    return () => {
      isMounted = false;
    };

  },[id]);

 const { processedContent, toc } = useMemo(() => {
    if (!work?.content) {
      return { processedContent: '', toc: [] as TocItem[] };
    }

    const $ = cheerio.load(work.content, null, false);
    const extractedToc: TocItem[] = [];

    $('h2, h3, h4, h5').each((index, element) => {
      const text = $(element).text();
      const headingId = `heading-${index}`;
      $(element).attr('id', headingId);

      extractedToc.push({
        id: headingId,
        text,
        name: element.name,
      });
    });

    return {
      processedContent: $.html(),
      toc: extractedToc,
    };
  }, [work?.content]);

 const extractedPalettes = useMemo(() => {
    if (!work) return [] as PaletteItem[];

    const palettes: PaletteItem[] = [];
    Object.values(work).forEach((value) => {
      if (!Array.isArray(value)) return;
      value.forEach((item: unknown) => {
        if (item && typeof item === 'object') {
          const record = item as Record<string, unknown>;
          const color = String(record.color || record.colorCode || record.code || '');
          const name = String(record['color-name'] || record.colorName || record.name || '');

          if (color.startsWith('#')) {
            palettes.push({
              color,
              name: name || 'Untitled',
            });
          }
        }
      });
    });

    return palettes;
  }, [work]);

  return {
    work,
    gridItems,
    loading,
    processedContent,
    toc,
    extractedPalettes,
  }
}