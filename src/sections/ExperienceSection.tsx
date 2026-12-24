import { useState } from 'react';
import { Award, ChevronDown, ChevronUp, GraduationCap, Trophy } from 'lucide-react';
import type { ProfileData, TimelineItem } from '../../shared/types.ts';
import { Reveal3D } from '../components/Reveal3D.tsx';
import { TiltCard } from '../components/TiltCard.tsx';

interface ExperienceSectionProps {
  timeline: ProfileData['timeline'];
}

const KIND_ICON: Record<TimelineItem['kind'], typeof GraduationCap> = {
  Education: GraduationCap,
  Certification: Award,
  Achievement: Trophy,
};

export function ExperienceSection({ timeline }: ExperienceSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = Math.max(0, timeline.length - 2);

  return (
    <section id="education" className="relative bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal3D className="mb-6 max-w-xl sm:mb-12">
          <p className="font-mono text-xs font-semibold text-[#1E40AF]">
            04. Education & Achievements
          </p>
          <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:mt-2 sm:text-3xl lg:text-4xl">
            Academic foundation and verified milestones.
          </h2>
        </Reveal3D>

        <div className="space-y-3 sm:space-y-5">
          {timeline.map((item, idx) => {
            const Icon = KIND_ICON[item.kind];
            const hiddenOnMobile = idx >= 2 && !expanded;
            return (
              <Reveal3D
                key={item.id}
                delay={idx * 0.03}
                className={hiddenOnMobile ? 'hidden sm:block' : ''}
              >
                <TiltCard
                  maxTilt={3}
                  lift={8}
                  className="plate-3d-strong grid gap-2 rounded-2xl p-4 sm:grid-cols-12 sm:gap-6 sm:p-7"
                >
                  <div className="flex items-center justify-between sm:col-span-3 sm:block">
                    <p className="font-mono text-[11px] font-semibold text-[#1E40AF] tabular-nums sm:text-xs">
                      {item.period}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#475569] sm:mt-1.5 sm:text-xs">
                      <Icon className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                      {item.kind}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <div className="flex flex-wrap items-baseline justify-between gap-1.5 sm:gap-2">
                      <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-xl">
                        {item.title}
                      </h3>
                      {item.highlight && (
                        <span className="font-mono text-[11px] font-semibold text-[#1E40AF] tabular-nums sm:text-xs">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-[#334155] sm:mt-1 sm:text-sm">
                      {item.organization}
                    </p>
                    <p className="mt-2 hidden max-w-2xl text-sm leading-relaxed text-[#475569] sm:block">
                      {item.description}
                    </p>
                    {expanded && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:hidden">
                        {item.description}
                      </p>
                    )}
                  </div>
                </TiltCard>
              </Reveal3D>
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <div className="mt-4 flex justify-center sm:hidden">
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((v) => !v)}
              className="btn-3d-secondary inline-flex min-h-[36px] items-center gap-1 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#1E40AF]"
            >
              {expanded ? (
                <>
                  Show less
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              ) : (
                <>
                  Show more ({hiddenCount})
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
