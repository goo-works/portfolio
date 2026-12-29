import * as cheerio from 'cheerio';

export type TocItem = {
  id: string;
  text: string;
  name: string;
}

export function parseRichTextWithToc(htmlContent?: string): {
  processedContent: string;
  toc: TocItem[];
} {
 if (!htmlContent) {
  return { processedContent: '', toc: [] };
 }

 const $ = cheerio.load(htmlContent, null, false);

 const toc: TocItem[] = [];

 $('h2, h3, h4, h5').each((index, element) => {
  const text = $(element).text();
  const headingId = `heading-${index}`;
  $(element).attr('id', headingId);

  toc.push({
    id: headingId,
    text,
    name: element.name,
  });
  
 });

 return {
  processedContent: $.html(),
  toc,
 }

}