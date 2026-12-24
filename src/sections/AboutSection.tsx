import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ProfileData } from '../../shared/types.ts';
import { TiltCard } from '../components/TiltCard.tsx';
import { Reveal3D } from '../components/Reveal3D.tsx';

interface AboutSectionProps {
  profile: ProfileData;
}

export function AboutSection({ profile }: AboutSectionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="relative bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal3D className="mb-6 max-w-2xl sm:mb-12">
          <p className="font-mono text-xs font-semibold text-[#1E40AF]">01. About</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:mt-2 sm:text-3xl lg:text-4xl">
            {profile.aboutHeading}
          </h2>
        </Reveal3D>

        <div className="grid items-stretch gap-5 lg:grid-cols-12 lg:gap-8">
          <Reveal3D className="flex flex-col justify-between gap-4 sm:gap-6 lg:col-span-7" delay={0.04}>
            <TiltCard maxTilt={3} lift={8} className="plate-3d-strong rounded-2xl p-4 sm:p-8">
              <div className="space-y-3 text-sm leading-relaxed text-[#334155] sm:space-y-4 sm:text-[15px]">
                {profile.aboutParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className={`${idx === 0 ? 'font-semibold text-[#0F172A]' : 'text-[#334155]'} ${
                      idx > 0 && !expanded ? 'hidden sm:block' : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((v) => !v)}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] sm:hidden"
              >
                {expanded ? (
                  <>
                    Show less
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Show more
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </TiltCard>

            <div className="hidden gap-4 sm:grid sm:grid-cols-2">
              {profile.stats.slice(0, 4).map((stat) => (
                <TiltCard
                  key={stat.label}
                  maxTilt={5.5}
                  lift={10}
                  className="plate-3d rounded-xl p-5"
                >
                  <p className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#475569]">{stat.label}</p>
                </TiltCard>
              ))}
            </div>
          </Reveal3D>

          {/* Elevated 3D engineering profile plate: collapsed under Show more on mobile, always shown on desktop */}
          <Reveal3D
            className={`flex-col lg:col-span-5 ${expanded ? 'flex' : 'hidden sm:flex'}`}
            delay={0.06}
          >
            <TiltCard
              maxTilt={6}
              lift={12}
              className="plate-3d-strong flex flex-1 flex-col justify-between rounded-2xl p-4 sm:p-7"
            >
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 sm:pb-4">
                <span className="font-display text-sm font-bold text-[#0F172A]">
                  {profile.name}
                </span>
                <span className="font-mono text-xs font-semibold text-[#1E40AF]">
                  {profile.monogram}
                </span>
              </div>

              <div className="my-5 space-y-4 sm:my-8 sm:space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#64748B]">Academic Focus</p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                    B.Tech Computer Science · Expected 2028
                  </p>
                  <p className="mt-0.5 text-xs text-[#475569]">
                    Anil Neerukonda Institute of Technology & Sciences
                  </p>
                </div>

                <div className="border-t border-slate-200/80 pt-3 sm:pt-4">
                  <p className="text-xs font-medium text-[#64748B]">Core Engineering Focus</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#334155]">
                    Full-stack MERN applications, real-time WebSocket workflows, REST API architecture, authentication, and interactive 3D web experiences.
                  </p>
                </div>

                <div className="border-t border-slate-200/80 pt-3 sm:pt-4">
                  <p className="text-xs font-medium text-[#64748B]">Featured Work</p>
                  <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                    ParkSmart · CivicConnect · BuildConnect
                  </p>
                </div>
              </div>

              <div className="space-y-1 border-t border-slate-200/80 pt-4 text-xs sm:pt-5">
                <p className="font-semibold text-[#0F172A]">{profile.tagline}</p>
                <p className="text-[#475569]">
                  ANITS · B.Tech Computer Science (Expected 2028)
                </p>
              </div>
            </TiltCard>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
}
