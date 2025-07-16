
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const dummyData = {
        order_id: "MOCK123",
        shipment_id: 987654321,
        status: "IN TRANSIT",
        status_code: 7,
        on_hold: 0,
        awb_code: "SR-MOCK-12345",
        courier_company_id: 12,
        courier_name: "Mock-Courier",
        pickup_date: new Date().toISOString(),
        delivered_date: "",
        weight: "0.5",
        packages: 1,
        current_status: "In Transit",
        delivered_to: "John Doe",
        destination: "Mumbai",
        origin: "Delhi",
        edd: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0], // 3 days from now
        track_url: "https://shiprocket.co/tracking/SR-MOCK-12345",
        activities: [
            {
                date: new Date(Date.now() - 86400000).toISOString(),
                status: "In Transit",
                activity: "Shipped from Delhi",
                location: "Delhi Hub"
            },
            {
                date: new Date().toISOString(),
                status: "In Transit",
                activity: "Arrived at Mumbai Hub",
                location: "Mumbai Hub"
            }
        ]
    };

    return NextResponse.json(dummyData);
}
