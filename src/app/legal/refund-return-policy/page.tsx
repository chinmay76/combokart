export const metadata = {
  title: 'Refund & Return Policy',
  description: 'Read the Refund & Return Policy for ComboKart.',
};

export default function RefundReturnPolicyPage() {
  return (
    <>
      <h1>Refund & Return Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <h2>Returns</h2>
      <p>Due to the nature of our products, which include perishable and personal items, we do not accept returns or exchanges. All sales are final.</p>
      
      <h2>Damages and Issues</h2>
      <p>Please inspect your order upon reception and contact us immediately if the item is defective, damaged or if you receive the wrong item, so that we can evaluate the issue and make it right. You can contact us at support@combokart.in or on our WhatsApp number.</p>
      <p>We require a photo or video of the damaged/incorrect item to process your request. We may offer a replacement or a partial/full refund depending on the severity of the issue, at our sole discretion.</p>
      
      <h2>Refunds for Damaged Goods</h2>
      <p>If a refund is approved for a damaged or incorrect item, you’ll be automatically refunded on your original payment method or via UPI. Please remember it can take some time for your bank or credit card company to process and post the refund too.</p>

      <h2>Cancellation</h2>
      <p>Orders can be cancelled within 2 hours of placing them. After this period, we cannot guarantee cancellation as the order may have already been processed.</p>
    </>
  );
}
