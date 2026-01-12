import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
} from 'lucide-react';

export default function Home() {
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
                  We are a collective of builders, thinkers, and creators working to design technology that earns trust, amplifies human potential, and makes life meaningfully better.
                </p>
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
