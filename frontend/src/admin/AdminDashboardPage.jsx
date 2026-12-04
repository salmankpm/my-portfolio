import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban,
  Cpu,
  Mail,
  Briefcase,
  ArrowUpRight,
  Layers,
  GraduationCap,
} from 'lucide-react';
import api from '../services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await api.get('/dashboard/stats');
        if (active) setStats(res.data.data);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-pulse">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 rounded-3xl bg-white border border-lightGray" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-white p-6 text-sm text-deepRed">
        Failed to load dashboard statistics: {error}
      </div>
    );
  }

  const counts = stats?.counts || {};
  const projectBars = stats?.charts?.projectsByCategory || [];
  const skillBars = stats?.charts?.skillsByCategory || [];
  const maxProjectCount = Math.max(1, ...projectBars.map((b) => b.count));
  const maxSkillCount = Math.max(1, ...skillBars.map((b) => b.count));

  const cards = [
    {
      label: 'Total Projects',
      value: counts.projects ?? 0,
      sub: `${counts.featuredProjects ?? 0} featured`,
      icon: FolderKanban,
      to: '/admin/projects',
      accent: 'bg-primary text-white',
    },
    {
      label: 'Total Skills',
      value: counts.skills ?? 0,
      sub: `${counts.configuredSkillProficiencies ?? 0} with proficiency %`,
      icon: Cpu,
      to: '/admin/skills',
      accent: 'bg-charcoal text-white',
    },
    {
      label: 'Unread Messages',
      value: counts.unreadMessages ?? 0,
      sub: `${counts.messages ?? 0} total received`,
      icon: Mail,
      to: '/admin/messages',
      accent: 'bg-primary/10 text-primary',
    },
    {
      label: 'Services & Timeline',
      value: (counts.services ?? 0) + (counts.experiences ?? 0) + (counts.education ?? 0),
      sub: `${counts.services ?? 0} services • ${counts.experiences ?? 0} exp • ${counts.education ?? 0} edu`,
      icon: Layers,
      to: '/admin/services',
      accent: 'bg-softBg text-charcoal border border-lightGray',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              to={card.to}
              className="group rounded-3xl border border-lightGray bg-white p-6 shadow-soft hover:border-primary/40 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center justify-between">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.accent}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-4 w-4 text-neutral-400 group-hover:text-primary transition-colors" />
              </div>
              <p className="mt-5 text-xs font-bold uppercase tracking-wider text-neutral-400">
                {card.label}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-charcoal">{card.value}</p>
              <p className="mt-1 text-xs text-neutral-500">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Interactive Distribution Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-lg font-bold text-charcoal">
                Projects by Category
              </h2>
              <p className="text-xs text-neutral-500">Live breakdown from MongoDB</p>
            </div>
            <FolderKanban className="h-5 w-5 text-primary" />
          </div>

          {projectBars.length === 0 ? (
            <p className="text-sm text-neutral-400 py-8 text-center">No project data yet.</p>
          ) : (
            <div className="space-y-4">
              {projectBars.map((item) => {
                const widthPct = Math.round((item.count / maxProjectCount) * 100);
                return (
                  <div key={item.label} className="group">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-charcoal">{item.label}</span>
                      <span className="text-primary">{item.count} projects</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-softBg">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-deepRed transition-all duration-500 group-hover:brightness-110"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-lg font-bold text-charcoal">
                Skills by Domain
              </h2>
              <p className="text-xs text-neutral-500">Live distribution across stack layers</p>
            </div>
            <Cpu className="h-5 w-5 text-primary" />
          </div>

          {skillBars.length === 0 ? (
            <p className="text-sm text-neutral-400 py-8 text-center">No skills added yet.</p>
          ) : (
            <div className="space-y-4">
              {skillBars.map((item) => {
                const widthPct = Math.round((item.count / maxSkillCount) * 100);
                return (
                  <div key={item.label} className="group">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                      <span className="text-charcoal">{item.label}</span>
                      <span className="text-charcoal">{item.count} skills</span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-softBg">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-charcoal group-hover:bg-primary transition-all duration-500"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Recent Messages & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-charcoal">Recent Messages</h2>
            <Link
              to="/admin/messages"
              className="text-xs font-bold text-primary hover:text-deepRed"
            >
              Manage Inbox →
            </Link>
          </div>
          {stats?.recentMessages?.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-400">
              No contact messages received yet.
            </p>
          ) : (
            <div className="divide-y divide-lightGray">
              {stats.recentMessages.map((msg) => (
                <div key={msg._id} className="py-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-charcoal truncate">{msg.name}</p>
                      {!msg.isRead && (
                        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-neutral-700 truncate">{msg.subject}</p>
                    <p className="text-[11px] text-neutral-400 truncate">{msg.email}</p>
                  </div>
                  <span className="shrink-0 text-[11px] text-neutral-400">
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-bold text-charcoal">Recent Projects</h2>
            <Link
              to="/admin/projects"
              className="text-xs font-bold text-primary hover:text-deepRed"
            >
              Manage Projects →
            </Link>
          </div>
          {stats?.recentProjects?.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-400">No projects added yet.</p>
          ) : (
            <div className="divide-y divide-lightGray">
              {stats.recentProjects.map((proj) => (
                <div key={proj._id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-charcoal truncate">{proj.title}</p>
                    <p className="text-xs text-neutral-500 truncate">
                      {(proj.techStack || []).join(' • ')}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-softBg border border-lightGray px-3 py-1 text-[11px] font-semibold text-charcoal">
                    {proj.category}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="rounded-3xl border border-lightGray bg-white p-6 shadow-soft flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Briefcase className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-charcoal">Quick Content Links</p>
            <p className="text-xs text-neutral-500">Jump directly to update timeline &amp; profile</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            to="/admin/profile"
            className="rounded-full border border-lightGray bg-softBg px-4 py-2 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary"
          >
            Update Profile &amp; Resume
          </Link>
          <Link
            to="/admin/experience"
            className="rounded-full border border-lightGray bg-softBg px-4 py-2 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary"
          >
            <Briefcase className="inline h-3.5 w-3.5 mr-1" />
            Experience
          </Link>
          <Link
            to="/admin/education"
            className="rounded-full border border-lightGray bg-softBg px-4 py-2 text-xs font-semibold text-charcoal hover:border-primary hover:text-primary"
          >
            <GraduationCap className="inline h-3.5 w-3.5 mr-1" />
            Education
          </Link>
        </div>
      </div>
    </div>
  );
}
