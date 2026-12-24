import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ChevronUp, Code2 } from 'lucide-react';
import type { ProjectItem } from '../../shared/types.ts';
import { filterProjects, isSafeUrl, type FilterOption } from '../utils/validation.ts';
import { ProjectArtwork } from '../components/ProjectArtwork.tsx';
import { ProjectDetailModal } from '../components/ProjectDetailModal.tsx';
import { TiltCard } from '../components/TiltCard.tsx';
import { Reveal3D } from '../components/Reveal3D.tsx';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const FILTERS: FilterOption[] = [
  'All Projects',
  'Full Stack',
  'AI Integration',
  'Android Applications',
];

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All Projects');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(() => filterProjects(projects, filter), [projects, filter]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="relative bg-transparent py-11 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal3D className="mb-6 flex flex-col justify-between gap-4 sm:mb-12 sm:gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold text-[#1E40AF]">03. Featured Projects</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:mt-2 sm:text-3xl lg:text-4xl">
              Selected web and mobile engineering projects.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="plate-3d grid w-full grid-cols-2 gap-1 rounded-xl p-1 sm:inline-flex sm:w-auto sm:flex-wrap sm:items-center sm:p-1.5"
          >
            {FILTERS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(option)}
                  className={`min-h-[34px] shrink-0 whitespace-nowrap rounded-lg px-2 py-1 text-center text-[11px] font-semibold transition-all sm:min-h-[38px] sm:px-3.5 sm:py-1.5 sm:text-xs ${
                    active
                      ? 'btn-3d-primary text-white'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </Reveal3D>

        {visibleProjects.length === 0 ? (
          <div className="plate-3d rounded-2xl p-8 text-center text-xs font-medium text-[#475569] sm:p-12 sm:text-sm">
            No {filter.toLowerCase()} projects are currently listed.
          </div>
        ) : (
          <div className="grid gap-5 sm:gap-7 lg:grid-cols-12">
            {visibleProjects.map((project, idx) => {
              const isHeroFeatured =
                idx === 0 && filter === 'All Projects' && visibleProjects.length >= 3;
              const colClass = isHeroFeatured ? 'lg:col-span-12' : 'lg:col-span-6';
              const hasLive = Boolean(project.liveUrl && isSafeUrl(project.liveUrl));
              const hasGithub = Boolean(project.githubUrl && isSafeUrl(project.githubUrl));
              const isExpanded = Boolean(expandedIds[project.id]);

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 12, rotateX: 4 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformPerspective: 1100 }}
                  className={colClass}
                >
                  <TiltCard
                    maxTilt={isHeroFeatured ? 2.5 : 3.5}
                    lift={10}
                    className={`plate-3d-strong group flex h-full flex-col overflow-hidden rounded-2xl ${
                      isHeroFeatured ? 'lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    {/* Visual Preview Chamber */}
                    <div
                      className={`flex flex-col justify-center bg-[#F1F5F9]/85 p-3 sm:p-6 ${
                        isHeroFeatured
                          ? 'border-b border-slate-200/80 lg:col-span-7 lg:border-r lg:border-b-0'
                          : 'border-b border-slate-200/80 lg:min-h-[556px]'
                      }`}
                    >
                      <div className="flex flex-1 flex-col">
                        <ProjectArtwork
                          title={project.title}
                          imageUrl={project.imageUrl}
                          previewType={project.previewType}
                        />
                      </div>
                    </div>

                    {/* Narrative & Action Slot */}
                    <div
                      className={`flex flex-1 flex-col p-4 sm:p-8 ${
                        isHeroFeatured ? 'justify-center lg:col-span-5' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#64748B] sm:gap-2 sm:text-xs">
                        <span className="font-mono font-semibold text-[#1E40AF] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A] sm:mt-2.5 sm:text-2xl">
                        {project.title}
                      </h3>

                      <p
                        className={`mt-2 text-xs leading-relaxed text-[#334155] sm:mt-3 sm:text-sm ${
                          isExpanded ? '' : 'line-clamp-2 sm:line-clamp-none'
                        }`}
                      >
                        {project.description}
                      </p>

                      {project.highlights.length > 0 && (
                        <ul
                          className={`mt-3 space-y-1 text-xs text-[#334155] sm:mt-4 ${
                            isExpanded ? 'block' : 'hidden sm:block'
                          }`}
                        >
                          {project.highlights.slice(0, isHeroFeatured ? 5 : 3).map((item, fIdx) => (
                            <li key={fIdx} className="leading-snug">
                              — {item}
                            </li>
                          ))}
                        </ul>
                      )}

                      {project.techStack.length > 0 && (
                        <p className="mt-3 text-[11px] font-semibold text-[#1E40AF] sm:mt-5 sm:text-xs">
                          {project.techStack.join(' · ')}
                        </p>
                      )}

                      {project.availabilityNote && !hasLive && (
                        <p className="mt-2 text-[11px] text-[#64748B] italic sm:mt-3 sm:text-xs">
                          {project.availabilityNote}
                        </p>
                      )}

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() => toggleExpanded(project.id)}
                        className="mt-2.5 inline-flex w-fit items-center gap-1 text-xs font-semibold text-[#1E40AF] sm:hidden"
                      >
                        {isExpanded ? (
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

                      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-4 sm:gap-2.5 sm:pt-6">
                        <button
                          type="button"
                          onClick={() => setSelected(project)}
                          className="btn-3d-primary inline-flex min-h-[36px] items-center justify-center rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white sm:min-h-[40px] sm:px-4 sm:py-2"
                        >
                          <span className="sm:hidden">Details</span>
                          <span className="hidden sm:inline">View Details</span>
                        </button>

                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-3d-secondary inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0F172A] sm:min-h-[40px] sm:gap-1.5 sm:px-4 sm:py-2"
                          >
                            Live Demo
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                          </a>
                        )}

                        {hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-3d-secondary inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0F172A] sm:min-h-[40px] sm:gap-1.5 sm:px-4 sm:py-2"
                          >
                            <Code2 className="h-3.5 w-3.5 text-[#1E40AF]" aria-hidden="true" />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
