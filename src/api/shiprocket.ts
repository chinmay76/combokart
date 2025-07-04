// This is a server-side module. Do not import it on the client.
import type { ShiprocketTrackingData, TrackingResult, ShiprocketActivity } from '@/lib/types';
import axios from 'axios';

const SHIPROCKET_API_URL = 'https://apiv2.shiprocket.in/v1/external/courier/track';

const DUMMY_TRACKING_DATA: TrackingResult = {
    success: true,
    isDummy: true,
    orderId: 'DUMMY123',
    status: 'In Transit',
    currentLocation: 'Delhi Hub',
    estimatedDelivery: '3-5 working days',
    courierName: 'Delhivery',
    trackingLink: '#',
    activities: [
        { date: new Date().toISOString(), status: 'shipped', activity: 'Shipment picked up', location: 'Mumbai' },
        { date: new Date(Date.now() - 86400000).toISOString(), status: 'transit', activity: 'In transit to Delhi', location: 'Mumbai Hub' },
    ]
};

async function getAuthToken(): Promise<string | null> {
    const apiKey = process.env.SHIPROCKET_API_KEY;
    if (!apiKey) return null;
    
    // In a real scenario, you'd exchange the API key for a token.
    // For Shiprocket v1/v2, the API key is used in a bearer token directly for some endpoints.
    // We'll assume direct use of a pre-generated token for simplicity.
    // The user's prompt implies the API key is the bearer token itself.
    return apiKey;
}

export async function trackOrder(orderId: string): Promise<TrackingResult> {
    if (orderId.toUpperCase() === 'NOTFOUND') {
        return { success: false, isDummy: false, message: `Order ID "${orderId}" not found.` };
    }

    const token = await getAuthToken();

    if (!token) {
        console.log('SHIPROCKET_API_KEY not found. Returning dummy data.');
        return { ...DUMMY_TRACKING_DATA, orderId };
    }

    try {
        const response = await axios.get<ShiprocketTrackingData>(`${SHIPROCKET_API_URL}?order_id=${orderId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const trackingData = response.data.tracking_data;
        
        if (trackingData.track_status === 0 || trackingData.shipment_track.length === 0) {
             return { success: false, isDummy: false, message: trackingData.error_message || `No tracking details found for Order ID: ${orderId}` };
        }
        
        const shipment = trackingData.shipment_track[0];

        return {
            success: true,
            isDummy: false,
            orderId: String(shipment.order_id),
            status: shipment.current_status,
            currentLocation: trackingData.shipment_track_activities[0]?.location || shipment.destination,
            estimatedDelivery: shipment.edd,
            courierName: shipment.courier_name,
            activities: trackingData.shipment_track_activities,
            trackingLink: trackingData.track_url,
        };

    } catch (error) {
        console.error('Shiprocket API Error:', error);
        if (axios.isAxiosError(error) && error.response?.status === 404) {
            return { success: false, isDummy: false, message: `Order ID ${orderId} not found.` };
        }
        return { success: false, isDummy: false, message: 'Failed to fetch tracking information. Please try again later.' };
    }
}
