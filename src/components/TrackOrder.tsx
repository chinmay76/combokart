'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LoaderCircle, Search, Share2, Info } from 'lucide-react';
import type { TrackingResult } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { generateWhatsAppDeliveryMessage } from '@/utils/whatsapp';

// This server action could be in a separate file like 'app/track-order/actions.ts'
async function getTrackingInfoAction(orderId: string): Promise<TrackingResult> {
    'use server';
    const { trackOrder } = await import('@/api/shiprocket');
    return trackOrder(orderId);
}

type TrackOrderProps = {
    initialOrderId?: string;
    initialTrackingResult?: TrackingResult | null;
}

export function TrackOrder({ initialOrderId = '', initialTrackingResult = null }: TrackOrderProps) {
    const [orderId, setOrderId] = useState(initialOrderId);
    const [isLoading, setIsLoading] = useState(false);
    const [trackingResult, setTrackingResult] = useState<TrackingResult | null>(initialTrackingResult);
    const [error, setError] = useState<string | null>(null);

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
            <form onSubmit={handleTrackOrder} className="flex items-center gap-2 mb-8">
                <Input
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="Enter Order ID (e.g., CK1234)"
                    className="flex-grow"
                />
                <Button type="submit" disabled={isLoading} size="lg">
                    {isLoading ? <LoaderCircle className="animate-spin" /> : <Search />}
                    <span className="ml-2 hidden sm:inline">Track</span>
                </Button>
            </form>

            {error && <Alert variant="destructive"><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

            {trackingResult?.success && (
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
                                    This is sample tracking data. To see live data, please configure your Shiprocket API key.
                                </AlertDescription>
                            </Alert>
                        )}
                        <div>
                            <p><strong>Courier:</strong> {trackingResult.courierName}</p>
                            <p><strong>Estimated Delivery:</strong> {trackingResult.estimatedDelivery}</p>
                            <p><strong>Current Location:</strong> {trackingResult.currentLocation}</p>
                        </div>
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
            )}
        </div>
    );
}
