// This is a server-side module. Do not import it on the client.
import type { ShiprocketTrackingData, TrackingResult } from '@/lib/types';
import axios from 'axios';
import { addDays, format } from 'date-fns';

const SHIPROCKET_API_URL = 'https://apiv2.shiprocket.in/v1/external';

// In-memory cache for the auth token
let tokenCache = {
    token: null as string | null,
    expiresAt: 0,
};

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

/**
 * Gets a valid Shiprocket authentication token, fetching a new one if necessary.
 * Caches the token in memory to avoid redundant logins.
 */
export async function getShiprocketToken(): Promise<string> {
    const now = Date.now();
    if (tokenCache.token && now < tokenCache.expiresAt) {
        return tokenCache.token;
    }

    const email = process.env.SHIPROCKET_EMAIL;
    const password = process.env.SHIPROCKET_PASSWORD;

    if (!email || !password || email === 'your_email@example.com') {
        throw new Error('Shiprocket email or password not configured in .env');
    }

    try {
        const response = await axios.post(`${SHIPROCKET_API_URL}/auth/login`, {
            email: email,
            password: password,
        });
        
        const token = response.data.token;
        tokenCache = {
            token: token,
            expiresAt: Date.now() + 24 * 60 * 60 * 1000, // Cache for 24 hours
        };
        
        return token;
    } catch (error) {
        console.error('Shiprocket login failed:', error);
        throw new Error('Could not authenticate with Shiprocket.');
    }
}


/**
 * Creates a new shipment order in Shiprocket.
 * @param orderDetails The details of the order to create.
 */
export async function createShipment(orderDetails: any) {
    const token = await getShiprocketToken();
    
    const shipmentPayload = {
        order_id: orderDetails.order_id,
        order_date: format(new Date(), 'yyyy-MM-dd HH:mm'),
        pickup_location: "Primary", // Assuming a "Primary" pickup location is configured in Shiprocket
        billing_customer_name: orderDetails.name,
        billing_last_name: "",
        billing_address: orderDetails.address,
        billing_city: orderDetails.city,
        billing_pincode: orderDetails.pincode,
        billing_state: orderDetails.state,
        billing_country: "India",
        billing_email: orderDetails.email,
        billing_phone: orderDetails.phone,
        shipping_is_billing: true,
        order_items: [
            {
                name: orderDetails.product_name,
                sku: orderDetails.sku,
                units: orderDetails.quantity,
                selling_price: orderDetails.price,
                hsn: "",
            }
        ],
        payment_method: "Prepaid", // or "COD"
        shipping_charges: 0,
        giftwrap_charges: 0,
        transaction_charges: 0,
        total_discount: 0,
        sub_total: orderDetails.price * orderDetails.quantity,
        length: 10,
        breadth: 10,
        height: 5,
        weight: orderDetails.weight, // in kgs
    };

    try {
        const response = await axios.post(`${SHIPROCKET_API_URL}/orders/create/add`, shipmentPayload, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error: any) {
        console.error('Shiprocket create shipment error:', error.response?.data || error.message);
        throw new Error(error.response?.data?.message || 'Failed to create shipment in Shiprocket.');
    }
}

/**
 * Tracks an order using the legacy API key method.
 * @param orderId The ID of the order to track.
 */
export async function trackOrder(orderId: string): Promise<TrackingResult> {
    if (orderId.toUpperCase() === 'NOTFOUND') {
        return { success: false, isDummy: false, message: `Order ID "${orderId}" not found.` };
    }
    
    const legacyToken = process.env.SHIPROCKET_API_KEY;
    if (!legacyToken || legacyToken === 'your_api_key_for_legacy_tracking') {
        console.log('SHIPROCKET_API_KEY not found. Returning dummy data.');
        return { ...DUMMY_TRACKING_DATA, orderId };
    }

    try {
        const response = await axios.get(`${SHIPROCKET_API_URL}/courier/track?order_id=${orderId}`, {
            headers: {
                'Authorization': `Bearer ${legacyToken}`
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
