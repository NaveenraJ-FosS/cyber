import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, Database, FileText, UserCheck, AlertCircle, Mail, Phone } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Shield className="h-16 w-16 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4" data-testid="privacy-title">
              CyberNetworking – Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Effective Date: 15/10/25 | Last Updated: 15/10/25
            </p>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Welcome to CyberNetworking ("we," "our," or "us").
              Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our platform.
            </p>
          </div>

          {/* Section 1 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2 text-primary" />
                1. Information We Collect
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We collect personal information when you:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Create an account or sign up (Name, Email, Contact Number, Country Code).</li>
                <li>Enroll in a course or make a payment (basic billing and transaction details).</li>
                <li>Use our website or contact our support team.</li>
              </ul>
              <p className="font-semibold mt-4">
                We do not collect or store credit/debit card details — all payment processing is handled securely through our payment partner (Razorpay) in compliance with RBI and PCI-DSS standards.
              </p>
            </CardContent>
          </Card>

          {/* Section 2 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2 text-primary" />
                2. How We Use Your Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Your information is used to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Provide access to courses you purchase or enroll in.</li>
                <li>Maintain your user account and learning history.</li>
                <li>Improve our courses and website experience.</li>
                <li>Send transaction receipts, updates, and learning reminders.</li>
                <li>Comply with legal and regulatory requirements.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 3 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lock className="h-5 w-5 mr-2 text-primary" />
                3. Data Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>We implement strict security measures to protect your data, including:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Secure data storage using encrypted databases (e.g., MongoDB Atlas).</li>
                <li>Passwords stored using salted and hashed methods — not in plain text.</li>
                <li>Role-based access (only the admin has full database access).</li>
                <li>HTTPS encryption on all connections.</li>
              </ul>
              <p className="font-semibold mt-4">
                We do not sell, trade, or rent your personal information to any third party.
              </p>
            </CardContent>
          </Card>

          {/* Section 4 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-primary" />
                4. Content Protection & Usage Restrictions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>All course materials, including videos, PDFs, and text content, are protected by copyright.</p>
              <p className="font-semibold">You may not:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Download, record, share, or distribute any videos or course materials.</li>
                <li>Save or reuse content from the site for commercial purposes.</li>
                <li>Circumvent website protections to access paid content.</li>
              </ul>
              <p className="text-destructive font-semibold mt-4">
                Violation of these terms may result in suspension of your account without refund.
              </p>
              <p className="mt-4">
                Videos are streamed securely from Cloudflare R2 / protected cloud storage, and downloads are intentionally disabled to protect instructor and platform rights.
              </p>
            </CardContent>
          </Card>

          {/* Section 5 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary" />
                5. Cookies & Analytics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We use cookies and analytics tools to improve performance and user experience.
                These tools do not collect sensitive personal data and are used only to understand general usage patterns.
              </p>
            </CardContent>
          </Card>

          {/* Section 6 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2 text-primary" />
                6. Third-Party Services
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>Our platform integrates secure third-party services such as:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Razorpay for payments.</li>
                <li>Cloudflare R2 for secure video hosting.</li>
                <li>MongoDB Atlas for encrypted data storage.</li>
              </ul>
              <p className="mt-4">
                Each third party follows its own privacy and security policies.
              </p>
            </CardContent>
          </Card>

          {/* Section 7 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <UserCheck className="h-5 w-5 mr-2 text-primary" />
                7. User Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access or update your personal details from your profile page.</li>
                <li>Request deletion of your account and associated data.</li>
                <li>Contact support for privacy or data-related concerns.</li>
              </ul>
            </CardContent>
          </Card>

          {/* Section 8 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="h-5 w-5 mr-2 text-primary" />
                8. Data Retention
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We retain your account and payment history for recordkeeping and compliance purposes.
                Inactive accounts may be archived but not deleted automatically to ensure course re-access.
              </p>
            </CardContent>
          </Card>

          {/* Section 9 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-primary" />
                9. Contact Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>If you have any questions about this Privacy Policy or data usage, contact us at:</p>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="font-semibold">cybernetworkgate@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-semibold">+91 8297586033</span>
              </div>
            </CardContent>
          </Card>

          {/* Section 10 */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 mr-2 text-primary" />
                10. Updates to This Policy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>
                We may update this Privacy Policy periodically. Changes will be posted on this page with the updated effective date. Continued use of the site implies acceptance of the updated terms.
              </p>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="bg-primary/5 border-primary">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-primary" />
                ✅ Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span>No video download / sharing / save allowed.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span>All user data (login, enrollment, payments) stored securely in encrypted database.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span>Payments handled safely through Razorpay.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span>Data never shared with third parties.</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">✅</span>
                  <span>Users can access, update, or delete their personal information.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
