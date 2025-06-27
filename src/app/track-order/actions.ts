'use server';

import { trackOrder } from '@/api/shiprocket';
import type { TrackingResult } from '@/lib/types';

export async function getTrackingInfoAction(orderId: string): Promise<TrackingResult> {
    return trackOrder(orderId);
}
