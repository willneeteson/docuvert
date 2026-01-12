export interface PDFPage {
  pageNumber: number;
  content: string;
  elements: PDFElement[];
  width: number;
  height: number;
}

export interface PDFElement {
  type: 'heading' | 'paragraph' | 'list' | 'table' | 'image' | 'code';
  level?: number; // For headings (1-6)
  text?: string;
  items?: string[]; // For lists
  rows?: string[][]; // For tables
  src?: string; // For images
  language?: string; // For code blocks
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PDFDocument {
  id: string;
  filename: string;
  title: string;
  pages: PDFPage[];
  outline: DocumentOutline[];
  metadata: {
    author?: string;
    subject?: string;
    creator?: string;
    producer?: string;
    creationDate?: string;
    modificationDate?: string;
  };
  totalPages: number;
  createdAt: string;
}

export interface DocumentOutline {
  title: string;
  page: number;
  level: number;
  children?: DocumentOutline[];
}

export interface ProcessingProgress {
  stage: 'uploading' | 'parsing' | 'extracting' | 'processing' | 'complete' | 'error';
  progress: number;
  message: string;
}
