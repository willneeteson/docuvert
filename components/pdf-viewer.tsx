'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { ChevronUp, ChevronDown, Search, BookOpen, ArrowLeft } from 'lucide-react';
import type { PDFDocument, PDFPage } from '@/lib/types';
import { cn } from '@/lib/utils';
import { LazyPage } from './lazy-page';

interface PDFViewerProps {
  document: PDFDocument;
  onPageChange?: (page: number) => void;
  currentPage?: number;
  onBack?: () => void;
}

export function PDFViewer({ document, onPageChange, currentPage: externalCurrentPage, onBack }: PDFViewerProps) {
  const [internalCurrentPage, setInternalCurrentPage] = useState(1);
  const currentPage = externalCurrentPage ?? internalCurrentPage;
  
  const setCurrentPage = useCallback((page: number) => {
    setInternalCurrentPage(page);
    onPageChange?.(page);
  }, [onPageChange]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const pageRefs = useRef<Map<number, HTMLElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToPage = useCallback((pageNumber: number) => {
    const pageElement = pageRefs.current.get(pageNumber);
    if (pageElement && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const pageRect = pageElement.getBoundingClientRect();
      const scrollTop = containerRef.current.scrollTop + pageRect.top - containerRect.top - 100;
      
      containerRef.current.scrollTo({
        top: scrollTop,
        behavior: 'smooth',
      });
      setCurrentPage(pageNumber);
    }
  }, [setCurrentPage]);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const scrollTop = container.scrollTop;
    const containerHeight = container.clientHeight;
    const viewportCenter = scrollTop + containerHeight / 2;

    // Find which page is currently in view
    let closestPage = 1;
    let closestDistance = Infinity;

    pageRefs.current.forEach((element, pageNumber) => {
      const rect = element.getBoundingClientRect();
      const elementTop = element.offsetTop;
      const elementBottom = elementTop + rect.height;
      const distance = Math.abs(viewportCenter - (elementTop + elementBottom) / 2);

      if (distance < closestDistance) {
        closestDistance = distance;
        closestPage = pageNumber;
      }
    });

    setCurrentPage(closestPage);
  }, [setCurrentPage]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  // Sync with external page changes
  useEffect(() => {
    if (externalCurrentPage && externalCurrentPage !== currentPage) {
      // Use requestAnimationFrame to avoid setState in effect
      requestAnimationFrame(() => {
        scrollToPage(externalCurrentPage);
      });
    }
  }, [externalCurrentPage, currentPage, scrollToPage]);

  const renderElement = (element: {
    type: string;
    level?: number;
    text?: string | React.ReactNode;
    items?: string[];
  }, index: number) => {
    const elementId = `element-${element.type}-${index}`;
    
    switch (element.type) {
      case 'heading':
        const HeadingTag = `h${element.level || 2}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
        return (
          <HeadingTag
            key={index}
            id={elementId}
            className={cn(
              'font-semibold mb-4 mt-8 first:mt-0 scroll-mt-20',
              element.level === 1 && 'text-3xl',
              element.level === 2 && 'text-2xl',
              element.level === 3 && 'text-xl',
              'text-foreground'
            )}
            tabIndex={-1}
          >
            {element.text}
          </HeadingTag>
        );

      case 'list':
        return (
          <ul 
            key={index} 
            className="list-disc list-inside mb-4 ml-4 space-y-1"
            role="list"
          >
            {element.items?.map((item: string, i: number) => (
              <li key={i} className="text-foreground/90" role="listitem">
                {item}
              </li>
            ))}
          </ul>
        );

      case 'paragraph':
        return (
          <p 
            key={index} 
            className="mb-4 leading-7 text-foreground/90"
            role="paragraph"
          >
            {element.text}
          </p>
        );

      default:
        return (
          <p 
            key={index} 
            className="mb-4 text-foreground/90"
            role="paragraph"
          >
            {element.text}
          </p>
        );
    }
  };

  const highlightText = useCallback((text: string, query: string) => {
    if (!query.trim()) return text;
    
    // Escape special regex characters
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 dark:bg-yellow-900" aria-label={`Search match: ${part}`}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return; // Don't interfere with input fields
      
      if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        scrollToPage(Math.min(document.totalPages, currentPage + 1));
      } else if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        scrollToPage(Math.max(1, currentPage - 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, document.totalPages, scrollToPage]);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Toolbar */}
        <div 
          className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-6 py-3 flex items-center justify-between"
          role="toolbar"
          aria-label="Document navigation toolbar"
        >
          <div className="flex items-center gap-4">
            {onBack && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onBack}
                aria-label="Go back to upload page"
                title="Back to upload"
                className="touch-target"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">Go back</span>
              </Button>
            )}
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
              <span className="font-medium">{document.title}</span>
            </div>
            <div className="text-sm text-muted-foreground" aria-live="polite" aria-atomic="true">
              Page <span aria-label={`Page ${currentPage}`}>{currentPage}</span> of <span aria-label={`Total pages ${document.totalPages}`}>{document.totalPages}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <label htmlFor="document-search" className="sr-only">
                Search document content
              </label>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
              <input
                id="document-search"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm border rounded-md bg-background focus:outline-none focus:ring-3 focus:ring-ring touch-target min-h-[44px]"
                aria-label="Search document content"
                aria-describedby="search-description"
                aria-controls="document-content"
              />
              <span id="search-description" className="sr-only">
                Search through document content. Results will be highlighted.
              </span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scrollToPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              aria-label={`Go to previous page, currently on page ${currentPage}`}
              aria-disabled={currentPage === 1}
              title="Previous page (Ctrl+↑)"
              className="touch-target"
            >
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Previous page</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => scrollToPage(Math.min(document.totalPages, currentPage + 1))}
              disabled={currentPage === document.totalPages}
              aria-label={`Go to next page, currently on page ${currentPage}`}
              aria-disabled={currentPage === document.totalPages}
              title="Next page (Ctrl+↓)"
              className="touch-target"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Next page</span>
            </Button>
          </div>
        </div>

        {/* Document Content */}
        <ScrollArea ref={containerRef} className="flex-1">
          <div id="document-content" className="max-w-4xl mx-auto px-8 py-12" role="region" aria-label="Document content">
            {document.pages.map((page: PDFPage) => (
              <LazyPage key={page.pageNumber} pageNumber={page.pageNumber}>
                <article
                  ref={(el) => {
                    if (el) pageRefs.current.set(page.pageNumber, el);
                  }}
                  className="mb-16 min-h-[800px] bg-background rounded-lg p-8 shadow-sm"
                  data-page={page.pageNumber}
                  aria-label={`Page ${page.pageNumber} of ${document.totalPages}`}
                  role="article"
                  aria-setsize={document.totalPages}
                  aria-posinset={page.pageNumber}
                >
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    {page.elements.length > 0 ? (
                      page.elements.map((element, index) => {
                        const elementWithHighlight = {
                          ...element,
                          text: searchQuery
                            ? highlightText(element.text || '', searchQuery)
                            : element.text,
                        };
                        return renderElement(elementWithHighlight, index);
                      })
                    ) : (
                      <p className="text-muted-foreground">No content available for this page.</p>
                    )}
                  </div>
                </article>
              </LazyPage>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
