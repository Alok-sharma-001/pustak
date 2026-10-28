'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, Plus, Trash2, Sparkles, BookOpen } from 'lucide-react';

export default function WantedBooksPage() {
  const [wantedBooks, setWantedBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addOpen, setAddOpen] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [subject, setSubject] = useState('');
  const [preferredTransactionType, setPreferredTransactionType] = useState('EXCHANGE');
  const [saving, setSaving] = useState(false);

  const fetchWanted = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/wanted');
      const data = await res.json();
      if (data.wantedBooks) setWantedBooks(data.wantedBooks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWanted();
  }, []);

  const handleAddWanted = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/wanted', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          author: author || undefined,
          isbn: isbn || undefined,
          subject: subject || undefined,
          preferredTransactionType,
        }),
      });
      if (res.ok) {
        setTitle('');
        setAuthor('');
        setIsbn('');
        setSubject('');
        setAddOpen(false);
        fetchWanted();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/wanted?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchWanted();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-black text-charcoal">Wanted Books Wishlist</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Specify the textbooks you are searching for. Our engine searches for matching barter proposals.
          </p>
        </div>

        <button
          onClick={() => setAddOpen(!addOpen)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest text-white rounded-xl text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Wanted Book</span>
        </button>
      </div>

      <div className="p-4 bg-terracotta-50 border border-terracotta-200 rounded-2xl text-xs text-terracotta-900 flex items-start gap-2.5">
        <Sparkles className="w-5 h-5 text-terracotta flex-shrink-0" />
        <p>
          Every book you add here automatically triggers our <strong>Barter Matching Engine</strong>. When a peer student lists this book, you&apos;ll see it in your <Link href="/dashboard/barter" className="font-bold underline">Barter Matches</Link>.
        </p>
      </div>

      {addOpen && (
        <form
          onSubmit={handleAddWanted}
          className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs animate-fadeIn"
        >
          <h3 className="font-serif font-bold text-sm text-charcoal">Add Book to Wishlist</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Book Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Indian Polity"
                required
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Author (Optional)</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. M. Laxmikanth"
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">ISBN (Optional)</label>
              <input
                type="text"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="978-..."
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Preferred Transaction</label>
              <select
                value={preferredTransactionType}
                onChange={(e) => setPreferredTransactionType(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              >
                <option value="EXCHANGE">Barter Exchange</option>
                <option value="RENT">Rental</option>
                <option value="SALE">Purchase (Second Hand)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-warmGray-border">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="px-4 py-1.5 border border-warmGray-border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
            >
              {saving ? 'Adding...' : 'Add to Wishlist'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading wishlist...</div>
      ) : wantedBooks.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <Bookmark className="w-12 h-12 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-charcoal">Your Wishlist is Empty</h3>
          <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
            Tell us which books you need so we can notify you the moment someone lists them.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wantedBooks.map((item) => (
            <div
              key={item.id}
              className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book flex items-start justify-between gap-4 text-xs"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-terracotta uppercase tracking-wider">
                  Wanted • {item.preferredTransactionType || 'ANY'}
                </span>
                <h3 className="font-serif font-bold text-sm text-charcoal">{item.title}</h3>
                {item.author && <p className="text-charcoal-400">by {item.author}</p>}
                {item.isbn && <p className="text-[11px] font-mono text-charcoal-400">ISBN: {item.isbn}</p>}
              </div>

              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 text-charcoal-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-warmGray-border"
                title="Remove from wishlist"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
