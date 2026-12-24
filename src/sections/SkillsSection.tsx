import { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Cpu, Database, Layers, Server, Terminal } from 'lucide-react';
import type { ProfileData, SkillCategory } from '../../shared/types.ts';
import { TiltCard } from '../components/TiltCard.tsx';
import { Reveal3D } from '../components/Reveal3D.tsx';

interface SkillsSectionProps {
  skills: ProfileData['skills'];
}

const CATEGORY_ORDER: SkillCategory[] = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'Developer Tools',
  'Core Computer Science',
];

const CATEGORY_ICON: Record<SkillCategory, typeof Code2> = {
  'Programming Languages': Code2,
  Frontend: Layers,
  Backend: Server,
  Database: Database,
  'Developer Tools': Terminal,
  'Core Computer Science': Cpu,
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((group) => group.items.length > 0);

  const hiddenCount = Math.max(0, grouped.length - 2);

  return (
    <section id="skills" className="relative bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal3D className="mb-6 flex flex-col justify-between gap-2 sm:mb-12 sm:flex-row sm:items-end sm:gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold text-[#1E40AF]">02. Skills</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:mt-2 sm:text-3xl lg:text-4xl">
              Technologies I Work With
            </h2>
          </div>
          <p className="hidden max-w-sm text-sm text-[#475569] sm:block">
            Core stack and computer science foundations applied across full-stack MERN and interactive web engineering projects.
          </p>
        </Reveal3D>

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {grouped.map((group, idx) => {
            const Icon = CATEGORY_ICON[group.category];
            const hiddenOnMobile = idx >= 2 && !expanded;
            return (
              <Reveal3D
                key={group.category}
                delay={idx * 0.03}
                className={`h-full ${hiddenOnMobile ? 'hidden sm:block' : ''}`}
              >
                <TiltCard
                  maxTilt={6.5}
                  lift={14}
                  className="plate-3d-strong flex h-full flex-col rounded-2xl p-4 sm:p-6"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-3 sm:pb-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1E40AF] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_1px_2px_rgba(30,64,175,0.15)] sm:h-8 sm:w-8">
                        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#0F172A] sm:text-base">
                        {group.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums sm:text-xs">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Compact inline summary on mobile, structured list on desktop */}
                  <p className="mt-3 text-xs leading-relaxed font-medium text-[#334155] sm:hidden">
                    {group.items.map((skill) => skill.name).join(' · ')}
                  </p>
                  <ul className="mt-5 hidden space-y-2.5 text-sm font-medium text-[#334155] sm:block">
                    {group.items.map((skill) => (
                      <li key={skill.id} className="leading-snug">
                        {skill.name}
                      </li>
                    ))}
                  </ul>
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
