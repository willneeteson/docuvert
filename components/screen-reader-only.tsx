import React from 'react';

/**
 * Screen reader only text component
 * Visually hidden but accessible to screen readers
 */
export function ScreenReaderOnly({ 
  children, 
  as: Component = 'span' 
}: { 
  children: React.ReactNode;
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}) {
  return (
    <Component className="sr-only">
      {children}
    </Component>
  );
}
