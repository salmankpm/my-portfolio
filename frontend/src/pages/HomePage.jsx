import { RefreshCw, AlertTriangle } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PortfolioSkeleton } from '../components/SkeletonLoader';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ExperienceSection from '../sections/ExperienceSection';
import ProjectsSection from '../sections/ProjectsSection';
import ServicesSection from '../sections/ServicesSection';
import EducationSection from '../sections/EducationSection';
import ContactSection from '../sections/ContactSection';
import CollaborationCard from '../components/CollaborationCard';

export default function HomePage() {
  const {
    profile,
    projects,
    skills,
    experiences,
    education,
    services,
    settings,
    loading,
    error,
    refreshPortfolio,
  } = usePortfolio();

  if (loading) {
    return <PortfolioSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 pt-24">
        <div className="max-w-md w-full rounded-3xl border border-lightGray bg-softBg p-8 text-center shadow-soft">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <AlertTriangle className="h-6 w-6" />
          </span>
          <h2 className="mt-4 font-display text-xl font-bold text-charcoal">
            Unable to Connect to Backend
          </h2>
          <p className="mt-2 text-sm text-neutral-600">{error}</p>
          <button
            type="button"
            onClick={refreshPortfolio}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-deepRed transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <HeroSection profile={profile} settings={settings} />
      <AboutSection profile={profile} education={education} experiences={experiences} />
      <SkillsSection skills={skills} />
      <ProjectsSection projects={projects} />

      {/* 3-Column Bento Row: Experience + Services + CTA Stats */}
      <section className="py-12 sm:py-16 bg-softBg border-y border-lightGray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex">
              <ExperienceSection experiences={experiences} />
            </div>
            <div className="lg:col-span-4 flex">
              <ServicesSection services={services} />
            </div>
            <div className="lg:col-span-4 flex">
              <CollaborationCard
                projectsCount={projects.length}
                skillsCount={skills.length}
                milestonesCount={experiences.length + education.length}
              />
            </div>
          </div>
        </div>
      </section>

      <EducationSection education={education} />
      <ContactSection profile={profile} settings={settings} />
    </>
  );
}
