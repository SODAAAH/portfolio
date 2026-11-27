import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  FolderGit2,
  Lightbulb,
  ShieldAlert,
  Wrench
} from 'lucide-react';
import { useState } from 'react';
import { FLAGSHIP_PROJECTS } from '../../data/projects';
import { ProjectDiagram } from '../visuals/ProjectDiagram';

interface ProjectsSectionProps {
  highlightedProjectId: string | null;
}

export function ProjectsSection({ highlightedProjectId }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'mababanaba-waters': true,
    solarscope: true,
    baonplan: true
  });

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-slate-800/80 bg-[#070B16] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div className="max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
              JM.OS // PROJECTS
            </span>
            <h2
              id="projects-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
            >
              Selected Flagship Work
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[#9FB0CA]">
              Three major builds spanning web systems, solar energy telemetry, and offline native
              Android software. Diagrams below illustrate system architecture, not live
              application screenshots.
            </p>
          </div>
          <span className="font-mono text-xs text-[#9FB0CA]">03 FLAGSHIP CASE STUDIES</span>
        </div>

        <div className="space-y-12">
          {FLAGSHIP_PROJECTS.map((project, idx) => {
            const isHighlighted = highlightedProjectId === project.id;
            const isExpanded = expandedIds[project.id] ?? true;
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                aria-labelledby={`project-title-${project.id}`}
                className={`rounded-xl border bg-[#0B1120] p-6 transition-colors duration-150 sm:p-8 ${
                  isHighlighted ? 'border-[#60A5FA]' : 'border-slate-800/90'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-6">
                  <div className="max-w-3xl space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                      <span className="rounded bg-[#17223B] px-2 py-0.5 text-[#60A5FA]">
                        PROJECT {project.index}
                      </span>
                      <span className="text-[#E8EEF7]">{project.type}</span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span className="text-[#9FB0CA]">{project.year}</span>
                    </div>
                    <h3
                      id={`project-title-${project.id}`}
                      className="font-display text-2xl font-bold tracking-tight text-[#E8EEF7] sm:text-3xl"
                    >
                      {project.name}
                    </h3>
                    <p className="text-xs font-medium text-[#9FB0CA] sm:text-sm">
                      {project.fullTitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#2563EB]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#060913] px-3.5 py-2 text-xs font-medium text-[#E8EEF7] transition-colors duration-150 hover:border-[#60A5FA] hover:text-[#60A5FA]"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div
                  className={`mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 ${
                    isReversed ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="space-y-5 lg:col-span-6">
                    <p className="text-base leading-relaxed text-[#E8EEF7]/95">
                      {project.description}
                    </p>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                          Purpose & Problem
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9FB0CA]">
                          {project.purpose}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                          My Contribution
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#9FB0CA]">
                          {project.contribution}
                        </p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#9FB0CA]">
                        <Code2 className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                        <span>Technology Stack</span>
                      </div>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-slate-700/80 bg-[#060913] px-2.5 py-1 font-mono text-xs text-[#E8EEF7]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <ProjectDiagram type={project.diagramType} caption={project.diagramLabel} />
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => toggleProject(project.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`project-deepdive-${project.id}`}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-xs font-medium text-[#9FB0CA] transition-colors duration-150 hover:text-[#E8EEF7]"
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                    )}
                    <span>
                      {isExpanded
                        ? 'Hide implementation details, challenges & learnings'
                        : 'Show implementation details, challenges & learnings'}
                    </span>
                  </button>

                  {isExpanded && (
                    <div
                      id={`project-deepdive-${project.id}`}
                      className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-3"
                    >
                      <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-5">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#60A5FA]">
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>IMPLEMENTED CAPABILITIES</span>
                        </div>
                        <ul className="mt-3 space-y-1.5 text-sm text-[#E8EEF7]/90">
                          {project.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#3B82F6]"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-5">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#8B7CF6]">
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>TECHNICAL CHALLENGES</span>
                        </div>
                        <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#9FB0CA]">
                          {project.challenges.map((challenge) => (
                            <li key={challenge}>{challenge}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-lg border border-slate-800/90 bg-[#060913] p-5">
                        <div className="flex items-center gap-2 font-mono text-xs text-[#34D399]">
                          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WHAT I LEARNED</span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#E8EEF7]/90">
                          {project.learned}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
