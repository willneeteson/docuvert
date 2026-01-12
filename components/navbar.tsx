'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { FileText, Menu, User, LogOut, Settings, CreditCard } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'About', href: '/about' },
];

export function Navbar() {
  const pathname = usePathname();
  const isAuthenticated = false; // TODO: Replace with actual auth check

  return (
    <nav 
      className="sticky top-0 z-50 border-b border-border/20 bg-background"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link 
              href="/" 
              className="flex items-center gap-2.5 group touch-target"
              aria-label="Docuvert home"
            >
              <span className="text-lg font-normal tracking-tight text-foreground">Docuvert</span>
            </Link>
            <ul className="ml-12 hidden items-center space-x-8 md:flex" role="list">
              {navigation.map((item) => (
                <li key={item.name} role="listitem">
                  <Link
                    href={item.href}
                    className={cn(
                      'text-sm font-normal transition-colors duration-150 touch-target',
                      pathname === item.href
                        ? 'text-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    )}
                    aria-current={pathname === item.href ? 'page' : undefined}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" size="sm" className="rounded-full touch-target" aria-label="Go to dashboard">
                    Dashboard
                  </Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      className="relative h-11 w-11 rounded-full hover:bg-accent/50 transition-all duration-200 touch-target"
                      aria-label="User account menu"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      <Avatar className="h-9 w-9 ring-2 ring-border/50" aria-hidden="true">
                        <AvatarFallback className="text-xs font-semibold">U</AvatarFallback>
                      </Avatar>
                      <span className="sr-only">User account menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 rounded-2xl border-border/50 shadow-xl" align="end">
                    <DropdownMenuLabel className="font-semibold">My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="rounded-lg">
                      <Link href="/dashboard" className="flex items-center">
                        <FileText className="mr-2 h-4 w-4" />
                        Documents
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="rounded-lg">
                      <Link href="/settings" className="flex items-center">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="rounded-lg">
                      <Link href="/billing" className="flex items-center">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Billing
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="rounded-lg">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button variant="ghost" size="sm" className="rounded-sm touch-target font-normal" aria-label="Sign in to your account">
                    Sign in
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button size="sm" className="rounded-sm px-6 bg-foreground text-background hover:bg-foreground/90 transition-colors duration-150 touch-target border-0 font-normal" aria-label="Get started with Docuvert">
                    Get started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
