import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';

const accessibilityFeatures = [
  {
    title: 'WCAG 2.1 AAA Compliance',
    description: 'Meets the highest level of accessibility standards for government websites.',
  },
  {
    title: 'Keyboard Navigation',
    description: 'Full keyboard support with skip links, focus indicators, and keyboard shortcuts.',
  },
  {
    title: 'Screen Reader Support',
    description: 'Comprehensive ARIA labels, semantic HTML, and live regions for screen reader users.',
  },
  {
    title: 'High Contrast Mode',
    description: 'Supports system high contrast preferences for users with visual impairments.',
  },
  {
    title: 'Reduced Motion',
    description: 'Respects prefers-reduced-motion for users sensitive to animations.',
  },
  {
    title: 'Touch Targets',
    description: 'All interactive elements meet the minimum 44x44px touch target size requirement.',
  },
  {
    title: 'Color Contrast',
    description: 'Text meets WCAG AAA contrast ratios (7:1 for normal text, 4.5:1 for large text).',
  },
  {
    title: 'Form Accessibility',
    description: 'Proper labels, error messages, and autocomplete attributes for all form fields.',
  },
];

export default function AccessibilityPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1" role="main" aria-label="Accessibility information">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              Accessibility Statement
            </h1>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              Docuvert is committed to ensuring digital accessibility for people with disabilities.
              We continually improve the user experience for everyone and apply relevant accessibility standards.
            </p>
          </div>

          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Conformance Status</h2>
            <p className="text-muted-foreground mb-4">
              The Web Content Accessibility Guidelines (WCAG) defines requirements for designers
              and developers to improve accessibility for people with disabilities. It defines three
              levels of conformance: Level A, Level AA, and Level AAA.
            </p>
            <p className="text-muted-foreground">
              Docuvert is <strong>partially conformant</strong> with WCAG 2.1 level AAA.
              Partially conformant means that some parts of the content do not fully conform to
              the accessibility standard. We are actively working to improve accessibility across
              all features.
            </p>
          </Card>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6">Accessibility Features</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {accessibilityFeatures.map((feature) => (
                <Card key={feature.title} className="p-6">
                  <div className="flex items-start gap-3">
                    <Check className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4">Keyboard Shortcuts</h2>
            <dl className="space-y-3">
              <div>
                <dt className="font-semibold mb-1">Ctrl/Cmd + ↑</dt>
                <dd className="text-muted-foreground">Navigate to previous page</dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Ctrl/Cmd + ↓</dt>
                <dd className="text-muted-foreground">Navigate to next page</dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Tab</dt>
                <dd className="text-muted-foreground">Navigate between interactive elements</dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Enter/Space</dt>
                <dd className="text-muted-foreground">Activate buttons and links</dd>
              </div>
              <div>
                <dt className="font-semibold mb-1">Escape</dt>
                <dd className="text-muted-foreground">Close modals and dropdowns</dd>
              </div>
            </dl>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Feedback</h2>
            <p className="text-muted-foreground mb-4">
              We welcome your feedback on the accessibility of Docuvert. If you encounter
              accessibility barriers, please contact us:
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Email: accessibility@docuvert.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Postal address: [Your Address]</li>
            </ul>
            <p className="text-muted-foreground mt-4">
              We aim to respond to feedback within 5 business days.
            </p>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
