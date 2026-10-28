import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div>
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">Legal Terms</span>
        <h1 className="text-3xl font-serif font-black text-charcoal mt-1">Terms of Service</h1>
        <p className="text-xs text-charcoal-400 mt-1">Last Updated: October 2026 • Requires Legal Counsel Review</p>
      </div>

      <div className="prose prose-sm max-w-none text-charcoal-500 space-y-6 bg-white p-8 rounded-2xl border border-warmGray-border leading-relaxed">
        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">1. Acceptance of Terms</h2>
          <p>
            By accessing or using BookLoop, you agree to be bound by these Terms of Service. BookLoop operates as an online platform facilitating peer-to-peer physical book exchange, temporary textbook rental, and second-hand sales across India.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">2. Peer-to-Peer Marketplace Nature</h2>
          <p>
            BookLoop does not own, manufacture, store, or sell books listed by community users. Users are independent individuals responsible for the lawful physical ownership and accurate representation of books they list.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">3. Prohibition of Pirated and Counterfeit Material</h2>
          <p>
            You agree never to list, offer, sell, or distribute unauthorized commercial photocopies, pirated scanned PDFs, copyright-infringing digital reproductions, or stolen property. Any violation results in immediate listing takedown, account termination, and potential reporting under applicable Indian copyright laws.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">4. Rental Terms and Security Deposits</h2>
          <p>
            Rentals must be returned on or before the agreed date in equivalent condition. Refundable security deposits are settled following verified return confirmation by the book owner. In the event of dispute, BookLoop administrators review evidence objectively.
          </p>
        </section>
      </div>
    </div>
  );
}
