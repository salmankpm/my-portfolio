import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';

const EMPTY_EXP = {
  company: '',
  location: '',
  position: '',
  duration: '',
  status: 'Completed',
  description: '',
  responsibilitiesText: '',
  technologiesText: '',
};

export default function AdminExperiencePage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_EXP);
  const [saving, setSaving] = useState(false);

  const loadItems = useCallback(async () => {
    try {
      const res = await api.get('/experiences');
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
    setForm(EMPTY_EXP);
    setModalOpen(true);
  };

  const openEdit = (exp) => {
    setEditingId(exp._id);
    setForm({
      company: exp.company || '',
      location: exp.location || '',
      position: exp.position || '',
      duration: exp.duration || '',
      status: exp.status || 'Completed',
      description: exp.description || '',
      responsibilitiesText: (exp.responsibilities || []).join('\n'),
      technologiesText: (exp.technologies || []).join(', '),
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        company: form.company,
        location: form.location,
        position: form.position,
        duration: form.duration,
        status: form.status,
        description: form.description,
        responsibilities: form.responsibilitiesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        technologies: form.technologiesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };

      if (editingId) {
        await api.put(`/experiences/${editingId}`, payload);
        showToast('Experience updated.', 'success');
      } else {
        await api.post('/experiences', payload);
        showToast('Experience added.', 'success');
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
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await api.delete(`/experiences/${id}`);
      showToast('Experience removed.', 'info');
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
            Work Experience ({items.length})
          </h2>
          <p className="text-xs text-neutral-500">
            Manage internships, jobs, and roles displayed in the vertical timeline.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed"
        >
          <Plus className="h-4 w-4" />
          Add Experience
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : (
        <div className="space-y-4">
          {items.map((exp) => (
            <div
              key={exp._id}
              className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft flex flex-col sm:flex-row justify-between gap-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-charcoal">{exp.position}</h3>
                  <span className="rounded-full bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700">
                    {exp.status}
                  </span>
                </div>
                <p className="text-sm font-semibold text-primary mt-0.5">
                  {exp.company}
                  {exp.location ? ` — ${exp.location}` : ''} • {exp.duration}
                </p>
                {exp.description && <p className="mt-2 text-sm text-neutral-600">{exp.description}</p>}
              </div>

              <div className="flex items-start gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(exp)}
                  className="p-2 rounded-xl border border-lightGray text-charcoal hover:border-primary hover:text-primary"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(exp._id)}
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
          <div className="w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-3xl bg-white p-5 sm:p-7 shadow-2xl border border-lightGray my-auto">
            <div className="flex items-center justify-between pb-4 border-b border-lightGray">
              <h3 className="font-display text-lg font-bold text-charcoal">
                {editingId ? 'Edit Experience' : 'Add Experience'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Position *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  >
                    <option value="Completed">Completed</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Upcoming">Upcoming</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Duration *
                </label>
                <input
                  type="text"
                  required
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  placeholder="e.g. 2 Months"
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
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
                  Key Responsibilities (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.responsibilitiesText}
                  onChange={(e) => setForm({ ...form, responsibilitiesText: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={form.technologiesText}
                  onChange={(e) => setForm({ ...form, technologiesText: e.target.value })}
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
                  {saving ? 'Saving...' : 'Save Experience'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
