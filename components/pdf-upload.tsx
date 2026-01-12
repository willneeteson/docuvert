'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Upload, FileText, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { PDFDocument, ProcessingProgress } from '@/lib/types';

interface PDFUploadProps {
  onDocumentProcessed: (document: PDFDocument) => void;
}

export function PDFUpload({ onDocumentProcessed }: PDFUploadProps) {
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

      setTimeout(() => {
        onDocumentProcessed(document);
        setIsProcessing(false);
        setProgress(null);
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
    <div className="flex items-center justify-center min-h-screen p-8 bg-gradient-to-b from-background via-background to-muted/20">
      <Card className="w-full max-w-2xl p-12 border-border/50 shadow-2xl glass backdrop-blur-xl">
        <div className="space-y-8">
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-semibold tracking-tight">Docuvert</h1>
            <p className="text-lg text-muted-foreground font-light">
              Convert your PDF documents into beautiful, accessible web pages
            </p>
          </div>

          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cn(
              'border-2 border-dashed rounded-3xl p-16 text-center transition-all duration-300',
              isDragging
                ? 'border-primary bg-primary/5 scale-[1.02] shadow-xl'
                : 'border-border/50 hover:border-primary/50 hover:bg-accent/30',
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
                  <div className="relative">
                    <Loader2 className="h-16 w-16 animate-spin text-primary" />
                    <div className="absolute inset-0 rounded-full border-4 border-primary/20"></div>
                  </div>
                </div>
                {progress && (
                  <div className="space-y-3 max-w-md mx-auto">
                    <p className="text-base font-medium">{progress.message}</p>
                    <Progress value={progress.progress} className="w-full h-2 rounded-full" />
                    <p className="text-sm text-muted-foreground">{progress.progress}%</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-center">
                  <div className="rounded-full bg-gradient-to-br from-primary/10 to-primary/5 p-6 ring-4 ring-primary/5">
                    <Upload className="h-10 w-10 text-primary" />
                  </div>
                </div>
                <div>
                  <p className="text-xl font-medium mb-2 tracking-tight">
                    Drop your PDF here, or{' '}
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="text-primary hover:underline font-semibold transition-all duration-200"
                    >
                      browse
                    </button>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Supports large documents with complex structures
                  </p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-4 flex items-start gap-3">
              <X className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-destructive">Error</p>
                <p className="text-sm text-destructive/80 mt-1">{error}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setError(null)}
                aria-label="Dismiss error"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
