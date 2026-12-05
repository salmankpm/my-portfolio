import { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
  ExternalLink,
  Github,
} from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveMediaUrl } from '../utils/mediaUrl';

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  description: '',
  category: 'MERN Stack',
  techStackText: '',
  highlightsText: '',
  thumbnailUrl: '',
  githubUrl: '',
  liveUrl: '',
  featured: false,
  status: 'Completed',
};

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);

  const loadProjects = useCallback(async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.data || []);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      category: p.category || 'MERN Stack',
      techStackText: (p.techStack || []).join(', '),
      highlightsText: (p.highlights || []).join('\n'),
      thumbnailUrl: p.thumbnailUrl || '',
      githubUrl: p.githubUrl || '',
      liveUrl: p.liveUrl || '',
      featured: Boolean(p.featured),
      status: p.status || 'Completed',
    });
    setModalOpen(true);
  };

  const handleThumbUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploadingThumb(true);
    try {
      const res = await api.post('/projects/upload-thumbnail', fd);
      setForm((prev) => ({ ...prev, thumbnailUrl: res.data.data.url }));
      showToast('Thumbnail uploaded!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title,
        shortDescription: form.shortDescription,
        description: form.description,
        category: form.category,
        techStack: form.techStackText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        highlights: form.highlightsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        thumbnailUrl: form.thumbnailUrl,
        githubUrl: form.githubUrl,
        liveUrl: form.liveUrl,
        featured: form.featured,
        status: form.status,
      };

      if (editingId) {
        await api.put(`/projects/${editingId}`, payload);
        showToast('Project updated successfully.', 'success');
      } else {
        await api.post('/projects', payload);
        showToast('Project created successfully.', 'success');
      }
      setModalOpen(false);
      await loadProjects();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return;
    try {
      await api.delete(`/projects/${id}`);
      showToast('Project deleted.', 'info');
      await loadProjects();
      await refreshPortfolio();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleMove = async (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const next = [...projects];
    const [moved] = next.splice(index, 1);
    next.splice(targetIndex, 0, moved);
    setProjects(next);
    try {
      await api.patch('/projects/reorder', { orderedIds: next.map((p) => p._id) });
      await refreshPortfolio();
      showToast('Project order saved.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
      loadProjects();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-charcoal">
            Projects ({projects.length})
          </h2>
          <p className="text-xs text-neutral-500">
            Add, edit, delete, upload thumbnails, and reorder your portfolio showcase.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed transition-colors"
        >
          <Plus className="h-4 w-4" />
          Add New Project
        </button>
      </div>

      {loading ? (
        <div className="h-64 rounded-3xl bg-white border border-lightGray animate-pulse" />
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-lightGray bg-white p-12 text-center text-neutral-500">
          No projects yet. Click &ldquo;Add New Project&rdquo; to create your first showcase item.
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((proj, idx) => (
            <div
              key={proj._id}
              className="rounded-3xl border border-lightGray bg-white p-4 sm:p-5 shadow-soft flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <div className="h-24 w-full sm:w-36 shrink-0 overflow-hidden rounded-2xl bg-softBg border border-lightGray">
                {proj.thumbnailUrl ? (
                  <img
                    src={resolveMediaUrl(proj.thumbnailUrl)}
                    alt={proj.title}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                    {proj.category}
                  </span>
                  {proj.featured && (
                    <span className="rounded-full bg-charcoal px-2.5 py-0.5 text-[11px] font-bold text-white">
                      Featured
                    </span>
                  )}
                  <span className="text-[11px] font-medium text-neutral-400">#{idx + 1}</span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-charcoal truncate">
                  {proj.title}
                </h3>
                <p className="text-xs text-neutral-600 line-clamp-2 mt-0.5">
                  {proj.shortDescription}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(proj.techStack || []).map((t, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-softBg px-2.5 py-0.5 text-[10px] font-semibold text-neutral-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-1.5 w-full sm:w-auto self-end sm:self-center">
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl border border-lightGray text-neutral-600 hover:text-charcoal"
                    title="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                )}
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl border border-lightGray text-neutral-600 hover:text-primary"
                    title="Live Demo"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => handleMove(idx, -1)}
                  className="p-2 rounded-xl border border-lightGray text-neutral-600 hover:border-primary hover:text-primary disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={idx === projects.length - 1}
                  onClick={() => handleMove(idx, 1)}
                  className="p-2 rounded-xl border border-lightGray text-neutral-600 hover:border-primary hover:text-primary disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(proj)}
                  className="p-2 rounded-xl border border-lightGray text-charcoal hover:border-primary hover:text-primary"
                  title="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(proj._id)}
                  className="p-2 rounded-xl border border-red-200 text-deepRed hover:bg-red-50"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/60 backdrop-blur-xs p-3 sm:p-4 overflow-y-auto">
          <div className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-lightGray my-auto">
            <div className="flex items-center justify-between p-5 sm:px-8 sm:pt-7 pb-4 border-b border-lightGray shrink-0">
              <h3 className="font-display text-lg font-bold text-charcoal">
                {editingId ? 'Edit Project' : 'Create Project'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full p-1.5 text-neutral-500 hover:bg-softBg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-8 pt-5 space-y-4">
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
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="Full Stack">Full Stack</option>
                    <option value="React.js">React.js</option>
                    <option value="Frontend">Frontend</option>
                  </select>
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
                    <option value="In Progress">In Progress</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Full Description *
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
                  Tech Stack (comma separated)
                </label>
                <input
                  type="text"
                  value={form.techStackText}
                  onChange={(e) => setForm({ ...form, techStackText: e.target.value })}
                  placeholder="React.js, Node.js, Express.js, MongoDB"
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Key Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={form.highlightsText}
                  onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                  Thumbnail Image
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <input
                    type="text"
                    value={form.thumbnailUrl}
                    onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                    placeholder="/uploads/images/... or https://..."
                    className="w-full sm:flex-1 rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                  <label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-xs font-semibold text-white hover:bg-primary transition-colors">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingThumb ? 'Uploading...' : 'Upload Image'}
                    <input type="file" accept="image/*" onChange={handleThumbUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="url"
                    value={form.githubUrl}
                    onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-neutral-600 mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-charcoal pt-1">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="h-4 w-4 accent-primary"
                />
                Mark as Featured Project
              </label>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-lightGray">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-full sm:w-auto rounded-full border border-lightGray px-5 py-2.5 text-xs font-semibold text-neutral-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full sm:w-auto rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
