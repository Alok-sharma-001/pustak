'use client';

import React, { useState, useEffect } from 'react';
import { User, Mail, MapPin, GraduationCap, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ProfileSettingsPage() {
  const [profile, setProfile] = useState<any>({
    name: '',
    email: '',
    college: '',
    examFocus: '',
    city: '',
    state: '',
    pincode: '',
    avatarUrl: '',
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/user/profile')
      .then((res) => res.json())
      .then((data) => {
        if (data.profile) setProfile(data.profile);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update profile');

      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-xs text-charcoal-400">Loading profile...</div>;
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-black text-charcoal">Profile & Account Settings</h1>
        <p className="text-xs text-charcoal-400 mt-1">
          Update your student academic credentials and physical exchange location
        </p>
      </div>

      {message && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white p-6 sm:p-8 rounded-3xl border border-warmGray-border shadow-book space-y-6 text-xs">
        <div className="flex items-center gap-4 pb-4 border-b border-warmGray-border">
          <div className="w-16 h-16 rounded-2xl bg-forest-100 text-forest font-serif font-bold text-2xl flex items-center justify-center shadow-inner">
            {profile.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="font-serif font-bold text-base text-charcoal">{profile.name}</h3>
            <p className="text-charcoal-400">{profile.email}</p>
            <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-forest bg-forest-50 px-2 py-0.5 rounded border border-forest-200">
              Role: {profile.role}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={profile.name || ''}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                required
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={profile.email || ''}
                disabled
                className="w-full px-3 py-2 bg-warmGray/40 border border-warmGray-border rounded-xl text-charcoal-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">College / University</label>
              <input
                type="text"
                value={profile.college || ''}
                onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                placeholder="e.g. Maulana Azad Medical College"
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Exam Focus</label>
              <select
                value={profile.examFocus || 'College / Degree'}
                onChange={(e) => setProfile({ ...profile, examFocus: e.target.value })}
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              >
                <option value="Medical / NEET">Medical / NEET</option>
                <option value="Engineering / JEE">Engineering / JEE</option>
                <option value="UPSC / Civil Services">UPSC / Civil Services</option>
                <option value="SSC / Bank Exams">SSC / Banking Exams</option>
                <option value="College / Degree">College / B.Tech / B.Com</option>
                <option value="General">General / Book Lover</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold mb-1">City</label>
              <input
                type="text"
                value={profile.city || ''}
                onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                required
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">State</label>
              <input
                type="text"
                value={profile.state || ''}
                onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                required
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Pincode</label>
              <input
                type="text"
                value={profile.pincode || ''}
                onChange={(e) => setProfile({ ...profile, pincode: e.target.value })}
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-warmGray-border flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-forest text-white font-semibold rounded-xl hover:bg-forest-600 disabled:opacity-50 transition-colors shadow"
          >
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
