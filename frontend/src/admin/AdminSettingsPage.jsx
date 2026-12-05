import { useState, useEffect } from 'react';
import { Save, Upload, KeyRound, Globe, Trash2 } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveMediaUrl } from '../utils/mediaUrl';

export default function AdminSettingsPage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingOg, setUploadingOg] = useState(false);

  const [settings, setSettings] = useState({
    siteTitle: '',
    metaDescription: '',
    metaKeywords: '',
    ogTitle: '',
    ogDescription: '',
    ogImageUrl: '',
    enablePreloader: true,
    enableCustomCursor: true,
    enable3DHero: true,
    contactFormEnabled: true,
    footerText: '',
  });

  const [pwForm, setPwForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [updatingPw, setUpdatingPw] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/settings');
        const s = res.data.data;
        setSettings({
          siteTitle: s.siteTitle || '',
          metaDescription: s.metaDescription || '',
          metaKeywords: s.metaKeywords || '',
          ogTitle: s.ogTitle || '',
          ogDescription: s.ogDescription || '',
          ogImageUrl: s.ogImageUrl || '',
          enablePreloader: s.enablePreloader !== false,
          enableCustomCursor: s.enableCustomCursor !== false,
          enable3DHero: s.enable3DHero !== false,
          contactFormEnabled: s.contactFormEnabled !== false,
          footerText: s.footerText || '',
        });
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        setLoading(false);
      }
    })();
  }, [showToast]);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/settings', settings);
      await refreshPortfolio();
      showToast('Site & SEO settings saved.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleOgUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploadingOg(true);
    try {
      const res = await api.post('/settings/og-image', fd);
      setSettings((prev) => ({ ...prev, ogImageUrl: res.data.data.ogImageUrl }));
      await refreshPortfolio();
      showToast('Open Graph image uploaded.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingOg(false);
    }
  };

  const handleDeleteOgImage = async () => {
    try {
      await api.delete('/settings/og-image');
      setSettings((prev) => ({ ...prev, ogImageUrl: '' }));
      await refreshPortfolio();
      showToast('Open Graph image removed.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (pwForm.newPassword.length < 8) {
      showToast('New password must be at least 8 characters.', 'error');
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    setUpdatingPw(true);
    try {
      await api.put('/auth/password', {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showToast('Admin password updated successfully.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUpdatingPw(false);
    }
  };

  if (loading) {
    return <div className="h-80 rounded-3xl bg-white border border-lightGray animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      {/* SEO & Experience Settings */}
      <form
        onSubmit={handleSaveSettings}
        className="rounded-3xl border border-lightGray bg-white p-5 sm:p-8 shadow-soft space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lightGray pb-4">
          <div className="flex items-center gap-2.5">
            <Globe className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-bold text-charcoal">
              SEO Metadata &amp; Site Controls
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Website Page Title
            </label>
            <input
              type="text"
              value={settings.siteTitle}
              onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Meta Description
            </label>
            <textarea
              rows={2}
              value={settings.metaDescription}
              onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Meta Keywords
            </label>
            <input
              type="text"
              value={settings.metaKeywords}
              onChange={(e) => setSettings({ ...settings, metaKeywords: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Open Graph Title
            </label>
            <input
              type="text"
              value={settings.ogTitle}
              onChange={(e) => setSettings({ ...settings, ogTitle: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Footer Tagline
            </label>
            <input
              type="text"
              value={settings.footerText}
              onChange={(e) => setSettings({ ...settings, footerText: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Open Graph Image
            </label>
            <div className="flex flex-wrap items-center gap-4">
              {settings.ogImageUrl && (
                <img
                  src={resolveMediaUrl(settings.ogImageUrl)}
                  alt="OG preview"
                  className="h-14 w-24 rounded-xl object-cover border border-lightGray"
                />
              )}
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-lightGray bg-softBg px-4 py-2 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary">
                <Upload className="h-3.5 w-3.5" />
                {uploadingOg ? 'Uploading...' : 'Upload OG Banner'}
                <input type="file" accept="image/*" onChange={handleOgUpload} className="hidden" />
              </label>
              {settings.ogImageUrl && (
                <button
                  type="button"
                  onClick={handleDeleteOgImage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-2 text-xs font-semibold text-deepRed hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-lightGray grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { key: 'enablePreloader', label: 'Enable Preloader' },
            { key: 'enableCustomCursor', label: 'Interactive Cursor' },
            { key: 'enable3DHero', label: '3D Hero Effects' },
            { key: 'contactFormEnabled', label: 'Enable Contact Form' },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between rounded-2xl border border-lightGray bg-softBg px-4 py-3 text-xs font-semibold text-charcoal cursor-pointer"
            >
              <span>{toggle.label}</span>
              <input
                type="checkbox"
                checked={settings[toggle.key]}
                onChange={(e) => setSettings({ ...settings, [toggle.key]: e.target.checked })}
                className="h-4 w-4 accent-primary"
              />
            </label>
          ))}
        </div>
      </form>

      {/* Change Admin Password */}
      <form
        onSubmit={handleChangePassword}
        className="rounded-3xl border border-lightGray bg-white p-6 sm:p-8 shadow-soft space-y-5"
      >
        <div className="flex items-center gap-2.5 border-b border-lightGray pb-4">
          <KeyRound className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-bold text-charcoal">Security &amp; Password</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              New Password
            </label>
            <input
              type="password"
              required
              value={pwForm.newPassword}
              onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={pwForm.confirmPassword}
              onChange={(e) => setPwForm({ ...pwForm, confirmPassword: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={updatingPw}
          className="rounded-full bg-charcoal px-6 py-2.5 text-xs font-semibold text-white hover:bg-primary transition-colors disabled:opacity-60"
        >
          {updatingPw ? 'Updating Password...' : 'Update Admin Password'}
        </button>
      </form>
    </div>
  );
}
