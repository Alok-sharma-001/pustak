'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

export default function CopyrightPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workTitle, setWorkTitle] = useState('');
  const [listingUrl, setListingUrl] = useState('');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason: 'Copyright Infringement Notice',
          details: `Claimant: ${name} (${email})\nWork Title: ${workTitle}\nListing URL: ${listingUrl}\nStatement: ${details}`,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to submit notice');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Error sending copyright notice');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div>
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">
          Intellectual Property Policy
        </span>
        <h1 className="text-3xl font-serif font-black text-charcoal mt-1">
          Copyright & DMCA Notice
        </h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Honoring authors, publishers, and content creators under the Indian Copyright Act, 1957
        </p>
      </div>

      <div className="prose prose-sm max-w-none text-charcoal-500 space-y-6 bg-white p-8 rounded-2xl border border-warmGray-border leading-relaxed">
        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">1. Physical Book First-Sale Doctrine</h2>
          <p>
            BookLoop supports legitimate secondary physical book exchanges. Under the principle of exhaustion (first-sale doctrine), lawful owners of lawfully acquired physical printed books have the right to resell, barter, or donate their physical copies.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">2. Strict Prohibition on Commercial Photocopies & Scans</h2>
          <p>
            BookLoop strictly forbids the creation, listing, sale, or distribution of unauthorized commercial photocopies, unauthorized scanned textbook PDFs, pirated coaching institute modules, or cracked test preparation materials.
          </p>
        </section>

        <section>
          <h2 className="text-base font-serif font-bold text-charcoal">3. Digital Resource Market Guard</h2>
          <p>
            In accordance with platform safety policies, digital resource distribution is restricted. Only original student-authored study notes and verified public-domain materials with declared permissions are eligible once moderation workflows are enabled.
          </p>
        </section>
      </div>

      {/* Copyright Infringement Takedown Notice Form */}
      <div className="bg-white p-8 rounded-2xl border border-warmGray-border shadow-book space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-red-50 text-red-600 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-charcoal">Submit a Takedown Notice</h2>
            <p className="text-xs text-charcoal-400">
              If you believe a listing on BookLoop infringes your copyrighted work, notify our copyright agent below.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3 bg-emerald-50 rounded-xl border border-emerald-200">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif font-bold text-lg text-charcoal">Takedown Notice Received</h3>
            <p className="text-xs text-charcoal-500 max-w-md mx-auto">
              Our legal and moderation team has logged your complaint and will review the target listing within 24 hours.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Your Full Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Your Email Address:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Title of Copyrighted Work:</label>
                <input
                  type="text"
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  placeholder="e.g., Textbook Title, Edition, ISBN"
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1">Listing URL or ID on BookLoop:</label>
                <input
                  type="text"
                  value={listingUrl}
                  onChange={(e) => setListingUrl(e.target.value)}
                  placeholder="e.g. /books/cm..."
                  required
                  className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-charcoal mb-1">
                Statement of Ownership & Infringement Description:
              </label>
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="I declare under penalty of perjury that I am the owner or authorized agent of the copyright holder..."
                rows={4}
                required
                className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-xs"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-red-600 text-white text-xs font-semibold rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors shadow"
              >
                {loading ? 'Submitting Notice...' : 'Submit Official Takedown Notice'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
