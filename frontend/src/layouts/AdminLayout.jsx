import { useState, useEffect } from 'react';
import { NavLink, Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  UserCircle2,
  FolderKanban,
  Cpu,
  Briefcase,
  GraduationCap,
  Layers,
  Mail,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const ADMIN_LINKS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/profile', label: 'Profile & Resume', icon: UserCircle2 },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Cpu },
  { to: '/admin/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/education', label: 'Education', icon: GraduationCap },
  { to: '/admin/services', label: 'Services', icon: Layers },
  { to: '/admin/messages', label: 'Messages', icon: Mail },
  { to: '/admin/settings', label: 'SEO & Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeLink = ADMIN_LINKS.find((l) => location.pathname.startsWith(l.to));

  useEffect(() => {
    if (!sidebarOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sidebarOpen]);

  const handleLogout = async () => {
    await logout();
    showToast('Logged out successfully.', 'info');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-softBg text-charcoal overflow-x-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[268px] max-w-[85vw] bg-white border-r border-lightGray flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-lightGray">
          <Link to="/admin/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-display font-bold shadow-redGlow">
              SF
            </span>
            <div>
              <p className="font-display text-sm font-bold text-charcoal">Portfolio CMS</p>
              <p className="text-[11px] font-medium text-primary">Admin Console</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-lg p-1.5 text-neutral-500 hover:bg-softBg"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-1">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-redGlow'
                      : 'text-neutral-600 hover:bg-softBg hover:text-charcoal'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-lightGray p-4 space-y-2.5">
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-2 rounded-2xl border border-lightGray bg-softBg px-4 py-2.5 text-xs font-semibold text-charcoal hover:border-primary/40 hover:text-primary transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Portfolio
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-charcoal px-4 py-2.5 text-xs font-semibold text-white hover:bg-deepRed transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-lightGray bg-white/90 backdrop-blur px-4 sm:px-8 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl border border-lightGray text-charcoal"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-charcoal">
                {activeLink?.label || 'Admin Dashboard'}
              </h1>
              <p className="hidden sm:block text-xs text-neutral-500">
                Manage dynamic portfolio data stored in MongoDB
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-charcoal">{admin?.name || 'Admin'}</p>
              <p className="text-[11px] text-neutral-500">{admin?.email}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-display font-bold text-sm">
              {(admin?.name || 'A').charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
