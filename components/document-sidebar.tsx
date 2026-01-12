'use client';

import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ChevronRight, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DocumentOutline } from '@/lib/types';

interface DocumentSidebarProps {
  outline: DocumentOutline[];
  currentPage: number;
  onNavigate: (page: number) => void;
  title: string;
}

export function DocumentSidebar({
  outline,
  currentPage,
  onNavigate,
  title,
}: DocumentSidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpand = (title: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(title)) {
      newExpanded.delete(title);
    } else {
      newExpanded.add(title);
    }
    setExpandedItems(newExpanded);
  };

  const renderOutlineItem = (item: DocumentOutline, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.has(item.title);
    const isActive = item.page === currentPage;

    return (
      <div key={`${item.title}-${item.page}`}>
        <div
          className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer transition-colors',
            'hover:bg-accent',
            isActive && 'bg-accent font-medium',
            depth > 0 && 'ml-4'
          )}
          style={{ paddingLeft: `${depth * 16 + 12}px` }}
          onClick={() => {
            onNavigate(item.page);
            if (hasChildren) {
              toggleExpand(item.title);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label={`Navigate to ${item.title} on page ${item.page}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate(item.page);
              if (hasChildren) {
                toggleExpand(item.title);
              }
            }
          }}
        >
          {hasChildren && (
            <ChevronRight
              className={cn(
                'h-4 w-4 transition-transform',
                isExpanded && 'rotate-90'
              )}
            />
          )}
          {!hasChildren && <div className="w-4" />}
          <FileText className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-sm flex-1 truncate">{item.title}</span>
          <span className="text-xs text-muted-foreground">{item.page}</span>
        </div>
        {hasChildren && isExpanded && (
          <div className="ml-4">
            {item.children!.map((child) => renderOutlineItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-64 border-r bg-sidebar h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="font-semibold text-sm mb-1">Contents</h2>
        <p className="text-xs text-muted-foreground truncate">{title}</p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-1">
          {outline.length > 0 ? (
            outline.map((item) => renderOutlineItem(item))
          ) : (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
              No outline available
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
