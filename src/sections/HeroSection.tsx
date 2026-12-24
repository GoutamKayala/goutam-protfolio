import { ArrowDown, ArrowDownRight, Download, Mail } from 'lucide-react';
import type { ProfileData, ProjectItem } from '../../shared/types.ts';
import { downloadResumeFile } from '../utils/resume.ts';
import { useToast } from '../components/ToastProvider.tsx';
import { TiltCard } from '../components/TiltCard.tsx';

interface HeroSectionProps {
  profile: ProfileData;
  projects: ProjectItem[];
}

export function HeroSection({ profile, projects }: HeroSectionProps) {
  const { showToast } = useToast();

  const handleExploreClick = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDownloadResume = async () => {
    await downloadResumeFile(profile, projects);
    showToast('Downloading Kayala_Goutam.pdf');
  };

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center overflow-x-clip bg-transparent pt-22 pb-10 sm:pt-28 sm:pb-12 lg:min-h-[100svh] lg:pt-24"
    >
      {/* Subtle readability veil protecting copy on mobile and left desktop while letting the 3D sculpture gleam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_95%_48%_at_50%_28%,rgba(242,244,248,0.92)_0%,rgba(242,244,248,0.78)_56%,rgba(242,244,248,0.14)_100%)] lg:bg-[radial-gradient(ellipse_62%_70%_at_22%_45%,rgba(242,244,248,0.95)_0%,rgba(242,244,248,0.72)_54%,transparent_90%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Portrait: Compact & centered at top on mobile/tablet; full right column on desktop */}
          <div className="order-1 flex min-w-0 flex-col justify-center lg:order-2 lg:col-span-5">
            <TiltCard
              maxTilt={5.5}
              lift={10}
              className="plate-3d-strong mx-auto w-full max-w-[148px] rounded-2xl p-1.5 sm:max-w-[205px] sm:p-2 lg:mx-0 lg:ml-auto lg:max-w-[345px] lg:p-2.5"
            >
              <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-[#E7E4DE]">
                <img
                  src={profile.portraitUrl}
                  alt={`Portrait of ${profile.name}`}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-square w-full object-cover object-[50%_20%] lg:aspect-[4/4.6]"
                />
              </div>
            </TiltCard>
          </div>

          {/* Copy & CTAs: Compact & centered below portrait on mobile/tablet; left column on desktop */}
          <div className="order-2 flex min-w-0 flex-col items-center justify-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#1E40AF] uppercase sm:text-[13px]">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-display text-[clamp(2.35rem,6.8vw,5.1rem)] leading-[0.98] font-extrabold tracking-[-0.035em] text-[#0F172A] sm:mt-2">
              {profile.name.split(' ')[0]}{' '}
              <span className="bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-[#0284C7] bg-clip-text text-transparent">
                {profile.name.split(' ').slice(1).join(' ')}
              </span>
            </h1>
            <p className="mt-2 font-display text-[15px] leading-snug font-semibold tracking-tight text-[#1E293B] sm:mt-4 sm:text-xl lg:text-2xl">
              {profile.heroHeadingLead} {profile.heroHeadingHighlight} {profile.heroHeadingTrail}
            </p>
            <p className="mt-1 font-mono text-[11px] font-semibold tracking-wide text-[#1E40AF] sm:mt-2 sm:text-[13px]">
              {profile.role}
            </p>
            <p className="mt-2 hidden max-w-xl text-sm leading-relaxed text-[#334155] sm:mt-3 sm:block sm:text-[15px]">
              {profile.heroIntro}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:mt-7 sm:gap-3 lg:justify-start">
              <button
                type="button"
                onClick={handleExploreClick}
                className="btn-3d-primary inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold text-white sm:min-h-[44px] sm:gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm"
              >
                <span className="sm:hidden">Projects</span>
                <span className="hidden sm:inline">Explore My Projects</span>
                <ArrowDownRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="btn-3d-secondary inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#0F172A] sm:min-h-[44px] sm:gap-1.5 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <Download className="h-3.5 w-3.5 text-[#1E40AF] sm:h-4 sm:w-4" aria-hidden="true" />
                <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Download Resume</span>
              </button>
              <button
                type="button"
                onClick={handleContactClick}
                className="btn-3d-secondary inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold text-[#0F172A] sm:min-h-[44px] sm:gap-1.5 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <Mail className="h-3.5 w-3.5 text-[#1E40AF] sm:h-4 sm:w-4" aria-hidden="true" />
                <span className="sm:hidden">Contact</span>
                <span className="hidden sm:inline">Contact Me</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full-width floating 3D stats bar beneath the split */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-12 sm:gap-4 md:grid-cols-4">
          {profile.stats.slice(0, 4).map((stat) => (
            <TiltCard
              key={stat.label}
              maxTilt={4.5}
              lift={8}
              className="plate-3d rounded-xl px-3.5 py-3 sm:px-5 sm:py-4"
            >
              <span className="block font-display text-lg font-bold tracking-tight text-[#0F172A] tabular-nums sm:text-2xl lg:text-3xl">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[11px] font-medium leading-tight text-[#475569] sm:text-xs">
                {stat.label}
              </span>
            </TiltCard>
          ))}
        </div>

        <div className="mt-7 hidden justify-center lg:flex">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#475569] transition-colors hover:text-[#1E40AF]"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
