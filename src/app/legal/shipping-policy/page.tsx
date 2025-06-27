export const metadata = {
  title: 'Shipping Policy',
  description: 'Read the Shipping Policy for ComboKart.',
};

export default function ShippingPolicyPage() {
  return (
    <>
      <h1>Shipping Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <h2>Service Area</h2>
      <p>Currently, we exclusively deliver within Mumbai city limits.</p>
      
      <h2>Processing Time</h2>
      <p>All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
      
      <h2>Shipping Rates & Delivery Estimates</h2>
      <p>Shipping charges for your order will be calculated and displayed at checkout.</p>
      <ul>
          <li><strong>Standard Delivery:</strong> Delivery within 2-4 business days. Shipping is free for all orders.</li>
      </ul>
      <p>Delivery delays can occasionally occur.</p>

      <h2>Shipment Confirmation & Order Tracking</h2>
      <p>You will receive a shipment confirmation on WhatsApp or SMS once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>

      <h2>Damages</h2>
      <p>ComboKart is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim.</p>
      <p>Please save all packaging materials and damaged goods before filing a claim.</p>
    </>
  );
}
