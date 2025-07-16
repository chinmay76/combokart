
import { NextResponse } from 'next/server';
import { trackOrder } from '@/api/shiprocket';

export async function GET(
  request: Request,
  { params }: { params: { orderId: string } }
) {
  const orderId = params.orderId;

  if (!orderId) {
    return NextResponse.json({ message: 'Order ID is required' }, { status: 400 });
  }

  try {
    const trackingInfo = await trackOrder(orderId);
    return NextResponse.json(trackingInfo);
  } catch (error: any) {
     console.error(`API Error: /api/shipments/track/${orderId}`, error);
    return NextResponse.json({ message: error.message || 'An internal server error occurred' }, { status: 500 });
  }
}
