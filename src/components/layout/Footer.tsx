import Link from 'next/link';
import { CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_LINK, LEGAL_LINKS, NAV_LINKS, SITE_NAME, WHATSAPP_LINK } from '@/lib/constants';
import { Button } from '../ui/button';

export function Footer() {
    const currentYear = new Date().getFullYear();

    const socialIcons = (
        <div className="flex items-center space-x-4">
             <Button asChild variant="ghost" size="icon">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.069l-1.225 4.464 4.636-1.219zM8.332 9.553c.075-.232.227-.431.448-.567.231-.145.51-.234.823-.242.279-.008.57.018.828.111.277.1.529.267.728.49.202.221.333.511.372.822.039.311-.05.633-.213.901-.164.27-.404.512-.693.688-.289.176-.619.301-.963.363-.343.062-.699.043-1.037-.054-.337-.097-.656-.272-.93-.513-.274-.24-.5-.544-.663-.889-.163-.345-.245-.725-.237-1.111a1.845 1.845 0 01.359-1.04"/></svg>
                </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
                <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" aria-label="Follow on Instagram">
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.441c-3.143 0-3.499.012-4.71.068-2.695.123-3.985 1.42-4.108 4.108-.056 1.21-.067 1.566-.067 4.71s.011 3.499.067 4.71c.123 2.686 1.413 3.985 4.108 4.108 1.21.056 1.566.067 4.71.067s3.499-.011 4.71-.067c2.695-.123 3.985-1.42 4.108-4.108.056-1.21.067-1.566.067-4.71s-.011-3.499-.067-4.71c-.123-2.686-1.413-3.985-4.108-4.108-1.21-.056-1.566-.067-4.71-.067zm0 3.462a5.232 5.232 0 100 10.464 5.232 5.232 0 000-10.464zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
                </a>
            </Button>
        </div>
    );

    return (
        <footer className="bg-secondary/70">
            <div className="container mx-auto max-w-7xl px-4 py-8 sm:py-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    <div>
                        <h2 className="text-2xl font-bold font-headline">
                            <span className="text-foreground">Combo</span><span className="text-primary">Kart</span>
                        </h2>
                        <p className="mt-2 text-muted-foreground">Festive Combos. Delivered with Love.</p>
                        <div className="mt-4">
                            {socialIcons}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-2">
                        <div className="col-span-2 sm:col-span-1">
                            <p className="font-semibold text-foreground">Quick Links</p>
                            <ul className="mt-4 space-y-2">
                                {NAV_LINKS.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="hover:text-primary transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-foreground">Legal</p>
                            <ul className="mt-4 space-y-2">
                                {LEGAL_LINKS.map(link => (
                                    <li key={link.href}>
                                        <Link href={link.href} className="hover:text-primary transition-colors">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <p className="font-semibold text-foreground">Contact Us</p>
                            <ul className="mt-4 space-y-2">
                                <li><a href={`tel:${CONTACT_PHONE}`} className="hover:text-primary transition-colors">{CONTACT_PHONE}</a></li>
                                <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary transition-colors">{CONTACT_EMAIL}</a></li>
                                <li className="text-muted-foreground">Mumbai, India</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {currentYear} {SITE_NAME}. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
