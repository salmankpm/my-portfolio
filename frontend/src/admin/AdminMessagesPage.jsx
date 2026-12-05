import { useState, useEffect, useCallback } from 'react';
import { Mail, MailOpen, Trash2, Clock } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';

export default function AdminMessagesPage() {
  const { showToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    try {
      const query = filter === 'all' ? '' : `?status=${filter}`;
      const res = await api.get(`/messages${query}`);
      setMessages(res.data.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [filter, showToast]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const toggleRead = async (msg) => {
    try {
      const res = await api.patch(`/messages/${msg._id}/read`, { isRead: !msg.isRead });
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? res.data.data : m)));
      showToast(res.data.message, 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const deleteMsg = async (id) => {
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await api.delete(`/messages/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      showToast('Message deleted.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-charcoal">
            Contact Inbox ({messages.length})
          </h2>
          <p className="text-xs text-neutral-500">
            Messages submitted via the portfolio contact form stored in MongoDB.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', 'unread', 'read'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition-colors ${
                filter === f
                  ? 'bg-primary text-white shadow-redGlow'
                  : 'border border-lightGray bg-white text-neutral-600 hover:text-primary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-56 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : messages.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-lightGray bg-white p-12 text-center text-neutral-500">
          No messages found in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-3xl border p-5 sm:p-6 shadow-soft transition-colors ${
                msg.isRead
                  ? 'border-lightGray bg-white'
                  : 'border-primary/35 bg-white ring-1 ring-primary/10'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-charcoal break-words">
                      {msg.subject}
                    </h3>
                    {!msg.isRead && (
                      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-bold text-white">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-neutral-600 break-all">
                    From: <span className="text-charcoal">{msg.name}</span> ({msg.email})
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <Clock className="h-3 w-3" />
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-lightGray bg-softBg px-3.5 py-1.5 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary"
                  >
                    {msg.isRead ? (
                      <>
                        <Mail className="h-3.5 w-3.5" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMsg(msg._id)}
                    className="rounded-full border border-red-200 p-2 text-deepRed hover:bg-red-50"
                    title="Delete message"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-softBg p-4 text-sm leading-relaxed text-neutral-700 whitespace-pre-line">
                {msg.message}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
