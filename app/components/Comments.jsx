'use client';

import { useEffect, useState } from 'react';
import { MessageSquare, Send, User } from 'lucide-react';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60)  return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs  < 24)  return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30)  return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString('en-US', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

function initials(name = '') {
  return name.split(' ').map((w) => w[0]).join('').toUpperCase().slice(0, 2);
}

export default function Comments({ postId }) {
  const [comments,   setComments]   = useState([]);
  const [name,       setName]       = useState('');
  const [comment,    setComment]    = useState('');
  const [loading,    setLoading]    = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [info,       setInfo]       = useState({ msg: '', type: '' });

  /* ── fetch ── */
  useEffect(() => {
    if (!postId) return;
    const load = async () => {
      setLoading(true);
      try {
        const res  = await fetch(`${API_BASE_URL}/api/comments/${postId}`);
        const data = await res.json();
        setComments(Array.isArray(data) ? data : []);
      } catch {
        setComments([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [postId]);

  /* ── submit ── */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setSubmitting(true);
    setInfo({ msg: '', type: '' });

    try {
      const res  = await fetch(`${API_BASE_URL}/api/comments`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({
          post_id: postId,
          name:    name.trim(),
          comment: comment.trim(),
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setInfo({
          msg:  data?.message || data?.error || 'Failed to submit comment.',
          type: 'error',
        });
        return;
      }

      setName('');
      setComment('');
      setInfo({
        msg:  data?.message || 'Comment submitted for moderation. Thank you!',
        type: 'success',
      });
    } catch {
      setInfo({ msg: 'Server error. Please try again.', type: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-4">

      {/* ── HEADER ── */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-1 h-7 bg-red-600 flex-shrink-0" />
        <h3
          className="text-2xl font-bold text-gray-900 flex items-center gap-2"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          <MessageSquare size={20} className="text-red-600" />
          Reader Comments
          {comments.length > 0 && (
            <span className="text-base font-normal text-gray-400 ml-1">
              ({comments.length})
            </span>
          )}
        </h3>
      </div>

      {/* ── FORM ── */}
      <div className="bg-gray-50 border border-gray-100 rounded p-6 mb-10">
        <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-5">
          Leave a Comment
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 bg-white border border-gray-200
                       text-sm text-gray-900 placeholder-gray-400
                       outline-none focus:border-gray-900 rounded
                       transition-colors duration-150"
          />

          <textarea
            placeholder="Share your thoughts on this article…"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            required
            className="w-full px-4 py-3 bg-white border border-gray-200
                       text-sm text-gray-900 placeholder-gray-400
                       outline-none focus:border-gray-900 rounded
                       resize-none transition-colors duration-150"
          />

          <div className="flex items-center justify-between gap-4">
            {info.msg ? (
              <p className={`text-xs font-semibold ${
                info.type === 'success' ? 'text-green-600' : 'text-red-600'
              }`}>
                {info.type === 'success' ? '✓ ' : '✕ '}{info.msg}
              </p>
            ) : (
              <p className="text-[11px] text-gray-400 italic">
                Comments are moderated before publishing.
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5
                         bg-[#111111] text-white text-[11px] font-bold
                         uppercase tracking-widest rounded
                         hover:bg-gray-700 transition-colors
                         disabled:opacity-50 disabled:cursor-not-allowed
                         flex-shrink-0"
            >
              <Send size={12} />
              {submitting ? 'Posting…' : 'Post Comment'}
            </button>
          </div>
        </form>
      </div>

      {/* ── COMMENTS LIST ── */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex gap-4 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-32" />
                <div className="h-3 bg-gray-100 rounded w-full" />
                <div className="h-3 bg-gray-100 rounded w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-12 border border-dashed border-gray-200 rounded">
          <MessageSquare size={32} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 text-sm font-medium">
            No comments yet. Be the first to share your thoughts.
          </p>
        </div>
      ) : (
        <div className="space-y-0 divide-y divide-gray-100">
          {comments.map((c) => (
            <article key={c.id} className="py-6 flex gap-4">

              {/* avatar */}
              <div className="w-10 h-10 rounded-full bg-[#111111] text-white
                              flex items-center justify-center flex-shrink-0
                              font-bold text-sm uppercase">
                {initials(c.name)}
              </div>

              {/* body */}
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                  <h4 className="text-[14px] font-bold text-gray-900">
                    {c.name}
                  </h4>
                  <span className="text-[11px] text-gray-400">
                    {timeAgo(c.created_at)}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {c.comment}
                </p>
              </div>

            </article>
          ))}
        </div>
      )}

    </section>
  );
}