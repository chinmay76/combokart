type WhatsAppMessageParams = {
  orderId: string;
  courierName: string;
  trackingLink: string;
  customerNumber: string; // Should be in international format e.g., 919876543210
};

export function generateWhatsAppDeliveryMessage({ orderId, courierName, trackingLink, customerNumber }: WhatsAppMessageParams): string {
  const message = `
Hello 👋, your order #${orderId} has been shipped!
Courier: ${courierName}
Track here: ${trackingLink}

Thank you for shopping with ComboKart 🎁
  `.trim();

  const encodedMessage = encodeURIComponent(message);
  
  return `https://wa.me/${customerNumber}?text=${encodedMessage}`;
}
