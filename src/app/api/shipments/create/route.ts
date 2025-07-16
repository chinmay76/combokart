
import { NextResponse } from 'next/server';
import { createShipment } from '@/api/shiprocket';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Basic validation
    const requiredFields = ['order_id', 'name', 'phone', 'address', 'city', 'state', 'pincode', 'product_name', 'sku', 'quantity', 'price', 'weight', 'email'];
    for (const field of requiredFields) {
        if (!body[field]) {
            return NextResponse.json({ message: `Missing required field: ${field}` }, { status: 400 });
        }
    }

    const shiprocketResponse = await createShipment(body);
    
    // Respond with the relevant data from Shiprocket
    return NextResponse.json({
        success: true,
        shipment_id: shiprocketResponse.shipment_id,
        order_id: shiprocketResponse.order_id,
        awb: shiprocketResponse.awb_code,
        courier_company: shiprocketResponse.courier_company_id, // This is an ID, you might need to map it to a name
        tracking_url: `https://shiprocket.co/tracking/${shiprocketResponse.awb_code}`
    });

  } catch (error: any) {
    console.error('API Error: /api/shipments/create', error);
    return NextResponse.json({ message: error.message || 'An internal server error occurred' }, { status: 500 });
  }
}
