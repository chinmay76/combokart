export const metadata = {
  title: 'Terms of Use',
  description: 'Read the Terms of Use for ComboKart.',
};

export default function TermsOfUsePage() {
  return (
    <>
      <h1>Terms of Use</h1>
      <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

      <h2>Agreement to Terms</h2>
      <p>By accessing our site, you agree to be bound by these Terms of Use. If you disagree with any part of the terms, then you may not access the service.</p>
      
      <h2>Purchases</h2>
      <p>If you wish to purchase any product or service made available through the Service, you may be asked to supply certain information relevant to your Purchase including, without limitation, your name, address, and phone number.</p>

      <h2>Content</h2>
      <p>Our Service allows you to post, link, store, share and otherwise make available certain information, text, graphics, videos, or other material. You are responsible for the content you post.</p>

      <h2>Intellectual Property</h2>
      <p>The Service and its original content, features and functionality are and will remain the exclusive property of ComboKart and its licensors. The Service is protected by copyright, trademark, and other laws of both India and foreign countries.</p>

      <h2>Links To Other Web Sites</h2>
      <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by ComboKart. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third party web sites or services.</p>

      <h2>Termination</h2>
      <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
      
      <h2>Governing Law</h2>
      <p>These Terms shall be governed and construed in accordance with the laws of Maharashtra, India, without regard to its conflict of law provisions.</p>
      
      <h2>Changes</h2>
      <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. What constitutes a material change will be determined at our sole discretion.</p>
      
      <h2>Contact Us</h2>
      <p>If you have any questions about these Terms, please contact us at support@combokart.in.</p>
    </>
  );
}
