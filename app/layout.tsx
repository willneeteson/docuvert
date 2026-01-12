import type { Metadata } from "next";
import { Geist_Mono, Average, Rethink_Sans } from "next/font/google";
import "./globals.css";
import { AccessibilityWidget } from "@/components/accessibility-widget";
import { ThemeProvider } from "@/components/theme-provider";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const average = Average({
  variable: "--font-average",
  weight: "400",
  subsets: ["latin"],
});

const rethinkSans = Rethink_Sans({
  variable: "--font-rethink-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Docuvert - PDF to Web Converter",
  description: "Convert your PDF documents into beautiful, accessible web pages with structure preservation and scalable navigation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
      </head>
      <body
        className={`${rethinkSans.variable} ${geistMono.variable} ${average.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <AccessibilityWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
