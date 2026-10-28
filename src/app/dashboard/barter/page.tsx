'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BarterProposalModal } from '@/components/BarterProposalModal';
import {
  Repeat,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Check,
  AlertTriangle,
} from 'lucide-react';

export default function BarterDashboardPage() {
  const [activeTab, setActiveTab] = useState<'requests' | 'matches'>('requests');
  const [sentRequests, setSentRequests] = useState<any[]>([]);
  const [receivedRequests, setReceivedRequests] = useState<any[]>([]);
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  // Proposal Modal for matching candidates
  const [selectedMatch, setSelectedMatch] = useState<any>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [barterRes, matchRes] = await Promise.all([
        fetch('/api/barter/requests'),
        fetch('/api/barter/matches'),
      ]);
      const barterData = await barterRes.json();
      const matchData = await matchRes.json();

      if (barterData.sentRequests) setSentRequests(barterData.sentRequests);
      if (barterData.receivedRequests) setReceivedRequests(barterData.receivedRequests);
      if (matchData.matches) setMatches(matchData.matches);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAction = async (id: string, action: string, notes?: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/barter/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, notes }),
      });
      if (res.ok) {
        await fetchData();
      } else {
        const d = await res.json();
        alert(d.error || 'Action failed');
      }
    } catch {
      alert('Network error');
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-black text-charcoal">Barter Hub & Matching</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Exchange physical books with zero cash using our deterministic matching engine
          </p>
        </div>

        {/* Tab switch */}
        <div className="flex p-1 bg-white border border-warmGray-border rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-3 py-1.5 rounded-lg transition-colors ${
              activeTab === 'requests'
                ? 'bg-forest text-white'
                : 'text-charcoal-400 hover:text-charcoal'
            }`}
          >
            Active Proposals ({receivedRequests.length + sentRequests.length})
          </button>
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'matches'
                ? 'bg-terracotta text-white'
                : 'text-charcoal-400 hover:text-charcoal'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Discovered Matches ({matches.length})</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading barter transactions...</div>
      ) : activeTab === 'requests' ? (
        <div className="space-y-8">
          {/* Received Requests */}
          <div className="space-y-3">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Received Proposals (Action Needed)
            </h2>
            {receivedRequests.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                No incoming barter proposals right now.
              </div>
            ) : (
              <div className="space-y-4">
                {receivedRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        From: <strong className="text-forest">{req.requester.name}</strong> ({req.requester.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-amber-50 text-amber-800 border border-amber-200">
                        {req.status}
                      </span>
                    </div>

                    {/* Swap comparison */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-ivory rounded-xl border border-warmGray-border">
                      <div>
                        <span className="text-[10px] font-bold text-charcoal-400 uppercase">They Want Your:</span>
                        <p className="font-serif font-bold text-charcoal text-sm">{req.requestedListing.book.title}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-forest uppercase">They Offer in Return:</span>
                        <p className="font-serif font-bold text-charcoal text-sm">{req.offeredListing.book.title}</p>
                      </div>
                    </div>

                    {req.meetingNotes && (
                      <p className="text-charcoal-500 italic bg-warmGray/20 p-2.5 rounded-lg">
                        &quot;{req.meetingNotes}&quot;
                      </p>
                    )}

                    {/* Actions based on state */}
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {req.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() => handleAction(req.id, 'DECLINE')}
                            disabled={actionLoading === req.id}
                            className="px-3 py-1.5 border border-warmGray-border rounded-lg text-charcoal hover:bg-red-50 hover:text-red-700 transition-colors"
                          >
                            Decline
                          </button>
                          <button
                            onClick={() => handleAction(req.id, 'ACCEPT')}
                            disabled={actionLoading === req.id}
                            className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600 transition-colors shadow-sm"
                          >
                            Accept Barter
                          </button>
                        </>
                      )}

                      {req.status === 'ACCEPTED' && (
                        <button
                          onClick={() => handleAction(req.id, 'ARRANGE_HANDOVER')}
                          disabled={actionLoading === req.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
                        >
                          Confirm Handover Arrangements
                        </button>
                      )}

                      {req.status === 'ARRANGING_HANDOVER' && (
                        <button
                          onClick={() => handleAction(req.id, 'MARK_IN_PROGRESS')}
                          disabled={actionLoading === req.id}
                          className="px-4 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
                        >
                          Books in Transit / Meeting
                        </button>
                      )}

                      {req.status === 'IN_PROGRESS' && (
                        <button
                          onClick={() => handleAction(req.id, 'COMPLETE')}
                          disabled={actionLoading === req.id}
                          className="px-4 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700"
                        >
                          Confirm Receipt & Complete Swap
                        </button>
                      )}

                      {req.status === 'COMPLETED' && (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Exchange Successfully Completed</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sent Requests */}
          <div className="space-y-3">
            <h2 className="text-sm font-serif font-bold text-charcoal uppercase tracking-wider">
              Sent Proposals (Outgoing)
            </h2>
            {sentRequests.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-xl border border-warmGray-border text-xs text-charcoal-400">
                You haven&apos;t sent any barter proposals yet. Discover matches below to swap books!
              </div>
            ) : (
              <div className="space-y-4">
                {sentRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-charcoal">
                        To: <strong className="text-forest">{req.responder.name}</strong> ({req.responder.city})
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px] bg-forest-50 text-forest border border-forest-200">
                        {req.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-ivory rounded-xl border border-warmGray-border">
                      <div>
                        <span className="text-[10px] font-bold text-terracotta uppercase">Book You Want:</span>
                        <p className="font-serif font-bold text-charcoal text-sm">{req.requestedListing.book.title}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-forest uppercase">Book You Offered:</span>
                        <p className="font-serif font-bold text-charcoal text-sm">{req.offeredListing.book.title}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-warmGray-border">
                      {req.status === 'PENDING' && (
                        <button
                          onClick={() => handleAction(req.id, 'CANCEL')}
                          disabled={actionLoading === req.id}
                          className="px-3 py-1.5 border border-warmGray-border rounded-lg text-red-600 hover:bg-red-50"
                        >
                          Cancel Proposal
                        </button>
                      )}

                      {req.status === 'IN_PROGRESS' && (
                        <button
                          onClick={() => handleAction(req.id, 'COMPLETE')}
                          disabled={actionLoading === req.id}
                          className="px-4 py-1.5 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700"
                        >
                          Confirm Receipt & Complete Swap
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Discovered Matches Tab */
        <div className="space-y-6">
          <div className="p-4 bg-terracotta-50 border border-terracotta-200 rounded-2xl text-xs text-terracotta-900 flex items-start gap-2.5">
            <Sparkles className="w-5 h-5 text-terracotta flex-shrink-0" />
            <p>
              Our matching algorithm evaluates your <strong>Wanted Books</strong> against active listings across India. Reciprocal swaps mean both parties want each other&apos;s listed books!
            </p>
          </div>

          {matches.length === 0 ? (
            <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
              <Repeat className="w-12 h-12 text-charcoal-300 mx-auto" />
              <h3 className="font-serif font-bold text-lg text-charcoal">No Matches Found Yet</h3>
              <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
                Add more books to your <strong>Wanted Books</strong> list to help our engine find reciprocal matches with other students.
              </p>
              <div className="pt-2">
                <Link
                  href="/dashboard/wanted"
                  className="inline-block px-4 py-2 bg-forest text-white text-xs font-semibold rounded-xl"
                >
                  Manage Wanted Books
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {matches.map((match, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-warmGray-border shadow-book flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      {match.matchType === 'RECIPROCAL' ? (
                        <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px]">
                          🌟 100% Reciprocal Swap
                        </span>
                      ) : (
                        <span className="font-semibold text-charcoal-400 bg-warmGray/40 px-2 py-0.5 rounded text-[10px]">
                          One-Way Wishlist Match
                        </span>
                      )}
                      <span className="font-bold text-forest">{match.matchScore}% Confidence</span>
                    </div>

                    <div>
                      <h3 className="font-serif font-bold text-sm text-charcoal">
                        {match.targetListing.title}
                      </h3>
                      <p className="text-xs text-charcoal-400">
                        by {match.targetListing.author} • Owned by {match.targetListing.owner.name} in {match.targetListing.city}
                      </p>
                    </div>

                    {/* Match Reasons */}
                    <div className="space-y-1">
                      {match.matchReasons.map((r: string, rIdx: number) => (
                        <div key={rIdx} className="text-[11px] text-charcoal-500 flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-forest flex-shrink-0" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-warmGray-border flex items-center justify-between">
                    <Link
                      href={`/books/${match.targetListing.id}`}
                      className="text-xs font-semibold text-charcoal-500 hover:underline"
                    >
                      View Book
                    </Link>
                    <button
                      onClick={() =>
                        setSelectedMatch({
                          id: match.targetListing.id,
                          title: match.targetListing.title,
                          author: match.targetListing.author,
                          ownerName: match.targetListing.owner.name,
                          city: match.targetListing.city,
                        })
                      }
                      className="px-4 py-1.5 bg-terracotta text-white font-semibold rounded-lg text-xs hover:bg-terracotta-600 transition-colors shadow-sm"
                    >
                      Propose Swap
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {selectedMatch && (
        <BarterProposalModal
          isOpen={Boolean(selectedMatch)}
          onClose={() => setSelectedMatch(null)}
          targetListing={selectedMatch}
          onSuccess={fetchData}
        />
      )}
    </div>
  );
}
