'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { LoaderCircle, Search, Share2, Info, Frown } from 'lucide-react';
import type { TrackingResult } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { generateWhatsAppDeliveryMessage } from '@/utils/whatsapp';
import { getTrackingInfoAction } from '@/app/track-order/actions';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

type TrackOrderProps = {
    initialOrderId?: string;
    initialTrackingResult?: TrackingResult | null;
}

const containerStyle = {
  width: '100%',
  height: '250px'
};

// A simple map of cities to coordinates for the demo
const cityCoordinates: {[key: string]: {lat: number, lng: number}} = {
    'kandivali': { lat: 19.2083, lng: 72.8467 },
    'mumbai': { lat: 19.0760, lng: 72.8777 },
    'delhi': { lat: 28.7041, lng: 77.1025 },
    'bangalore': { lat: 12.9716, lng: 77.5946 },
    'kolkata': { lat: 22.5726, lng: 88.3639 },
    'chennai': { lat: 13.0827, lng: 80.2707 },
};
const defaultLocation = cityCoordinates['kandivali'];


export function TrackOrder({ initialOrderId = '', initialTrackingResult = null }: TrackOrderProps) {
    const [orderId, setOrderId] = useState(initialOrderId);
    const [isLoading, setIsLoading] = useState(false);
    const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(initialTrackingResult);
    const [error, setError] = useState<string | null>(initialTrackingResult && !initialTrackingResult.success ? initialTrackingResult.message : null);
    const [mapCenter, setMapCenter] = useState<{lat: number, lng: number} | null>(null);

    const hasApiKey = !!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
    });

    useEffect(() => {
        if (trackingResult?.success) {
            if (trackingResult.currentLocation) {
                const locationStr = trackingResult.currentLocation.toLowerCase();
                const foundCity = Object.keys(cityCoordinates).find(city => locationStr.includes(city));
                if (foundCity) {
                    setMapCenter(cityCoordinates[foundCity]);
                    return;
                }
            }
            // Default to Kandivali if no location or no match
            setMapCenter(defaultLocation);
        } else {
            setMapCenter(null);
        }
    }, [trackingResult]);

    const handleTrackOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderId) {
            setError('Please enter an Order ID.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setTrackingResult(null);

        const result = await getTrackingInfoAction(orderId);
        
        if (result.success) {
            setTrackingResult(result);
        } else {
            setError(result.message || 'An unknown error occurred.');
        }

        setIsLoading(false);
    };
    
    const handleShare = () => {
        if (!trackingResult?.success || !trackingResult.trackingLink) return;

        const url = generateWhatsAppDeliveryMessage({
            orderId: trackingResult.orderId || orderId,
            courierName: trackingResult.courierName || 'our courier',
            trackingLink: trackingResult.trackingLink,
            customerNumber: '91' // Placeholder - replace with actual customer number
        });
        window.open(url, '_blank');
    }

    return (
        <div className="max-w-2xl mx-auto">
            {!trackingResult?.success && (
                <>
                    <form onSubmit={handleTrackOrder} className="flex items-center gap-2 mb-8">
                        <Input
                            type="text"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            placeholder="Enter Order ID (e.g., CK1234 or NOTFOUND)"
                            className="flex-grow"
                        />
                        <Button type="submit" disabled={isLoading} size="lg">
                            {isLoading ? <LoaderCircle className="animate-spin" /> : <Search />}
                            <span className="ml-2 hidden sm:inline">Track</span>
                        </Button>
                    </form>
                    
                    {error && !isLoading && (
                         <Card className="text-center border-destructive shadow-lg">
                            <CardHeader className="items-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                                    <Frown className="h-10 w-10 text-destructive" />
                                </div>
                                <CardTitle className="mt-4">We couldn't find that order</CardTitle>
                                <CardDescription>{error}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">
                                    Please double-check your Order ID for any typos. If it's correct and you're still having trouble, please get in touch.
                                </p>
                            </CardContent>
                            <CardFooter className="flex justify-center">
                                <Button asChild variant="outline">
                                    <Link href="/contact">Contact Support</Link>
                                </Button>
                            </CardFooter>
                        </Card>
                    )}
                </>
            )}

            {trackingResult?.success && (
                <>
                    <Card className="shadow-lg">
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <div>
                                    <CardTitle>Order #{trackingResult.orderId}</CardTitle>
                                    <CardDescription>Status: <span className="font-bold text-primary">{trackingResult.status}</span></CardDescription>
                                </div>
                                <Button variant="outline" size="icon" onClick={handleShare} title="Share on WhatsApp">
                                    <Share2 />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {trackingResult.isDummy && (
                                 <Alert>
                                    <Info className="h-4 w-4" />
                                    <AlertTitle>Dummy Data</AlertTitle>
                                    <AlertDescription>
                                        This is sample tracking data. For live data, configure your Shiprocket API key. To display a map, add a NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your environment.
                                    </AlertDescription>
                                </Alert>
                            )}
                            <div>
                                <p><strong>Courier:</strong> {trackingResult.courierName}</p>
                                <p><strong>Estimated Delivery:</strong> {trackingResult.estimatedDelivery}</p>
                                <p><strong>Current Location:</strong> {trackingResult.currentLocation}</p>
                            </div>
                            
                            {hasApiKey ? (
                                isLoaded && mapCenter ? (
                                    <div>
                                        <h3 className="font-semibold mb-2">Location Map</h3>
                                        <div className="h-64 w-full rounded-lg overflow-hidden border">
                                            <GoogleMap
                                                mapContainerStyle={containerStyle}
                                                center={mapCenter}
                                                zoom={10}
                                                options={{ gestureHandling: 'none', zoomControl: false, streetViewControl: false, mapTypeControl: false, fullscreenControl: false }}
                                            >
                                                <Marker position={mapCenter} />
                                            </GoogleMap>
                                        </div>
                                    </div>
                                ) : (
                                   <p className="text-sm text-muted-foreground">Loading map...</p>
                                )
                            ) : null }

                            <div>
                                <h3 className="font-semibold mb-2">Tracking History</h3>
                                <div className="relative border-l-2 border-primary/50 pl-6 space-y-6">
                                    {trackingResult.activities?.map((activity, index) => (
                                        <div key={index} className="relative">
                                            <div className="absolute -left-[33px] top-1 h-4 w-4 rounded-full bg-primary" />
                                            <p className="font-semibold">{activity.activity}</p>
                                            <p className="text-sm text-muted-foreground">{activity.location}</p>
                                            <p className="text-xs text-muted-foreground">{new Date(activity.date).toLocaleString()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            {trackingResult.trackingLink && trackingResult.trackingLink !== '#' && (
                                 <Button asChild className="w-full">
                                    <a href={trackingResult.trackingLink} target="_blank" rel="noopener noreferrer">
                                        Track on {trackingResult.courierName} Website
                                    </a>
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                    <div className="text-center mt-6">
                        <Button variant="link" onClick={() => { setTrackingResult(null); setError(null); }}>
                            Track another order
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}
