'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import {
  FileText,
  Zap,
  Shield,
  Search,
  Globe,
  ArrowRight,
  Check,
  Sparkles,
  Upload,
  Loader2,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PDFDocument, ProcessingProgress } from '@/lib/types';

export default function Home() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<ProcessingProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    setIsProcessing(true);
    setError(null);
    setProgress({
      stage: 'uploading',
      progress: 0,
      message: 'Uploading file...',
    });

    try {
      const formData = new FormData();
      formData.append('file', file);

      setProgress({
        stage: 'parsing',
        progress: 30,
        message: 'Parsing PDF structure...',
      });

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to process PDF');
      }

      setProgress({
        stage: 'processing',
        progress: 80,
        message: 'Processing content...',
      });

      const document: PDFDocument = await response.json();

      setProgress({
        stage: 'complete',
        progress: 100,
        message: 'Complete!',
      });

      // Store document in sessionStorage and redirect to viewer
      setTimeout(() => {
        sessionStorage.setItem('pdfDocument', JSON.stringify(document));
        router.push('/viewer');
      }, 500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process PDF');
      setIsProcessing(false);
      setProgress({
        stage: 'error',
        progress: 0,
        message: 'Error processing PDF',
      });
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1" role="main" aria-label="Main content">
        {/* Hero Section - Microsoft AI / Claude style */}
        <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="mx-auto max-w-4xl">
              <div className="text-center">
                <h1 className="text-6xl sm:text-7xl lg:text-8xl font-normal tracking-[-0.04em] leading-[1.05] mb-8 text-foreground" style={{ fontFamily: 'var(--font-average), serif' }}>
                  <span className="italic font-normal">Accessible</span>
                  <br />
                  Intelligence
          </h1>
                <p className="text-xl sm:text-2xl leading-relaxed text-muted-foreground max-w-3xl mx-auto font-normal mb-12 px-4">
                  Convert your PDF documents into beautiful, accessible web pages with structure preservation and scalable navigation.
                </p>
                
                {/* File Upload Section */}
                <div className="mb-12 max-w-2xl mx-auto">
                  <div
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    className={cn(
                      'border-2 border-dashed rounded-sm p-12 text-center transition-all duration-200',
                      isDragging
                        ? 'border-foreground bg-muted/30'
                        : 'border-border/50 hover:border-foreground/30 hover:bg-muted/10',
                      isProcessing && 'pointer-events-none opacity-60'
                    )}
                    role="button"
                    tabIndex={0}
                    aria-label="Upload PDF file"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        fileInputRef.current?.click();
                      }
                    }}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleFileInput}
                      className="hidden"
                      aria-label="Select PDF file"
                    />

                    {isProcessing ? (
                      <div className="space-y-6">
                        <div className="flex justify-center">
                          <Loader2 className="h-8 w-8 animate-spin text-foreground" />
                        </div>
                        {progress && (
                          <div className="space-y-3 max-w-md mx-auto">
                            <p className="text-base font-normal text-foreground">{progress.message}</p>
                            <Progress value={progress.progress} className="w-full h-1 rounded-full" />
                            <p className="text-sm text-muted-foreground">{progress.progress}%</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div className="flex justify-center">
                          <div className="rounded-sm bg-muted/20 p-4">
                            <Upload className="h-6 w-6 text-foreground" />
                          </div>
                        </div>
                        <div>
                          <p className="text-lg font-normal mb-2 text-foreground">
                            Drop your PDF here, or{' '}
                            <button
                              onClick={() => fileInputRef.current?.click()}
                              className="text-foreground hover:underline font-normal transition-all duration-150 underline-offset-4"
                            >
                              browse
                            </button>
                          </p>
                          <p className="text-sm text-muted-foreground font-normal">
                            Supports large documents with complex structures
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="mt-4 rounded-sm bg-destructive/10 border border-destructive/20 p-4 flex items-start gap-3">
                      <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-normal text-destructive">Error</p>
                        <p className="text-sm text-destructive/80 mt-1">{error}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setError(null)}
                        aria-label="Dismiss error"
                        className="h-6 w-6"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/sign-up">
                    <Button size="lg" className="text-base px-8 py-3 h-auto rounded-sm bg-foreground text-background hover:bg-foreground/90 transition-colors duration-150 border-0 font-normal">
                      Get started
                    </Button>
                  </Link>
                  <Link href="/features">
                    <Button variant="outline" size="lg" className="text-base px-8 py-3 h-auto rounded-sm border border-foreground/30 hover:bg-muted/30 transition-colors duration-150 font-normal">
                      Learn more
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Products - Microsoft AI style */}
        <section className="py-24 sm:py-32 relative bg-background border-t border-border/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] mb-6 text-foreground" style={{ fontFamily: 'var(--font-average), serif' }}>
                Core products and experiences
              </h2>
              <p className="text-lg sm:text-xl text-muted-foreground font-normal max-w-4xl leading-relaxed">
                Our major products include PDF conversion, document management, accessibility tools, and enterprise solutions. Our mission is to build state-of-the-art document processing and create accessible experiences for everyone.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: 'Structure Preservation',
                  description:
                    'Maintains document hierarchy, headings, lists, and formatting exactly as intended.',
                  icon: FileText,
                },
                {
                  name: 'Lightning Fast',
                  description:
                    'Optimized performance with lazy loading and virtualization for instant access to large documents.',
                  icon: Zap,
                },
                {
                  name: 'Fully Accessible',
                  description:
                    'WCAG compliant with keyboard navigation, screen reader support, and semantic HTML.',
                  icon: Shield,
                },
                {
                  name: 'Smart Search',
                  description:
                    'Full-text search with highlighting to quickly find what you need in any document.',
                  icon: Search,
                },
              ].map((feature) => (
                <div 
                  key={feature.name} 
                  className="group"
                >
                  <div className="mb-6">
                    <feature.icon className="h-7 w-7 text-foreground" />
                  </div>
                  <h3 className="text-xl font-normal mb-4 tracking-[-0.02em] text-foreground leading-tight">{feature.name}</h3>
                  <p className="text-muted-foreground leading-relaxed text-base font-normal">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest News Section - Microsoft AI style */}
        <section className="py-24 sm:py-32 relative bg-background border-t border-border/20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-16">
              <h2 className="text-4xl sm:text-5xl font-normal tracking-[-0.03em] mb-4 text-foreground" style={{ fontFamily: 'var(--font-average), serif' }}>
                Latest news
              </h2>
              <p className="text-lg text-muted-foreground italic font-normal">
                Stories. Updates. Perspectives.
          </p>
        </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'New Accessibility Features',
                  category: 'announcements',
                  readTime: '5 min read',
                },
                {
                  title: 'PDF Processing Improvements',
                  category: 'updates',
                  readTime: '3 min read',
                },
                {
                  title: 'Government Compliance Guide',
                  category: 'resources',
                  readTime: '10 min read',
                },
              ].map((item) => (
                <div key={item.title} className="group cursor-pointer">
                  <div className="aspect-[4/3] bg-muted/20 mb-6 rounded-sm border border-border/10"></div>
                  <div className="mb-3">
                    <span className="text-sm text-muted-foreground uppercase tracking-wide font-normal">{item.category}</span>
                  </div>
                  <h3 className="text-xl font-normal mb-2 text-foreground tracking-[-0.01em] leading-tight group-hover:underline transition-all duration-150">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-normal">{item.readTime}</p>
                </div>
              ))}
            </div>
        </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
