'use client';

import React, { useState } from 'react';
import { Modal } from './Modal';
import { Flag, CheckCircle2, AlertCircle } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId?: string;
  userId?: string;
  title: string;
}

export function ReportModal({
  isOpen,
  onClose,
  listingId,
  userId,
  title,
}: ReportModalProps) {
  const [reason, setReason] = useState('Counterfeit or Photocopy Piracy');
  const [details, setDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim() || details.length < 10) {
      setError('Please provide at least 10 characters explaining your report');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reportedListingId: listingId,
          reportedUserId: userId,
          reason,
          details,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit report');
      }

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1800);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Report Listing or User"
      description={`Submit a safety or policy report regarding "${title}"`}
      maxWidth="md"
    >
      {success ? (
        <div className="py-8 text-center space-y-3">
          <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
          <h4 className="text-xl font-serif font-bold text-charcoal">Report Submitted</h4>
          <p className="text-sm text-charcoal-400 max-w-sm mx-auto">
            Thank you for helping keep BookLoop safe. Our moderation team will investigate this report promptly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-charcoal mb-1">
              Reason for Report:
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            >
              <option value="Counterfeit or Photocopy Piracy">Counterfeit or Photocopy Piracy</option>
              <option value="Misleading Condition or Missing Pages">Misleading Condition or Missing Pages</option>
              <option value="Copyright or Commercial Infringement">Copyright or Commercial Infringement</option>
              <option value="Abusive or Harassing Behavior">Abusive or Harassing Behavior</option>
              <option value="Suspected Fraud or Scam">Suspected Fraud or Scam</option>
              <option value="Prohibited or Inappropriate Material">Prohibited or Inappropriate Material</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-charcoal mb-1">
              Details & Evidence:
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe the issue specifically (page mismatches, suspected piracy, fake photographs, etc.)..."
              rows={4}
              required
              className="w-full px-3 py-2 bg-white border border-warmGray-border rounded-lg text-sm text-charcoal focus:ring-2 focus:ring-forest focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-warmGray-border rounded-lg text-sm text-charcoal hover:bg-warmGray/40 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 disabled:opacity-50 transition-colors shadow flex items-center gap-1.5"
            >
              <Flag className="w-4 h-4" />
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      )}
    </Modal>
  );
}
