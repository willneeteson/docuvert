'use client';

import { useState, useEffect } from 'react';
import { PDFUpload } from '@/components/pdf-upload';
import { PDFViewer } from '@/components/pdf-viewer';
import { DocumentSidebar } from '@/components/document-sidebar';
import { Navbar } from '@/components/navbar';
import type { PDFDocument } from '@/lib/types';

export default function ViewerPage() {
  const [document, setDocument] = useState<PDFDocument | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Load document from sessionStorage on mount (from landing page upload)
  useEffect(() => {
    const storedDocument = sessionStorage.getItem('pdfDocument');
    if (storedDocument) {
      try {
        const parsed = JSON.parse(storedDocument);
        setDocument(parsed);
        sessionStorage.removeItem('pdfDocument'); // Clear after loading
      } catch (e) {
        console.error('Failed to parse stored document', e);
      }
    }
  }, []);

  const handleBack = () => {
    setDocument(null);
    setCurrentPage(1);
  };

  if (!document) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <PDFUpload onDocumentProcessed={setDocument} />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <DocumentSidebar
          outline={document.outline}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          title={document.title}
        />
        <PDFViewer 
          document={document} 
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onBack={handleBack}
        />
      </div>
    </div>
  );
}
