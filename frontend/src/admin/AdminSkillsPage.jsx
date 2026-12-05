import { useState, useEffect, useCallback } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';
import DynamicIcon from '../components/DynamicIcon';

const EMPTY_SKILL = {
  name: '',
  category: 'Frontend',
  proficiency: '',
  iconKey: 'code',
  description: '',
};

const ICON_OPTIONS = [
  'code',
  'palette',
  'braces',
  'atom',
  'layout',
  'wind',
  'smartphone',
  'server',
  'cpu',
  'network',
  'shield',
  'database',
  'table',
  'git-branch',
  'github',
  'terminal',
  'send',
  'triangle',
  'cloud',
];

export default function AdminSkillsPage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SKILL);
  const [saving, setSaving] = useState(false);

  const loadSkills = useCallback(async () => {
    try {
      const res = await api.get('/skills');
      setSkills(res.data.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_SKILL);
    setModalOpen(true);
  };

  const openEdit = (s) => {
    setEditingId(s._id);
    setForm({
      name: s.name || '',
      category: s.category || 'Frontend',
      proficiency: s.proficiency !== null && s.proficiency !== undefined ? String(s.proficiency) : '',
      iconKey: s.iconKey || 'code',
      description: s.description || '',
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const prof =
        form.proficiency === '' || form.proficiency === null
          ? null
          : Math.max(0, Math.min(100, Number(form.proficiency)));

      const payload = {
        name: form.name,
        category: form.category,
        proficiency: Number.isNaN(prof) ? null : prof,
        iconKey: form.iconKey,
        description: form.description,
      };

      if (editingId) {
        await api.put(`/skills/${editingId}`, payload);
        showToast('Skill updated.', 'success');
      } else {
        await api.post('/skills', payload);
        showToast('Skill added.', 'success');
      }
      setModalOpen(false);
      await loadSkills();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await api.delete(`/skills/${id}`);
      showToast('Skill deleted.', 'info');
      await loadSkills();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-charcoal">Skills ({skills.length})</h2>
          <p className="text-xs text-neutral-500">
            Configure skills, categories, and optional proficiency percentages (leave blank to hide percentage bar).
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed"
        >
          <Plus className="h-4 w-4" />
          Add Skill
        </button>
      </div>

      {loading ? (
        <div className="h-56 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill) => (
            <div
              key={skill._id}
              className="rounded-3xl border border-lightGray bg-white p-5 shadow-soft flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-softBg text-primary">
                    <DynamicIcon name={skill.iconKey} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-charcoal">{skill.name}</h3>
                    <span className="text-[11px] font-semibold text-neutral-500">
                      {skill.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(skill)}
                    className="p-1.5 rounded-lg border border-lightGray text-charcoal hover:border-primary hover:text-primary"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(skill._id)}
                    className="p-1.5 rounded-lg border border-red-200 text-deepRed hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs text-neutral-500">
                {skill.proficiency !== null && skill.proficiency !== undefined ? (
                  <span className="font-semibold text-primary">
                    Proficiency: {skill.proficiency}%
                  </span>
                ) : (
                  <span>Proficiency: Not configured (Active Stack badge shown)</span>
                )}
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
                {editingId ? 'Edit Skill' : 'Add Skill'}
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
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="Tools">Tools</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Proficiency % (Optional)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={form.proficiency}
                    onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
                    placeholder="Leave blank if unset"
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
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
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Description
                </label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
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
                  {saving ? 'Saving...' : 'Save Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
