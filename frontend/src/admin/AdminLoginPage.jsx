import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, ShieldCheck, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function AdminLoginPage() {
  const { isAuthenticated, needsSetup, loading, login, setupInitialAdmin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: 'Salman Faris',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (needsSetup) {
      if (!form.name.trim() || !form.email.trim() || !form.password) {
        setErrorMsg('Please complete all required setup fields.');
        return;
      }
      if (form.password.length < 8) {
        setErrorMsg('Password must be at least 8 characters long.');
        return;
      }
      if (form.password !== form.confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return;
      }
    } else if (!form.email.trim() || !form.password) {
      setErrorMsg('Email and password are required.');
      return;
    }

    setSubmitting(true);
    try {
      if (needsSetup) {
        await setupInitialAdmin({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
        });
        showToast('Initial admin account created! Welcome to your CMS.', 'success');
      } else {
        await login({
          email: form.email.trim(),
          password: form.password,
        });
        showToast('Welcome back to the Admin Console.', 'success');
      }
      navigate('/admin/dashboard', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-softBg px-4 py-12 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-deepRed/10 blur-3xl" />

      <div className="relative z-10 w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Portfolio
        </Link>

        <div className="rounded-3xl border border-lightGray bg-white p-7 sm:p-9 shadow-card">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-redGlow">
              {needsSetup ? <ShieldCheck className="h-6 w-6" /> : <Lock className="h-5 w-5" />}
            </span>
            <div>
              <h1 className="font-display text-xl font-extrabold text-charcoal">
                {needsSetup ? 'Initial Admin Setup' : 'Admin Sign In'}
              </h1>
              <p className="text-xs text-neutral-500">
                {needsSetup
                  ? 'Create your secure super-admin account to unlock the CMS.'
                  : 'Authenticate to manage your portfolio content.'}
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-deepRed">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {needsSetup && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Admin Name
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition-colors"
                  placeholder="Salman Faris"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition-colors"
                placeholder="admin@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-3 pr-11 text-sm outline-none focus:border-primary focus:bg-white transition-colors"
                  placeholder={needsSetup ? 'Minimum 8 characters' : 'Enter your password'}
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-charcoal"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {needsSetup && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1.5">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  className="w-full rounded-2xl border border-lightGray bg-softBg px-4 py-3 text-sm outline-none focus:border-primary focus:bg-white transition-colors"
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || loading}
              className="mt-2 w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-white shadow-redGlow hover:bg-deepRed disabled:opacity-60 transition-colors"
            >
              {submitting
                ? 'Please wait...'
                : needsSetup
                  ? 'Create Admin Account & Enter'
                  : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
