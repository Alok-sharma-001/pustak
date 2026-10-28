'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, CheckCircle, XCircle, AlertTriangle, Scale, Eye } from 'lucide-react';

export default function AdminModerationPage() {
  const router = useRouter();
  const [reports, setReports] = useState<any[]>([]);
  const [disputes, setDisputes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [repRes, dispRes] = await Promise.all([
        fetch('/api/reports'),
        fetch('/api/disputes'),
      ]);

      if (repRes.status === 403 || dispRes.status === 403) {
        router.push('/dashboard');
        return;
      }

      const repData = await repRes.json();
      const dispData = await dispRes.json();

      if (repData.reports) setReports(repData.reports);
      if (dispData.disputes) setDisputes(dispData.disputes);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleUpdateReport = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/reports', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, moderatorNotes: 'Reviewed by admin' }),
      });
      if (res.ok) fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleResolveDispute = async (id: string, status: string, resolution: string) => {
    try {
      const res = await fetch('/api/disputes', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, resolution }),
      });
      if (res.ok) fetchAdminData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return <div className="p-12 text-center text-xs text-charcoal-400">Loading admin portal...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-xs">
      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-200 flex items-center justify-between">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
            Administrative Access
          </span>
          <h1 className="text-2xl font-serif font-black text-charcoal mt-1">
            BookLoop Moderation & Safety Console
          </h1>
          <p className="text-charcoal-500 mt-1">
            Review abuse complaints, copyright takedown notices, and mediate rental/barter disputes.
          </p>
        </div>
        <div className="p-3 bg-amber-100 text-amber-800 rounded-xl">
          <ShieldAlert className="w-8 h-8" />
        </div>
      </div>

      {/* Reports Section */}
      <section className="bg-white p-6 rounded-2xl border border-warmGray-border shadow-book space-y-4">
        <h2 className="font-serif font-bold text-base text-charcoal flex items-center gap-2">
          <span>Listing & User Reports</span>
          <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold">
            {reports.filter((r) => r.status === 'PENDING').length} Pending
          </span>
        </h2>

        {reports.length === 0 ? (
          <p className="text-charcoal-400 italic">No reports submitted.</p>
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-red-700 uppercase tracking-wider text-[10px]">
                      {rep.reason}
                    </span>
                    <span className="text-charcoal-400 ml-2">
                      Reported by {rep.reporter.name} ({rep.reporter.email})
                    </span>
                  </div>
                  <span className="font-bold uppercase text-[10px] bg-white px-2 py-0.5 rounded border border-warmGray-border">
                    {rep.status}
                  </span>
                </div>

                {rep.reportedListing && (
                  <p className="text-charcoal-600 font-semibold">
                    Target Listing: &quot;{rep.reportedListing.book?.title}&quot; (ID: {rep.reportedListing.id})
                  </p>
                )}

                <p className="text-charcoal-500 bg-white p-3 rounded-lg border border-warmGray-border">
                  {rep.details}
                </p>

                {rep.status === 'PENDING' && (
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() => handleUpdateReport(rep.id, 'DISMISSED')}
                      className="px-3 py-1.5 border border-warmGray-border rounded-lg text-charcoal hover:bg-warmGray/40"
                    >
                      Dismiss Report
                    </button>
                    <button
                      onClick={() => handleUpdateReport(rep.id, 'RESOLVED')}
                      className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600 shadow-sm"
                    >
                      Mark Resolved & Takedown Listing
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Disputes Section */}
      <section className="bg-white p-6 rounded-2xl border border-warmGray-border shadow-book space-y-4">
        <h2 className="font-serif font-bold text-base text-charcoal flex items-center gap-2">
          <span>Deposit & Exchange Disputes</span>
          <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
            {disputes.filter((d) => d.status === 'OPEN').length} Open
          </span>
        </h2>

        {disputes.length === 0 ? (
          <p className="text-charcoal-400 italic">No disputes registered.</p>
        ) : (
          <div className="space-y-3">
            {disputes.map((disp) => (
              <div
                key={disp.id}
                className="p-4 bg-ivory rounded-xl border border-warmGray-border space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-charcoal">
                    {disp.reason} (Initiated by {disp.initiator.name})
                  </span>
                  <span className="font-bold uppercase text-[10px] bg-white px-2 py-0.5 rounded border border-warmGray-border">
                    {disp.status}
                  </span>
                </div>

                <p className="text-charcoal-500 bg-white p-3 rounded-lg border border-warmGray-border">
                  {disp.details}
                </p>

                {disp.status === 'OPEN' && (
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() =>
                        handleResolveDispute(disp.id, 'RESOLVED_DENIED', 'Claim dismissed after evidence inspection')
                      }
                      className="px-3 py-1.5 border border-warmGray-border rounded-lg text-charcoal hover:bg-warmGray/40"
                    >
                      Deny Dispute
                    </button>
                    <button
                      onClick={() =>
                        handleResolveDispute(disp.id, 'RESOLVED_REFUNDED', 'Deposit refunded to renter following condition verification')
                      }
                      className="px-4 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 shadow-sm"
                    >
                      Authorize Full Deposit Refund
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
