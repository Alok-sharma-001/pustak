'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { MessageSquare, Send, BookOpen, User, AlertCircle } from 'lucide-react';

function MessagesContent() {
  const searchParams = useSearchParams();
  const initialConvId = searchParams.get('conversationId');

  const [conversations, setConversations] = useState<any[]>([]);
  const [activeConversation, setActiveConversation] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('');
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const fetchConversations = async () => {
    try {
      const [meRes, convRes] = await Promise.all([
        fetch('/api/auth/me'),
        fetch('/api/messages'),
      ]);
      const meData = await meRes.json();
      const convData = await convRes.json();

      if (meData.user) setCurrentUserId(meData.user.id);
      if (convData.conversations) {
        setConversations(convData.conversations);
        const target = initialConvId
          ? convData.conversations.find((c: any) => c.id === initialConvId)
          : convData.conversations[0];
        if (target) {
          loadConversation(target.id);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadConversation = async (convId: string) => {
    try {
      const res = await fetch(`/api/messages?conversationId=${convId}`);
      const data = await res.json();
      if (data.conversation) {
        setActiveConversation(data.conversation);
        setMessages(data.messages || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchConversations();
  }, [initialConvId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConversation) return;

    setSending(true);
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId: activeConversation.id,
          content: newMessage.trim(),
        }),
      });

      if (res.ok) {
        setNewMessage('');
        loadConversation(activeConversation.id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const getOtherParticipant = (conv: any) => {
    if (!conv) return null;
    return conv.participant1Id === currentUserId ? conv.participant2 : conv.participant1;
  };

  return (
    <div className="bg-white rounded-2xl border border-warmGray-border shadow-book overflow-hidden h-[720px] flex flex-col md:flex-row text-xs">
      {/* Conversation List (Sidebar) */}
      <div className="w-full md:w-80 border-r border-warmGray-border flex flex-col h-full bg-ivory/50">
        <div className="p-4 border-b border-warmGray-border">
          <h2 className="font-serif font-bold text-sm text-charcoal">Messages</h2>
          <p className="text-[11px] text-charcoal-400">Direct peer communication regarding book exchanges</p>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-warmGray-border">
          {conversations.length === 0 ? (
            <div className="p-6 text-center text-charcoal-400 italic">No conversations yet</div>
          ) : (
            conversations.map((conv) => {
              const other = getOtherParticipant(conv);
              const isSelected = activeConversation?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => loadConversation(conv.id)}
                  className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
                    isSelected ? 'bg-white font-medium shadow-sm' : 'hover:bg-white/60'
                  }`}
                >
                  <div className="w-9 h-9 rounded-full bg-forest-100 text-forest flex items-center justify-center font-bold flex-shrink-0">
                    {other?.name?.charAt(0) || 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-0.5">
                      <span className="font-bold text-charcoal truncate">{other?.name || 'Student'}</span>
                      <span className="text-[10px] text-charcoal-400">
                        {new Date(conv.lastMessageAt).toLocaleDateString()}
                      </span>
                    </div>
                    {conv.listing && (
                      <p className="text-[10px] text-forest font-semibold truncate">
                        📖 {conv.listing.book?.title}
                      </p>
                    )}
                    <p className="text-[11px] text-charcoal-400 truncate">
                      {conv.messages?.[0]?.content || 'Start conversation...'}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Messages Panel */}
      <div className="flex-1 flex flex-col h-full bg-white">
        {activeConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-warmGray-border flex items-center justify-between bg-ivory/30">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-forest text-white flex items-center justify-center font-bold">
                  {getOtherParticipant(activeConversation)?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-charcoal">
                    {getOtherParticipant(activeConversation)?.name}
                  </h3>
                  {activeConversation.listing && (
                    <p className="text-[11px] text-forest">
                      Regarding: {activeConversation.listing.book?.title}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => {
                const isMe = msg.senderId === currentUserId;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[75%] p-3 rounded-2xl ${
                        isMe
                          ? 'bg-forest text-white rounded-tr-none'
                          : 'bg-ivory border border-warmGray-border text-charcoal rounded-tl-none'
                      }`}
                    >
                      <p className="text-xs leading-relaxed">{msg.content}</p>
                    </div>
                    <span className="text-[9px] text-charcoal-400 mt-1 px-1">
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSend} className="p-3 border-t border-warmGray-border flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-ivory border border-warmGray-border rounded-xl text-xs focus:ring-2 focus:ring-forest focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !newMessage.trim()}
                className="px-4 py-2 bg-forest text-white font-semibold rounded-xl text-xs hover:bg-forest-600 disabled:opacity-50 transition-colors shadow flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-charcoal-400 space-y-2">
            <MessageSquare className="w-12 h-12 text-charcoal-300" />
            <p className="font-serif font-bold text-sm text-charcoal">Select a Conversation</p>
            <p className="text-xs">Choose a conversation from the left to start messaging.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function MessagesDashboardPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-charcoal-400">Loading messages...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
