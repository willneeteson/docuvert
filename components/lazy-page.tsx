'use client';

import { useState, useEffect, useRef, ReactNode } from 'react';

interface LazyPageProps {
  children: ReactNode;
  pageNumber: number;
  threshold?: number;
}

export function LazyPage({ children, pageNumber, threshold = 500 }: LazyPageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!elementRef.current) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (!hasLoaded) {
              setHasLoaded(true);
            }
          }
        });
      },
      {
        rootMargin: `${threshold}px`,
        threshold: 0.01,
      }
    );

    observerRef.current.observe(elementRef.current);

    return () => {
      if (observerRef.current && elementRef.current) {
        observerRef.current.unobserve(elementRef.current);
      }
    };
  }, [threshold, hasLoaded]);

  return (
    <div ref={elementRef} data-page={pageNumber}>
      {hasLoaded ? children : (
        <div className="min-h-[800px] flex items-center justify-center">
          <div className="text-muted-foreground">Loading page {pageNumber}...</div>
        </div>
      )}
    </div>
  );
}
