import React from 'react';
import Link from 'next/link';
import { Check, Info } from 'lucide-react';

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold text-forest uppercase tracking-wider block">
          Affordable Education
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-charcoal leading-tight">
          Simple, Transparent Plans
        </h1>
        <p className="text-base text-charcoal-400 leading-relaxed">
          Book discovery, barter matching, and basic sharing will always be free. Optional membership tiers support hosting and community outreach.
        </p>
      </div>

      <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-start gap-2.5">
        <Info className="w-4 h-4 mt-0.5 text-amber-700 flex-shrink-0" />
        <p>
          <strong>Honest Disclosure:</strong> In line with our product principles, you can exchange, rent, and list books completely free. Paid recurring subscriptions are currently optional hypotheses in development sandbox.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Free Student */}
        <div className="bg-white rounded-3xl p-6 border border-warmGray-border shadow-book flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-forest uppercase tracking-wider">Free Forever</span>
              <h3 className="text-xl font-serif font-bold text-charcoal mt-1">Student Free</h3>
              <p className="text-xs text-charcoal-400 mt-1">For regular exam aspirants and college students</p>
            </div>
            <div className="pt-2">
              <span className="text-3xl font-serif font-bold text-charcoal">₹0</span>
              <span className="text-xs text-charcoal-400"> / forever</span>
            </div>
            <ul className="space-y-2.5 text-xs text-charcoal-500 pt-4 border-t border-warmGray-border">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Unlimited book search & discovery</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Up to 5 active barter listings</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Deterministic barter matching</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Controlled in-app messaging</span>
              </li>
            </ul>
          </div>
          <div className="pt-6">
            <Link
              href="/register"
              className="block w-full py-2.5 bg-forest text-white text-center font-semibold rounded-xl text-xs hover:bg-forest-600 transition-colors"
            >
              Get Started Free
            </Link>
          </div>
        </div>

        {/* Student Plus */}
        <div className="bg-white rounded-3xl p-6 border-2 border-forest shadow-book-lg flex flex-col justify-between relative">
          <div className="absolute -top-3 right-6 bg-terracotta text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
            Popular Choice
          </div>
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-forest uppercase tracking-wider">Semester Prep</span>
              <h3 className="text-xl font-serif font-bold text-charcoal mt-1">Student Plus</h3>
              <p className="text-xs text-charcoal-400 mt-1">For intensive exam preparation and active swappers</p>
            </div>
            <div className="pt-2">
              <span className="text-3xl font-serif font-bold text-charcoal">₹49</span>
              <span className="text-xs text-charcoal-400"> / month (or ₹399/yr)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-charcoal-500 pt-4 border-t border-warmGray-border">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Everything in Free</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Unlimited active listings</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Priority reciprocal barter alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Verified student badge</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Reduced rental maintenance fee (3%)</span>
              </li>
            </ul>
          </div>
          <div className="pt-6">
            <button
              disabled
              className="block w-full py-2.5 bg-warmGray text-charcoal text-center font-semibold rounded-xl text-xs opacity-80 cursor-not-allowed"
            >
              Coming Soon
            </button>
          </div>
        </div>

        {/* Power User */}
        <div className="bg-white rounded-3xl p-6 border border-warmGray-border shadow-book flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-bold text-forest uppercase tracking-wider">College Clubs</span>
              <h3 className="text-xl font-serif font-bold text-charcoal mt-1">Power User</h3>
              <p className="text-xs text-charcoal-400 mt-1">For book clubs, departmental libraries, and tutors</p>
            </div>
            <div className="pt-2">
              <span className="text-3xl font-serif font-bold text-charcoal">₹99</span>
              <span className="text-xs text-charcoal-400"> / month (or ₹799/yr)</span>
            </div>
            <ul className="space-y-2.5 text-xs text-charcoal-500 pt-4 border-t border-warmGray-border">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Everything in Student Plus</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Bulk library upload via CSV</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Featured placement on homepage</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-forest" />
                <span>Direct dispute liaison support</span>
              </li>
            </ul>
          </div>
          <div className="pt-6">
            <button
              disabled
              className="block w-full py-2.5 bg-warmGray text-charcoal text-center font-semibold rounded-xl text-xs opacity-80 cursor-not-allowed"
            >
              Coming Soon
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
