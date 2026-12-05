import { useState, useEffect } from 'react';
import { Upload, FileText, Trash2, Save, UserCheck } from 'lucide-react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { usePortfolio } from '../context/PortfolioContext';
import { resolveMediaUrl } from '../utils/mediaUrl';

export default function AdminProfilePage() {
  const { showToast } = useToast();
  const { refreshPortfolio } = usePortfolio();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  const [form, setForm] = useState({
    fullName: '',
    role: '',
    heroHeading: '',
    rotatingRolesText: '',
    shortIntro: '',
    biography: '',
    careerObjective: '',
    mainInterest: '',
    interestsText: '',
    location: '',
    email: '',
    phone: '',
    availabilityText: '',
    profileImageUrl: '',
    resumeUrl: '',
    resumeFileName: '',
    socialLinks: {
      github: '',
      linkedin: '',
      twitter: '',
      instagram: '',
      website: '',
    },
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get('/profile');
        const p = res.data.data;
        setForm({
          fullName: p.fullName || '',
          role: p.role || '',
          heroHeading: p.heroHeading || '',
          rotatingRolesText: (p.rotatingRoles || []).join(', '),
          shortIntro: p.shortIntro || '',
          biography: p.biography || '',
          careerObjective: p.careerObjective || '',
          mainInterest: p.mainInterest || '',
          interestsText: (p.interests || []).join(', '),
          location: p.location || '',
          email: p.email || '',
          phone: p.phone || '',
          availabilityText: p.availabilityText || '',
          profileImageUrl: p.profileImageUrl || '',
          resumeUrl: p.resumeUrl || '',
          resumeFileName: p.resumeFileName || '',
          socialLinks: {
            github: p.socialLinks?.github || '',
            linkedin: p.socialLinks?.linkedin || '',
            twitter: p.socialLinks?.twitter || '',
            instagram: p.socialLinks?.instagram || '',
            website: p.socialLinks?.website || '',
          },
        });
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        setLoading(false);
      }
    })();
  }, [showToast]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        fullName: form.fullName,
        role: form.role,
        heroHeading: form.heroHeading,
        rotatingRoles: form.rotatingRolesText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        shortIntro: form.shortIntro,
        biography: form.biography,
        careerObjective: form.careerObjective,
        mainInterest: form.mainInterest,
        interests: form.interestsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        location: form.location,
        email: form.email,
        phone: form.phone,
        availabilityText: form.availabilityText,
        socialLinks: form.socialLinks,
      };
      await api.put('/profile', payload);
      await refreshPortfolio();
      showToast('Profile information updated successfully.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('image', file);
    setUploadingAvatar(true);
    try {
      const res = await api.post('/profile/avatar', fd);
      setForm((prev) => ({ ...prev, profileImageUrl: res.data.data.profileImageUrl }));
      await refreshPortfolio();
      showToast('Profile picture uploaded!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('resume', file);
    setUploadingResume(true);
    try {
      const res = await api.post('/profile/resume', fd);
      setForm((prev) => ({
        ...prev,
        resumeUrl: res.data.data.resumeUrl,
        resumeFileName: res.data.data.resumeFileName,
      }));
      await refreshPortfolio();
      showToast('Resume PDF uploaded!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setUploadingResume(false);
    }
  };

  const handleDeleteResume = async () => {
    try {
      await api.delete('/profile/resume');
      setForm((prev) => ({ ...prev, resumeUrl: '', resumeFileName: '' }));
      await refreshPortfolio();
      showToast('Resume removed.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteAvatar = async () => {
    try {
      await api.delete('/profile/avatar');
      setForm((prev) => ({ ...prev, profileImageUrl: '' }));
      await refreshPortfolio();
      showToast('Profile picture removed.', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) {
    return <div className="h-96 rounded-3xl bg-white border border-lightGray animate-pulse" />;
  }

  return (
    <div className="space-y-6">
      {/* Media Uploads: Avatar & Resume */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-lightGray bg-white p-5 sm:p-6 shadow-soft flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-charcoal text-white flex items-center justify-center font-display text-2xl font-bold">
            {form.profileImageUrl ? (
              <img
                src={resolveMediaUrl(form.profileImageUrl)}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              'SF'
            )}
          </div>
          <div className="flex-1">
            <h2 className="font-display text-base font-bold text-charcoal">Profile Picture</h2>
            <p className="text-xs text-neutral-500 mt-0.5">JPG, PNG, or WEBP up to 5MB</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-softBg border border-lightGray px-4 py-2 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary transition-colors">
                <Upload className="h-3.5 w-3.5" />
                {uploadingAvatar ? 'Uploading...' : 'Upload Photo'}
                <input type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />
              </label>
              {form.profileImageUrl && (
                <button
                  type="button"
                  onClick={handleDeleteAvatar}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-2 text-xs font-semibold text-deepRed hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-lightGray bg-white p-5 sm:p-6 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="min-w-0 w-full">
            <h2 className="font-display text-base font-bold text-charcoal flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Resume PDF
            </h2>
            <p className="text-xs text-neutral-500 mt-1 truncate">
              {form.resumeFileName ? form.resumeFileName : 'No resume PDF uploaded yet'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-deepRed transition-colors">
                <Upload className="h-3.5 w-3.5" />
                {uploadingResume ? 'Uploading...' : 'Upload PDF'}
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleResumeUpload}
                  className="hidden"
                />
              </label>
              {form.resumeUrl && (
                <button
                  type="button"
                  onClick={handleDeleteResume}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3.5 py-2 text-xs font-semibold text-deepRed hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="rounded-3xl border border-lightGray bg-white p-5 sm:p-8 shadow-soft space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-lightGray pb-4">
          <div className="flex items-center gap-2.5">
            <UserCheck className="h-5 w-5 text-primary" />
            <h2 className="font-display text-lg font-bold text-charcoal">
              Personal &amp; Contact Information
            </h2>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-semibold text-white shadow-redGlow hover:bg-deepRed disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Professional Role
            </label>
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Hero Heading
            </label>
            <input
              type="text"
              value={form.heroHeading}
              onChange={(e) => setForm({ ...form, heroHeading: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Animated Rotating Roles (comma separated)
            </label>
            <input
              type="text"
              value={form.rotatingRolesText}
              onChange={(e) => setForm({ ...form, rotatingRolesText: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Short Hero Introduction
            </label>
            <textarea
              rows={3}
              value={form.shortIntro}
              onChange={(e) => setForm({ ...form, shortIntro: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              About Biography
            </label>
            <textarea
              rows={4}
              value={form.biography}
              onChange={(e) => setForm({ ...form, biography: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Career Objective
            </label>
            <input
              type="text"
              value={form.careerObjective}
              onChange={(e) => setForm({ ...form, careerObjective: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Availability Badge Text
            </label>
            <input
              type="text"
              value={form.availabilityText}
              onChange={(e) => setForm({ ...form, availabilityText: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Contact Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="salman@example.com"
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Contact Phone
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+91 ..."
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
              Interests (comma separated)
            </label>
            <input
              type="text"
              value={form.interestsText}
              onChange={(e) => setForm({ ...form, interestsText: e.target.value })}
              className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-lightGray">
          <h3 className="font-display text-base font-bold text-charcoal mb-4">Social Media URLs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['github', 'linkedin', 'twitter', 'instagram', 'website'].map((key) => (
              <div key={key}>
                <label className="block text-xs font-bold uppercase text-neutral-600 mb-1.5">
                  {key} URL
                </label>
                <input
                  type="url"
                  value={form.socialLinks[key]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      socialLinks: { ...form.socialLinks, [key]: e.target.value },
                    })
                  }
                  placeholder={`https://${key}.com/...`}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-sm outline-none focus:border-primary focus:bg-white"
                />
              </div>
            ))}
          </div>
        </div>
      </form>
    </div>
  );
}
