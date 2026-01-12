import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for trying out Docuvert',
    features: [
      'Up to 10 documents per month',
      'Basic PDF conversion',
      'Standard support',
      'Community access',
    ],
    cta: 'Get started',
    popular: false,
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For professionals and small teams',
    features: [
      'Unlimited documents',
      'Advanced structure detection',
      'Priority support',
      'Custom branding',
      'API access',
      'Export options',
    ],
    cta: 'Start free trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Everything in Pro',
      'Dedicated support',
      'Custom integrations',
      'SLA guarantee',
      'On-premise deployment',
      'Advanced security',
    ],
    cta: 'Contact sales',
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="mx-auto max-w-3xl text-center mb-20">
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-4">
              Simple, transparent pricing
            </h1>
            <p className="text-xl text-muted-foreground font-light">
              Choose the plan that&apos;s right for you. All plans include our core features.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {plans.map((plan, index) => (
              <Card
                key={plan.name}
                className={`p-10 relative transition-all duration-300 hover-lift ${
                  plan.popular 
                    ? 'border-primary/50 border-2 shadow-xl scale-105 bg-gradient-to-br from-card to-card/50' 
                    : 'border-border/50 hover:border-border/80'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 right-6 rounded-full px-4 py-1 shadow-lg">
                    Popular
                  </Badge>
                )}
                <div className="mb-8">
                  <h3 className="text-2xl font-semibold mb-3 tracking-tight">{plan.name}</h3>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>
                    {plan.price !== 'Custom' && (
                      <span className="text-muted-foreground text-lg">/month</span>
                    )}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {plan.description}
                  </p>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="mt-0.5 flex-shrink-0">
                        <Check className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.name === 'Enterprise' ? '/contact' : '/sign-up'}>
                  <Button
                    className={`w-full rounded-full h-12 transition-all duration-300 ${
                      plan.popular 
                        ? 'shadow-lg hover:shadow-xl' 
                        : 'border-2 hover:bg-accent/50'
                    }`}
                    variant={plan.popular ? 'default' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-4">
              All plans include a 14-day free trial. No credit card required.
            </p>
            <Link href="/contact" className="text-primary hover:underline">
              Contact us for enterprise pricing
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
