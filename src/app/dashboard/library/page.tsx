'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Check, RefreshCw, AlertCircle } from 'lucide-react';

export default function MyLibraryPage() {
  const [libraryBooks, setLibraryBooks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Add book form
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [category, setCategory] = useState('College Textbooks');
  const [forExchange, setForExchange] = useState(true);
  const [forLend, setForLend] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLibrary = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/library');
      const data = await res.json();
      if (data.libraryBooks) setLibraryBooks(data.libraryBooks);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLibrary();
  }, []);

  const toggleFlag = async (id: string, field: string, currentValue: boolean) => {
    try {
      const res = await fetch('/api/library', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, [field]: !currentValue }),
      });
      if (res.ok) fetchLibrary();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/library', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          author,
          isbn,
          category,
          isAvailableForExchange: forExchange,
          isAvailableForLend: forLend,
        }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Failed to add book');
      }
      setTitle('');
      setAuthor('');
      setIsbn('');
      setAddModalOpen(false);
      fetchLibrary();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setAddLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-black text-charcoal">My Personal Library</h1>
          <p className="text-xs text-charcoal-400 mt-1">
            Maintain books you own. Toggle availability for barter exchange or community lending.
          </p>
        </div>

        <button
          onClick={() => setAddModalOpen(!addModalOpen)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-forest text-white rounded-xl text-xs font-semibold hover:bg-forest-600 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Owned Book</span>
        </button>
      </div>

      {/* Add Book Drawer */}
      {addModalOpen && (
        <form
          onSubmit={handleAddBook}
          className="p-6 bg-white rounded-2xl border border-warmGray-border shadow-book space-y-4 text-xs animate-fadeIn"
        >
          <h3 className="font-serif font-bold text-sm text-charcoal">Add Book to Personal Library</h3>
          {error && <p className="text-red-600">{error}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Book Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Higher Engineering Mathematics"
                required
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Author *</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. B.S. Grewal"
                required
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
              <label className="block font-semibold mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-warmGray-border rounded-lg"
              >
                <option value="Medical / NEET">Medical / NEET</option>
                <option value="Engineering / JEE">Engineering / JEE</option>
                <option value="UPSC / Civil Services">UPSC / Civil Services</option>
                <option value="College Textbooks">College Textbooks</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6 pt-2">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-charcoal">
              <input
                type="checkbox"
                checked={forExchange}
                onChange={(e) => setForExchange(e.target.checked)}
                className="rounded text-forest focus:ring-forest"
              />
              <span>Available for Barter Exchange</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer font-medium text-charcoal">
              <input
                type="checkbox"
                checked={forLend}
                onChange={(e) => setForLend(e.target.checked)}
                className="rounded text-forest focus:ring-forest"
              />
              <span>Available to Lend Free</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-warmGray-border">
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              className="px-4 py-1.5 border border-warmGray-border rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={addLoading}
              className="px-5 py-1.5 bg-forest text-white font-semibold rounded-lg hover:bg-forest-600"
            >
              {addLoading ? 'Saving...' : 'Save to Library'}
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="p-12 text-center text-xs text-charcoal-400">Loading library...</div>
      ) : libraryBooks.length === 0 ? (
        <div className="p-16 text-center bg-white rounded-2xl border border-warmGray-border space-y-3">
          <BookOpen className="w-12 h-12 text-charcoal-300 mx-auto" />
          <h3 className="font-serif font-bold text-lg text-charcoal">Your Library is Empty</h3>
          <p className="text-xs text-charcoal-400 max-w-sm mx-auto">
            Add books you own to organize your collection and activate swap matches.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {libraryBooks.map((item) => (
            <div
              key={item.id}
              className="p-5 bg-white rounded-2xl border border-warmGray-border shadow-book flex flex-col justify-between space-y-4 text-xs"
            >
              <div>
                <span className="text-[10px] font-bold text-forest uppercase tracking-wider">
                  {item.book.category}
                </span>
                <h3 className="font-serif font-bold text-sm text-charcoal mt-0.5">{item.book.title}</h3>
                <p className="text-charcoal-400">by {item.book.author}</p>
                {item.book.isbn && <p className="text-[11px] font-mono text-charcoal-400 mt-1">ISBN: {item.book.isbn}</p>}
              </div>

              {/* Toggles */}
              <div className="pt-3 border-t border-warmGray-border flex items-center justify-between text-[11px]">
                <button
                  onClick={() => toggleFlag(item.id, 'isAvailableForExchange', item.isAvailableForExchange)}
                  className={`px-2.5 py-1 rounded-lg border font-medium flex items-center gap-1 transition-colors ${
                    item.isAvailableForExchange
                      ? 'bg-terracotta-50 text-terracotta border-terracotta-200'
                      : 'bg-warmGray/30 text-charcoal-400 border-warmGray-border'
                  }`}
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{item.isAvailableForExchange ? 'Barter Enabled' : 'Barter Off'}</span>
                </button>

                <button
                  onClick={() => toggleFlag(item.id, 'isAvailableForLend', item.isAvailableForLend)}
                  className={`px-2.5 py-1 rounded-lg border font-medium flex items-center gap-1 transition-colors ${
                    item.isAvailableForLend
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : 'bg-warmGray/30 text-charcoal-400 border-warmGray-border'
                  }`}
                >
                  <span>{item.isAvailableForLend ? 'Lending On' : 'Lending Off'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
