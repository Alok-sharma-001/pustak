import React from 'react';
import Link from 'next/link';
import { ShieldCheck, MapPin, AlertTriangle, Eye, Lock, FileWarning } from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">
          Trust & Safe Exchanges
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-charcoal leading-tight">
          Marketplace Safety & Security Guidelines
        </h1>
        <p className="text-base text-charcoal-400 leading-relaxed">
          Your physical and financial safety is our highest priority. Follow these recommended practices when exchanging or renting books.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-3">
          <div className="p-3 bg-forest-50 text-forest rounded-xl w-fit">
            <MapPin className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-lg text-charcoal">Recommended Handover Zones</h3>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Always meet in well-lit, public locations on college or university campuses — such as the central university library, college canteen, or student reading halls. Avoid isolated locations or private residences.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-3">
          <div className="p-3 bg-forest-50 text-forest rounded-xl w-fit">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-lg text-charcoal">Inspect Condition on Handover</h3>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Take 2 minutes to inspect physical condition before confirming handover in the app. Check for binding integrity, water damage, or missing pages. Both parties have the right to decline if condition differs materially from the listing.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-3">
          <div className="p-3 bg-forest-50 text-forest rounded-xl w-fit">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-lg text-charcoal">Controlled In-App Messaging</h3>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            Communicate exclusively through BookLoop&apos;s built-in message system until you feel comfortable. Never share private passwords, UPI PINs, or financial secrets. BookLoop will never ask for your banking PIN.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-3">
          <div className="p-3 bg-forest-50 text-forest rounded-xl w-fit">
            <FileWarning className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-lg text-charcoal">Zero Tolerance for Commercial Piracy</h3>
          <p className="text-xs text-charcoal-500 leading-relaxed">
            We strictly forbid selling unauthorized photocopies or pirated reproductions of copyrighted books. Any listing found in violation is suspended immediately, and repeated violations result in account ban.
          </p>
        </div>
      </div>
    </div>
  );
}
