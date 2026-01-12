import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { FileText, Target, Users, Zap } from 'lucide-react';

const values = [
  {
    name: 'Accessibility First',
    description:
      'We believe information should be accessible to everyone, regardless of ability or device.',
    icon: FileText,
  },
  {
    name: 'Performance',
    description:
      'Speed matters. We optimize every aspect of our platform for the best possible experience.',
    icon: Zap,
  },
  {
    name: 'User-Centric',
    description:
      'Our users are at the heart of everything we do. We build features that solve real problems.',
    icon: Users,
  },
  {
    name: 'Innovation',
    description:
      'We continuously push the boundaries of what\'s possible with PDF conversion technology.',
    icon: Target,
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mx-auto max-w-3xl mb-16">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              About Docuvert
            </h1>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <p className="text-lg text-muted-foreground mb-4">
                Docuvert was born from a simple observation: PDFs are everywhere, but they&apos;re
                not always accessible or easy to navigate on the web. We set out to change that.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Our mission is to make document conversion seamless, preserving the structure and
                meaning of your content while making it accessible to everyone. Whether you&apos;re
                converting a technical manual, a research paper, or a business report, Docuvert
                ensures your documents look great and work perfectly on any device.
              </p>
              <p className="text-lg text-muted-foreground">
                Built with modern web technologies and a focus on performance, accessibility, and
                user experience, Docuvert is trusted by individuals and organizations worldwide
                to convert and manage their PDF documents.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold mb-8 text-center">Our Values</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {values.map((value) => (
                <Card key={value.name} className="p-6">
                  <value.icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{value.name}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
