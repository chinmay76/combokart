import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { CartProvider } from '@/context/CartProvider';
import { SITE_NAME, SITE_TAGLINE } from '@/lib/constants';

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} - ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: 'ComboKart sells seasonal festive combo kits from home. Rakhi kits, Diwali hampers, and more. Delivering across Mumbai with love and care.',
  keywords: ['festive combos', 'rakhi kits', 'diwali hampers', 'gifting', 'mumbai', 'combokart'],
  authors: [{ name: 'ComboKart' }],
  creator: 'ComboKart',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://combokart.in',
    title: SITE_NAME,
    description: SITE_TAGLINE,
    siteName: SITE_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: '#FF9933',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
