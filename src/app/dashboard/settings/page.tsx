'use client';

import React, { useState } from 'react';
import { Bell, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [barterAlerts, setBarterAlerts] = useState(true);
  const [rentalReminders, setRentalReminders] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-2xl space-y-6 text-xs">
      <div>
        <h1 className="text-2xl font-serif font-black text-charcoal">Preferences & Settings</h1>
        <p className="text-charcoal-400 mt-1">
          Manage notification channels, safe exchange settings, and account privacy
        </p>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Preferences saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-warmGray-border shadow-book space-y-6">
        <div className="space-y-4">
          <h2 className="font-serif font-bold text-sm text-charcoal uppercase tracking-wider pb-2 border-b border-warmGray-border">
            Notification Preferences
          </h2>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={emailNotifs}
              onChange={(e) => setEmailNotifs(e.target.checked)}
              className="mt-0.5 rounded text-forest focus:ring-forest"
            />
            <div>
              <span className="font-semibold text-charcoal block">Email Alerts for Barter Proposals</span>
              <span className="text-charcoal-400 block text-[11px]">
                Receive instant emails when a classmate offers an exchange for your listed book.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={barterAlerts}
              onChange={(e) => setBarterAlerts(e.target.checked)}
              className="mt-0.5 rounded text-forest focus:ring-forest"
            />
            <div>
              <span className="font-semibold text-charcoal block">Deterministic Match Notifications</span>
              <span className="text-charcoal-400 block text-[11px]">
                Receive notification whenever a 100% reciprocal match is discovered for your wishlist.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={rentalReminders}
              onChange={(e) => setRentalReminders(e.target.checked)}
              className="mt-0.5 rounded text-forest focus:ring-forest"
            />
            <div>
              <span className="font-semibold text-charcoal block">Textbook Return Reminders</span>
              <span className="text-charcoal-400 block text-[11px]">
                Automated 48-hour return reminders to ensure timely deposit settlements.
              </span>
            </div>
          </label>
        </div>

        <div className="space-y-4 pt-4 border-t border-warmGray-border">
          <h2 className="font-serif font-bold text-sm text-charcoal uppercase tracking-wider pb-2 border-b border-warmGray-border">
            Privacy & Trust
          </h2>

          <div className="p-3 bg-ivory rounded-xl border border-warmGray-border flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-charcoal-500 leading-relaxed">
              Your precise street address is never shared publicly. Only verified buyers or exchange partners see your physical meeting note upon confirmed handover.
            </p>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-forest text-white font-semibold rounded-xl hover:bg-forest-600 transition-colors shadow"
          >
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
