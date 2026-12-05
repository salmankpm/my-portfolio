import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';

const EMPTY_EDU = {
  institution: '',
  title: '',
  type: 'Education',
  duration: '',
  status: 'Completed',
  description: '',
  credentialUrl: '',
};

export default function AdminEducationPage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EDU);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const res = await api.get('/education');
      setItems(res.data.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_EDU);
    setModalOpen(true);
  };

  const openEdit = (edu) => {
    setEditingId(edu._id);
    setForm({
      institution: edu.institution || '',
      title: edu.title || '',
      type: edu.type || 'Education',
      duration: edu.duration || '',
      status: edu.status || 'Completed',
      description: edu.description || '',
      credentialUrl: edu.credentialUrl || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await api.put(`/education/${editingId}`, form);
        showToast('Education entry updated.', 'success');
      } else {
        await api.post('/education', form);
        showToast('Education entry added.', 'success');
      }
      setModalOpen(false);
      await loadItems();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api.delete(`/education/${id}`);
      showToast('Entry deleted.', 'info');
      await loadItems();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-charcoal">
            Education &amp; Certifications ({items.length})
          </h2>
          <p className="text-xs text-neutral-500">
            Manage academic degrees, technical courses, and certifications.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed"
        >
          <Plus className="h-4 w-4" />
          Add Entry
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : (
        <div className="space-y-4">
          {items.map((edu) => (
            <div
              key={edu._id}
              className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft flex flex-col sm:flex-row justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-3 py-0.5 text-[11px] font-bold text-primary">
                    {edu.type}
                  </span>
                  <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-[11px] font-semibold text-emerald-700">
                    {edu.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-charcoal">{edu.title}</h3>
                <p className="text-sm font-semibold text-neutral-700">{edu.institution}</p>
                {edu.description && <p className="mt-2 text-sm text-neutral-600">{edu.description}</p>}
              </div>

              <div className="flex items-start gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(edu)}
                  className="p-2 rounded-xl border border-lightGray text-charcoal hover:border-primary hover:text-primary"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(edu._id)}
                  className="p-2 rounded-xl border border-red-200 text-deepRed hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 p-3 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-lg max-h-[92dvh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-7 shadow-2xl border border-lightGray my-auto">
            <div className="flex items-center justify-between pb-4 border-b border-lightGray">
              <h3 className="font-display text-lg font-bold text-charcoal">
                {editingId ? 'Edit Education / Certification' : 'Add Education / Certification'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-softBg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Title / Degree *
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Institution *
                </label>
                <input
                  type="text"
                  required
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-3 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  >
                    <option value="Education">Education</option>
                    <option value="Training">Training</option>
                    <option value="Certification">Certification</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-3 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Ongoing">Ongoing</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={form.duration}
                    onChange={(e) => setForm({ ...form, duration: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-3 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Credential URL (Optional)
                </label>
                <input
                  type="url"
                  value={form.credentialUrl}
                  onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-lightGray">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-full border border-lightGray px-5 py-2 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-primary px-6 py-2 text-xs font-semibold text-white hover:bg-deepRed disabled:opacity-60"
                >
                  {saving ? 'Saving...' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
