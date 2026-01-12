import Link from 'next/link';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileText } from 'lucide-react';

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center py-12">
        <Card className="w-full max-w-md p-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <FileText className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">Sign in to Docuvert</h1>
            <p className="text-muted-foreground mt-2">
              Enter your credentials to access your account
            </p>
          </div>
          <form className="space-y-4" aria-label="Sign in form">
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email <span className="text-destructive" aria-label="required">*</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                required
                aria-required="true"
                aria-describedby="email-description"
                autoComplete="email"
                className="touch-target"
              />
              <span id="email-description" className="sr-only">
                Enter your email address
              </span>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-2">
                Password <span className="text-destructive" aria-label="required">*</span>
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                required
                aria-required="true"
                aria-describedby="password-description"
                autoComplete="current-password"
                className="touch-target"
              />
              <span id="password-description" className="sr-only">
                Enter your password
              </span>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm touch-target cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded w-5 h-5 touch-target" 
                  aria-label="Remember me on this device"
                />
                Remember me
              </label>
              <Link 
                href="/forgot-password" 
                className="text-sm text-primary hover:underline touch-target"
                aria-label="Forgot your password? Reset it here"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" className="w-full touch-target" aria-label="Submit sign in form">
              Sign in
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Don&apos;t have an account? </span>
            <Link href="/sign-up" className="text-primary hover:underline">
              Sign up
            </Link>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
