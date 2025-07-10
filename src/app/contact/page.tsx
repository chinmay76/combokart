import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_LINK, WHATSAPP_LINK } from '@/lib/constants';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with ComboKart. We are here to help with your orders, custom requests, and any questions.',
};

export default function ContactPage() {
  const socialSvg = {
      whatsapp: <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.357 1.846 6.069l-1.225 4.464 4.636-1.219zM8.332 9.553c.075-.232.227-.431.448-.567.231-.145.51-.234.823-.242.279-.008.57.018.828.111.277.1.529.267.728.49.202.221.333.511.372.822.039.311-.05.633-.213.901-.164.27-.404.512-.693.688-.289.176-.619.301-.963.363-.343.062-.699.043-1.037-.054-.337-.097-.656-.272-.93-.513-.274-.24-.5-.544-.663-.889-.163-.345-.245-.725-.237-1.111a1.845 1.845 0 01.359-1.04"/></svg>,
      instagram: <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.441c-3.143 0-3.499.012-4.71.068-2.695.123-3.985 1.42-4.108 4.108-.056 1.21-.067 1.566-.067 4.71s.011 3.499.067 4.71c.123 2.686 1.413 3.985 4.108 4.108 1.21.056 1.566.067 4.71.067s3.499-.011 4.71-.067c2.695-.123 3.985-1.42 4.108-4.108.056-1.21.067-1.566.067-4.71s-.011-3.499-.067-4.71c-.123-2.686-1.413-3.985-4.108-4.108-1.21-.056-1.566-.067-4.71-.067zm0 3.462a5.232 5.232 0 100 10.464 5.232 5.232 0 000-10.464zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg>
  }
  return (
    <div className="container mx-auto max-w-7xl px-4 py-16 sm:py-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight font-headline sm:text-5xl">
          Get in Touch
        </h1>
        <p className="mt-4 text-xl text-muted-foreground">
          We're here for you! How can we help?
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Contact Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-10 h-10 flex-shrink-0">{socialSvg.whatsapp}</div>
              <div>
                <p className="font-semibold text-lg group-hover:text-primary transition-colors">Chat on WhatsApp</p>
                <p className="text-muted-foreground">For the quickest response</p>
              </div>
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 group">
              <Mail className="w-10 h-10 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
               <div>
                <p className="font-semibold text-lg group-hover:text-primary transition-colors">Email Us</p>
                <p className="text-muted-foreground">{CONTACT_EMAIL}</p>
              </div>
            </a>
             <a href={`tel:${CONTACT_PHONE}`} className="flex items-center gap-4 group">
               <Phone className="w-10 h-10 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
               <div>
                <p className="font-semibold text-lg group-hover:text-primary transition-colors">Call Us</p>
                <p className="text-muted-foreground">{CONTACT_PHONE}</p>
              </div>
            </a>
             <div className="flex items-center gap-4">
               <MapPin className="w-10 h-10 flex-shrink-0 text-muted-foreground" />
               <div>
                <p className="font-semibold text-lg">Our Base</p>
                <p className="text-muted-foreground">Kandivali, Mumbai - 400067</p>
              </div>
            </div>
             <a href={INSTAGRAM_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                <div className="w-10 h-10 flex-shrink-0">{socialSvg.instagram}</div>
                <div>
                  <p className="font-semibold text-lg group-hover:text-primary transition-colors">Follow us on Instagram</p>
                  <p className="text-muted-foreground">@combokart.in</p>
                </div>
            </a>
          </CardContent>
        </Card>
        <div className="relative h-96 w-full md:h-full">
            <Image src="https://images.unsplash.com/photo-1599863819864-d4a8e5285747?q=80&w=600" alt="Map of Mumbai" layout="fill" objectFit="cover" className="rounded-xl" data-ai-hint="mumbai map" />
             <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                 <p className="text-white text-2xl font-bold text-center p-4 bg-black/50 rounded-lg">Delivering across Mumbai</p>
            </div>
        </div>
      </div>
    </div>
  );
}
