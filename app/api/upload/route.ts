import { NextRequest, NextResponse } from 'next/server';
import { processPDF, structureContent } from '@/lib/pdf-processor';

export const runtime = 'nodejs';
export const maxDuration = 300; // 5 minutes for large PDFs
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json(
        { error: 'File must be a PDF' },
        { status: 400 }
      );
    }

    // Process PDF
    const { pages, outline, metadata } = await processPDF(file);
    const { structuredPages } = structureContent(pages);

    // Generate document ID
    const documentId = `${Date.now()}-${Math.random().toString(36).substring(7)}`;

    return NextResponse.json({
      id: documentId,
      filename: file.name,
      title: metadata.Title || file.name.replace('.pdf', ''),
      pages: structuredPages,
      outline,
      metadata,
      totalPages: pages.length,
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('PDF processing error:', error);
    return NextResponse.json(
      { error: 'Failed to process PDF', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
