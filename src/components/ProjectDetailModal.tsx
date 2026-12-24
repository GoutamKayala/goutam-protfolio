import { useEffect } from 'react';
import { ArrowUpRight, Code2, X } from 'lucide-react';
import type { ProjectItem } from '../../shared/types.ts';
import { ProjectArtwork } from './ProjectArtwork.tsx';
import { isSafeUrl } from '../utils/validation.ts';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLive = Boolean(project.liveUrl && isSafeUrl(project.liveUrl));
  const hasGithub = Boolean(project.githubUrl && isSafeUrl(project.githubUrl));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="plate-3d-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl text-[#0F172A]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 sm:px-6">
          <span className="truncate font-display text-sm font-bold text-[#0F172A]">
            {project.shortTitle}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="btn-3d-secondary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-slate-200 bg-[#F1F5F9] p-4 sm:p-6">
          <ProjectArtwork
            title={project.title}
            imageUrl={project.imageUrl}
            previewType={project.previewType}
          />
        </div>

        <div className="bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span>{project.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl"
          >
            {project.title}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#1E40AF]">{project.subtitle}</p>

          <p className="mt-5 text-[15px] leading-relaxed text-[#334155]">
            {project.longDescription || project.description}
          </p>

          {project.problemStatement && (
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h3 className="text-sm font-bold text-[#0F172A]">Problem Statement</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                {project.problemStatement}
              </p>
            </div>
          )}

          {project.objectives.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h3 className="text-sm font-bold text-[#0F172A]">Project Objectives</h3>
              <ul className="mt-2.5 space-y-1.5 text-sm text-[#334155]">
                {project.objectives.map((goal, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.highlights.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-5">
              <h3 className="text-sm font-bold text-[#0F172A]">Key Features</h3>
              <ul className="mt-3 grid gap-2 text-sm text-[#334155] sm:grid-cols-2">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.techStack.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-medium text-[#64748B]">Technologies Used</p>
              <p className="mt-1.5 text-sm font-semibold text-[#1E40AF]">
                {project.techStack.join(' · ')}
              </p>
            </div>
          )}

          {project.availabilityNote && !hasLive && (
            <p className="mt-5 text-xs text-[#64748B] italic">{project.availabilityNote}</p>
          )}

          {(hasLive || hasGithub) && (
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-primary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-white"
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-secondary inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-[#0F172A]"
                >
                  <Code2 className="h-4 w-4 text-[#1E40AF]" aria-hidden="true" />
                  GitHub Repository
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
