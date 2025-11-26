import React from 'react'

const PrivacyPolicy = () => {
  return (
    <section className="w-full min-h-screen py-20 px-6 md:px-20 bg-[#F4FBEF] text-[#2F6C2F]">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-4xl font-bold text-center mb-10">
          Privacy Policy
        </h1>

        <p>
          Welcome to our website! We value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.
        </p>

        <h2 className="text-2xl font-semibold mt-6">1. Collection of Personal Information</h2>
        <p>
          We collect personal information only when required for business purposes. While collecting your information, we will inform you of the purpose and obtain your consent. You may choose not to provide information or withdraw consent at any time. In such cases, some services may not be available.
        </p>

        <h2 className="text-2xl font-semibold mt-6">2. How We Use Your Information</h2>
        <p>
          Your information is used solely for the purpose for which it was provided. We do not retain personal information beyond its intended purpose unless required by law or for auditing. Confidentiality is maintained at all times.
        </p>

        <h2 className="text-2xl font-semibold mt-6">3. Confidentiality & Security</h2>
        <p>
          We follow reasonable security practices including managerial, technical, and physical measures to protect personal data from unauthorized access or disclosure. Information is shared only with our trusted partners for business purposes.
        </p>

        <h2 className="text-2xl font-semibold mt-6">4. Website Usage & Cookies</h2>
        <p>
          We may track aggregate usage patterns on our website to improve your experience. Cookies may be used to personalize your visit or support promotions. Accepting cookies will not compromise your privacy or security.
        </p>

        <h2 className="text-2xl font-semibold mt-6">5. Grievance Officer</h2>
        <p>
          For any privacy concerns, you can contact our Grievance Officer:
        </p>
        <ul className="list-disc list-inside mt-2">
          <li>Head of Corporate HR, Coconut Water Co.</li>
          <li>Email: support@coconutwater.com</li>
          <li>Phone: +91 9876543210</li>
          <li>Timings: 9 AM - 5 PM (working days)</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-6">6. Changes to this Policy</h2>
        <p>
          We reserve the right to revise this Privacy Policy at any time. Updated policies will be available on our website.
        </p>

        <p className="mt-6">
          By using our website, you agree to the terms of this Privacy Policy.
        </p>
      </div>
    </section>
  );
};

export default PrivacyPolicy;
