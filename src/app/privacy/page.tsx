import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">Privacy & Data Governance</span>
        <h1 className="text-3xl font-serif font-black text-charcoal mt-1">Privacy Policy</h1>
        <p className="text-xs text-charcoal-400 mt-1">Compliant with the Digital Personal Data Protection Act (DPDP Act, India)</p>
      </div>

      <div className="prose prose-sm max-w-none text-charcoal-500 space-y-6 bg-white p-8 rounded-2xl border border-warmGray-border leading-relaxed">
        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">1. Information We Collect</h2>
          <p>
            We collect personal information necessary to deliver marketplace services: your name, email address, password hash, educational institution (optional), and city/state location for local book discovery.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">2. Location Privacy</h2>
          <p>
            BookLoop does not track continuous real-time GPS locations. We use only city and optional pincode level locality information voluntarily provided by you to display books available near your campus or town.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">3. Financial Information Protection</h2>
          <p>
            BookLoop never stores your debit card numbers, credit card CVVs, or UPI credentials. Payments are processed through RBI-authorized payment aggregators (such as Razorpay) complying with PCI-DSS standards.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">4. In-App Messaging Privacy</h2>
          <p>
            In-app messages are private to conversation participants and authorized moderators investigating abuse or fraud reports. We do not sell user communication data to third-party ad networks.
          </p>
        </section>
      </div>
    </div>
  );
}
