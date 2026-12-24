import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react';
import type { ProfileData, ProjectItem } from '../../shared/types.ts';
import { isSafeUrl } from '../utils/validation.ts';
import { downloadResumeFile } from '../utils/resume.ts';
import { useToast } from '../components/ToastProvider.tsx';
import { Reveal3D } from '../components/Reveal3D.tsx';
import { TiltCard } from '../components/TiltCard.tsx';

interface ContactSectionProps {
  profile: ProfileData;
  projects: ProjectItem[];
}

export function ContactSection({ profile, projects }: ContactSectionProps) {
  const { showToast } = useToast();

  const handleDownloadResume = async () => {
    await downloadResumeFile(profile, projects);
    showToast('Downloading Kayala_Goutam.pdf');
  };

  const socialLinks = [
    { label: 'LinkedIn', href: profile.linkedinUrl },
    { label: 'GitHub', href: profile.githubUrl },
  ].filter((item) => item.href && isSafeUrl(item.href));

  return (
    <section id="contact" className="relative bg-transparent pt-4 pb-12 sm:pt-8 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal3D>
          <TiltCard
            maxTilt={2.5}
            lift={10}
            className="plate-3d-dark rounded-2xl p-5 text-[#F8FAFC] sm:rounded-3xl sm:p-10 lg:p-12"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-10">
              <div className="max-w-lg">
                <p className="font-mono text-xs font-semibold text-[#60A5FA]">05. Contact</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:mt-2.5 sm:text-3xl lg:text-4xl">
                  Let&apos;s Connect
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-[15px]">
                  Open to software engineering internships, collaborations, and interesting project discussions.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg border border-white/20 bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#60A5FA] hover:bg-white/[0.14] sm:min-h-[42px] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="btn-3d-primary inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white sm:min-h-[42px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm"
                >
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="sm:hidden">Resume PDF</span>
                  <span className="hidden sm:inline">Download Resume</span>
                </button>
              </div>
            </div>

            <div className="relative z-10 mt-6 grid gap-4 border-t border-white/15 pt-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 sm:pt-8 lg:grid-cols-3">
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-slate-400 sm:text-xs">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => showToast(`Opening mail app for ${profile.email}`)}
                  className="mt-1 inline-flex min-h-[36px] max-w-full items-center gap-2 break-all text-xs font-semibold text-white transition-colors hover:text-[#93C5FD] sm:text-sm"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#60A5FA] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="underline-offset-4 hover:underline">{profile.email}</span>
                </a>
              </div>

              {profile.phone && (
                <div>
                  <p className="text-[11px] font-medium text-slate-400 sm:text-xs">Phone</p>
                  <a
                    href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}
                    onClick={() => showToast(`Calling ${profile.phone}`)}
                    className="mt-1 inline-flex min-h-[36px] items-center gap-2 text-xs font-semibold text-white tabular-nums transition-colors hover:text-[#93C5FD] sm:text-sm"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#60A5FA] sm:h-4 sm:w-4" aria-hidden="true" />
                    <span className="underline-offset-4 hover:underline">{profile.phone}</span>
                  </a>
                </div>
              )}

              <div className="flex items-end sm:justify-start lg:justify-end">
                <p className="text-xs text-slate-400">
                  © {new Date().getFullYear()} {profile.name}
                </p>
              </div>
            </div>
          </TiltCard>
        </Reveal3D>
      </div>
    </section>
  );
}
