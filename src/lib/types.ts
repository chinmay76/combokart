

export type Product = {
  id: string;
  name: string;
  slug: string;
  sku: string;
  stock: number;
  minStock: number;
  costPrice: number;
  description: string;
  whatsInside: string[];
  price: number;
  images: string[];
  category: 'Rakhi' | 'Diwali' | 'Gifting' | 'School';
  deliveryTime: string;
  aiHint?: string;
  isCustom?: boolean; // Used for custom boxes in cart
};

export type BoxStyle = {
  id: string;
  name: string;
  price: number;
  image: string;
  aiHint: string;
}

export type BoxItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'Sweets' | 'Decor' | 'Other';
  aiHint: string;
}

export type CartItem = {
  product: Product;
  quantity: number;
};

export type PaymentMethod = 'upi' | 'cod';

export type ShiprocketActivity = {
  date: string;
  status: string;
  activity: string;
  location: string;
};

export type ShiprocketTrackingData = {
  tracking_data: {
    track_status: number;
    shipment_status: number;
    shipment_track: {
      id: number;
      awb_code: string;
      courier_company_id: number;
      order_id: number;
      pickup_date: string | null;
      delivered_date: string | null;
      weight: string;
      packages: number;
      current_status: string;
      delivered_to: string;
      destination: string;
      origin: string;
      courier_name: string;
      edd: string;
    }[];
    shipment_track_activities: ShiprocketActivity[];
    track_url: string;
    etd: string;
    qc_response?: {
      qc_image: string;
      qc_failed_reason: string;
    };
  };
};

export type TrackingResult = {
  success: boolean;
  isDummy: boolean;
  message?: string;
  orderId?: string;
  status?: string;
  currentLocation?: string;
  estimatedDelivery?: string;
  courierName?: string;
  activities?: ShiprocketActivity[];
  trackingLink?: string;
}
