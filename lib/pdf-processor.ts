import * as pdfjsLib from 'pdfjs-dist';
import type { PDFPageProxy, PDFDocumentProxy } from 'pdfjs-dist';

// Configure worker for Node.js environment
if (typeof window === 'undefined') {
  // Node.js environment - use CDN fallback (require.resolve may not work in all build environments)
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
} else {
  // Browser environment
  pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
}

export interface ProcessedPage {
  pageNumber: number;
  content: string;
  elements: Array<{
    type: string;
    text?: string;
    x: number;
    y: number;
    width: number;
    height: number;
    fontSize?: number;
    fontName?: string;
  }>;
  width: number;
  height: number;
}

export async function processPDF(file: File): Promise<{
  pages: ProcessedPage[];
  outline: Array<{ title: string; page: number; level: number }>;
  metadata: Record<string, unknown>;
}> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf: PDFDocumentProxy = await loadingTask.promise;

  const pages: ProcessedPage[] = [];
  const outline: Array<{ title: string; page: number; level: number }> = [];

  // Extract outline if available
  try {
    const pdfOutline = await pdf.getOutline();
    if (pdfOutline && pdfOutline.length > 0) {
      type OutlineItem = {
        title?: string;
        dest?: unknown;
        items?: OutlineItem[];
      };
      
      const processOutline = async (items: OutlineItem[], level = 0) => {
        for (const item of items) {
          if (item.title) {
            let pageNumber = 1;
            try {
              if (item.dest) {
                const dest = Array.isArray(item.dest) ? item.dest : [item.dest];
                if (dest[0] && typeof dest[0] === 'object' && 'num' in dest[0]) {
                  pageNumber = dest[0].num + 1;
                } else {
                  const pageIndex = await pdf.getPageIndex(dest[0]);
                  pageNumber = pageIndex + 1;
                }
              }
            } catch {
              // If we can't determine page, skip or use default
            }
            outline.push({
              title: item.title,
              page: pageNumber,
              level,
            });
          }
          if (item.items && item.items.length > 0) {
            await processOutline(item.items, level + 1);
          }
        }
      };
      await processOutline(pdfOutline as OutlineItem[]);
    }
  } catch (error) {
    console.warn('Could not extract outline:', error);
  }

  // Process each page
  for (let i = 1; i <= pdf.numPages; i++) {
    const page: PDFPageProxy = await pdf.getPage(i);
    const viewport = page.getViewport({ scale: 1.0 });

    const textContent = await page.getTextContent();
    const elements: ProcessedPage['elements'] = [];

    // Extract text elements with positioning
    for (const item of textContent.items) {
      if ('str' in item && item.str.trim()) {
        const transform = item.transform || [1, 0, 0, 1, 0, 0];
        elements.push({
          type: 'text',
          text: item.str,
          x: transform[4],
          y: viewport.height - transform[5],
          width: item.width || 0,
          height: item.height || 0,
          fontSize: item.transform ? Math.abs(transform[0]) : undefined,
          fontName: 'fontName' in item ? item.fontName : undefined,
        });
      }
    }

    // Combine text elements into content string
    const content = textContent.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');

    pages.push({
      pageNumber: i,
      content,
      elements,
      width: viewport.width,
      height: viewport.height,
    });
  }

  // Extract metadata
  const metadata = await pdf.getMetadata();

  return {
    pages,
    outline,
    metadata: (metadata.info as Record<string, unknown>) || {},
  };
}

export function structureContent(pages: ProcessedPage[]): {
  structuredPages: Array<{
    pageNumber: number;
    content: string;
    elements: Array<{
      type: string;
      level?: number;
      text?: string;
      items?: string[];
      x: number;
      y: number;
      width: number;
      height: number;
    }>;
    width: number;
    height: number;
  }>;
} {
  const structuredPages = pages.map((page) => {
    // Group elements by Y position to form paragraphs
    const groupedElements: typeof page.elements[] = [];
    let currentGroup: typeof page.elements = [];
    let lastY = -1;
    const Y_THRESHOLD = 5; // pixels

    // Sort elements by Y position (top to bottom)
    const sortedElements = [...page.elements].sort((a, b) => b.y - a.y);

    for (const el of sortedElements) {
      if (lastY === -1 || Math.abs(el.y - lastY) > Y_THRESHOLD) {
        if (currentGroup.length > 0) {
          groupedElements.push(currentGroup);
        }
        currentGroup = [el];
        lastY = el.y;
      } else {
        currentGroup.push(el);
      }
    }
    if (currentGroup.length > 0) {
      groupedElements.push(currentGroup);
    }

    const structuredElements = groupedElements.map((group) => {
      // Combine text from group
      const combinedText = group
        .map((el) => el.text || '')
        .join(' ')
        .trim();

      if (!combinedText) {
        return null;
      }

      // Detect headings based on font size
      const avgFontSize = group.reduce((sum, el) => sum + (el.fontSize || 12), 0) / group.length;
      if (avgFontSize > 16) {
        const level = avgFontSize > 22 ? 1 : avgFontSize > 18 ? 2 : 3;
        return {
          type: 'heading',
          level,
          text: combinedText,
          x: Math.min(...group.map((e) => e.x)),
          y: Math.max(...group.map((e) => e.y)),
          width: Math.max(...group.map((e) => e.x + e.width)) - Math.min(...group.map((e) => e.x)),
          height: Math.max(...group.map((e) => e.height)),
        };
      }

      // Detect lists
      const listPattern = /^[\u2022\u2023\u25E6\u2043\u2219\u25AA\u25AB\u25CF\u25CB\u25A0\u25A1]|\d+[\.\)]\s/;
      if (listPattern.test(combinedText.trim())) {
        const items = combinedText
          .split(/\n/)
          .map((item) => item.trim())
          .filter((item) => item.length > 0);
        return {
          type: 'list',
          items,
          text: combinedText,
          x: Math.min(...group.map((e) => e.x)),
          y: Math.max(...group.map((e) => e.y)),
          width: Math.max(...group.map((e) => e.x + e.width)) - Math.min(...group.map((e) => e.x)),
          height: Math.max(...group.map((e) => e.height)),
        };
      }

      // Regular paragraph
      return {
        type: 'paragraph',
        text: combinedText,
        x: Math.min(...group.map((e) => e.x)),
        y: Math.max(...group.map((e) => e.y)),
        width: Math.max(...group.map((e) => e.x + e.width)) - Math.min(...group.map((e) => e.x)),
        height: Math.max(...group.map((e) => e.height)),
      };
    }).filter((el): el is NonNullable<typeof el> => el !== null);

    return {
      ...page,
      elements: structuredElements,
    };
  });

  return { structuredPages };
}
