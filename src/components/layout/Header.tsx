
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Menu, X, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { useCart } from '@/context/CartProvider';
import { NAV_LINKS, SITE_NAME } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export function Header() {
  const { cartCount } = useCart();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const navItems = (
    <>
      {NAV_LINKS.map((link) => (
        <Button key={link.href} asChild variant="ghost" className={cn(pathname === link.href && 'bg-accent/50')}>
          <Link href={link.href}>{link.label}</Link>
        </Button>
      ))}
    </>
  );
  
  const mobileNavItems = (
    <>
      {NAV_LINKS.map((link) => (
        <SheetClose key={link.href} asChild>
           <Link href={link.href} className={cn("block px-4 py-2 text-lg", pathname === link.href && 'bg-accent/50 rounded-md')}>
            {link.label}
          </Link>
        </SheetClose>
      ))}
    </>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label={`${SITE_NAME} homepage`}>
          <Package className="h-8 w-8 animate-logo-spin text-primary" />
          <span className="text-2xl font-bold font-headline">
            <span className="text-foreground">Combo</span><span className="text-primary">Kart</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          {navItems}
        </nav>
        <div className="flex items-center gap-4">
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link href="/cart">
              <ShoppingCart />
              {isClient && cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {cartCount}
                </span>
              )}
              <span className="sr-only">View Cart</span>
            </Link>
          </Button>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs bg-background p-0">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b p-4">
                     <SheetClose asChild>
                       <Link href="/" className="flex items-center gap-2">
                         <Package className="h-7 w-7 text-primary" />
                         <span className="text-xl font-bold">
                            <span className="text-foreground">Combo</span><span className="text-primary">Kart</span>
                         </span>
                       </Link>
                     </SheetClose>
                      <SheetClose asChild>
                         <Button variant="ghost" size="icon">
                           <X/>
                           <span className="sr-only">Close menu</span>
                         </Button>
                      </SheetClose>
                  </div>
                  <nav className="flex flex-col gap-4 p-4">
                    {mobileNavItems}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
