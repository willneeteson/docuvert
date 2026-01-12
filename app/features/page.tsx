import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import {
  FileText,
  Zap,
  Shield,
  Search,
  Globe,
  Navigation,
  Layers,
  Code,
  Eye,
  Download,
} from 'lucide-react';

const features = [
  {
    category: 'Conversion',
    items: [
      {
        name: 'Structure Preservation',
        description:
          'Maintains document hierarchy, headings, lists, tables, and formatting exactly as intended. No information loss.',
        icon: Layers,
      },
      {
        name: 'Smart Content Detection',
        description:
          'Automatically identifies headings, paragraphs, lists, and other elements for optimal structure.',
        icon: Eye,
      },
      {
        name: 'Metadata Extraction',
        description:
          'Preserves document metadata including author, creation date, and custom properties.',
        icon: FileText,
      },
    ],
  },
  {
    category: 'Performance',
    items: [
      {
        name: 'Lazy Loading',
        description:
          'Pages load only when needed, ensuring fast initial load times even for documents with hundreds of pages.',
        icon: Zap,
      },
      {
        name: 'Virtualization',
        description:
          'Efficient rendering of large document lists with smooth scrolling and minimal memory usage.',
        icon: Navigation,
      },
      {
        name: 'Optimized Search',
        description:
          'Lightning-fast full-text search with debounced queries and efficient indexing.',
        icon: Search,
      },
    ],
  },
  {
    category: 'Accessibility',
    items: [
      {
        name: 'WCAG Compliant',
        description:
          'Fully compliant with Web Content Accessibility Guidelines for inclusive access.',
        icon: Shield,
      },
      {
        name: 'Keyboard Navigation',
        description:
          'Complete keyboard support with shortcuts for navigation and search.',
        icon: Code,
      },
      {
        name: 'Screen Reader Support',
        description:
          'Semantic HTML structure with ARIA labels for optimal screen reader experience.',
        icon: Eye,
      },
    ],
  },
  {
    category: 'User Experience',
    items: [
      {
        name: 'Responsive Design',
        description:
          'Beautiful viewing experience on any device, from mobile phones to large desktop monitors.',
        icon: Globe,
      },
      {
        name: 'Document Outline',
        description:
          'Intelligent sidebar navigation with collapsible document structure for easy browsing.',
        icon: Navigation,
      },
      {
        name: 'Export Options',
        description:
          'Export converted documents in various formats for offline use or sharing.',
        icon: Download,
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
              Powerful Features
            </h1>
            <p className="text-lg text-muted-foreground">
              Everything you need to convert and manage PDF documents efficiently
            </p>
          </div>

          <div className="space-y-16">
            {features.map((section) => (
              <div key={section.category}>
                <h2 className="text-2xl font-semibold mb-8">{section.category}</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((feature) => (
                    <Card key={feature.name} className="p-6">
                      <feature.icon className="h-8 w-8 text-primary mb-4" />
                      <h3 className="text-lg font-semibold mb-2">{feature.name}</h3>
                      <p className="text-muted-foreground text-sm">
                        {feature.description}
                      </p>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
