import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { FileText, Upload, Clock, Search } from 'lucide-react';

// Mock data - replace with actual data fetching
const documents = [
  {
    id: '1',
    title: 'Product Documentation',
    createdAt: '2024-01-15',
    pageCount: 45,
    status: 'processed',
  },
  {
    id: '2',
    title: 'Research Paper',
    createdAt: '2024-01-14',
    pageCount: 23,
    status: 'processing',
  },
  {
    id: '3',
    title: 'User Manual',
    createdAt: '2024-01-13',
    pageCount: 120,
    status: 'processed',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Dashboard</h1>
              <p className="text-muted-foreground mt-2">
                Manage your documents and conversions
              </p>
            </div>
            <Link href="/viewer">
              <Button>
                <Upload className="mr-2 h-4 w-4" />
                Upload PDF
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Documents</p>
                  <p className="text-2xl font-bold mt-1">{documents.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processed</p>
                  <p className="text-2xl font-bold mt-1">
                    {documents.filter((d) => d.status === 'processed').length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Pages</p>
                  <p className="text-2xl font-bold mt-1">
                    {documents.reduce((sum, d) => sum + d.pageCount, 0)}
                  </p>
                </div>
                <Search className="h-8 w-8 text-primary" />
              </div>
            </Card>
          </div>

          {/* Documents List */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-4">Recent Documents</h2>
              <div className="space-y-4">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <h3 className="font-medium">{doc.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {doc.pageCount} pages • {doc.createdAt}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge
                        variant={doc.status === 'processed' ? 'default' : 'secondary'}
                      >
                        {doc.status}
                      </Badge>
                      <Link href={`/viewer?id=${doc.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
