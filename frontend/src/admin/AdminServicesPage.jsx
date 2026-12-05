import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';
import DynamicIcon from '../components/DynamicIcon';

const EMPTY_SERVICE = {
  title: '',
  description: '',
  iconKey: 'layers',
  featuresText: '',
  isActive: true,
};

const SERVICE_ICONS = ['layers', 'layout', 'server', 'smartphone', 'shopping-bag', 'wrench', 'code', 'sparkles'];

export default function AdminServicesPage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);

  const loadServices = useCallback(async () => {
    try {
      const res = await api.get('/services');
      setServices(res.data.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setModalOpen(true);
  };

  const openEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title || '',
      description: svc.description || '',
      iconKey: svc.iconKey || 'layers',
      featuresText: (svc.features || []).join('\n'),
      isActive: svc.isActive !== false,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        description: form.description,
        iconKey: form.iconKey,
        features: form.featuresText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        isActive: form.isActive,
      };
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
        showToast('Service updated.', 'success');
      } else {
        await api.post('/services', payload);
        showToast('Service created.', 'success');
      }
      setModalOpen(false);
      await loadServices();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      showToast('Service deleted.', 'info');
      await loadServices();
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
            Services ({services.length})
          </h2>
          <p className="text-xs text-neutral-500">
            Manage service offerings displayed on the public portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {loading ? (
        <div className="h-48 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc) => (
            <div
              key={svc._id}
              className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <DynamicIcon name={svc.iconKey} className="h-5 w-5" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                      svc.isActive
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    {svc.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-charcoal">{svc.title}</h3>
                <p className="mt-1.5 text-xs text-neutral-600 leading-relaxed">{svc.description}</p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-lightGray">
                <button
                  type="button"
                  onClick={() => openEdit(svc)}
                  className="p-2 rounded-xl border border-lightGray text-charcoal hover:border-primary hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(svc._id)}
                  className="p-2 rounded-xl border border-red-200 text-deepRed hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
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
                {editingId ? 'Edit Service' : 'Add Service'}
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
                  Title *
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
                  Icon
                </label>
                <select
                  value={form.iconKey}
                  onChange={(e) => setForm({ ...form, iconKey: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                >
                  {SERVICE_ICONS.map((ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <label className="flex items-center gap-2 text-sm font-medium text-charcoal">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="h-4 w-4 accent-primary"
                />
                Show on public portfolio
              </label>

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
                  {saving ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
