import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2
} from 'lucide-react';
import { useState } from 'react';
import { FLAGSHIP_PROJECTS } from '../../data/projects';
import { ProjectDiagram } from '../visuals/ProjectDiagram';
import { ProjectVisualFrame } from '../visuals/ProjectVisualFrame';

interface ProjectsSectionProps {
  highlightedProjectId: string | null;
}

export function ProjectsSection({ highlightedProjectId }: ProjectsSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="border-b border-[#D4CEC0] bg-[#FAF8F3] pt-20 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#9E4712]">Selected Flagship Work</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#171815] text-balance sm:text-5xl"
            >
              Three systems built from the ground up
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#52524B]">
            Each build carries its own problem domain—municipal water logistics, residential solar
            telemetry, and offline Android personal finance.
          </p>
        </div>
      </div>

      {FLAGSHIP_PROJECTS.map((project, idx) => {
        const isDark = idx === 1;
        const isRecessed = idx === 2;
        const isExpanded = expandedIds[project.id] ?? false;
        const isHighlighted = highlightedProjectId === project.id;
        const isReversed = idx === 1;

        const bandClass = isDark
          ? 'bg-[#121311] text-[#F5F2EB]'
          : isRecessed
            ? 'border-y border-[#D4CEC0] bg-[#EAE5DA] text-[#171815]'
            : 'border-b border-[#D4CEC0] bg-[#FAF8F3] text-[#171815]';

        return (
          <article
            key={project.id}
            id={`project-${project.id}`}
            aria-labelledby={`project-title-${project.id}`}
            className={`${bandClass} py-16 sm:py-24 ${
              isHighlighted
                ? isDark
                  ? 'ring-2 ring-inset ring-[#EB8647]'
                  : 'ring-2 ring-inset ring-[#D96B27]'
                : ''
            }`}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div
                className={`flex flex-wrap items-start justify-between gap-6 border-b pb-6 ${
                  isDark ? 'border-[#2E302B]' : 'border-[#D4CEC0]'
                }`}
              >
                <div className="max-w-3xl space-y-2">
                  <div
                    className={`flex flex-wrap items-center gap-3 font-mono text-xs ${
                      isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'
                    }`}
                  >
                    <span className={isDark ? 'text-[#EB8647]' : 'text-[#9E4712]'}>
                      PROJECT {project.index}
                    </span>
                    <span aria-hidden="true">/</span>
                    <span>{project.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3
                    id={`project-title-${project.id}`}
                    className={`font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl ${
                      isDark ? 'text-[#F5F2EB]' : 'text-[#171815]'
                    }`}
                  >
                    {project.name}
                  </h3>

                  <p className={`text-sm ${isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'}`}>
                    {project.fullTitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded bg-[#D96B27] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#BF581A]"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-10 items-center gap-1.5 rounded border px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                      isDark
                        ? 'border-[#2E302B] bg-[#1C1D1A] text-[#F5F2EB] hover:border-[#EB8647] hover:text-[#EB8647]'
                        : 'border-[#D4CEC0] bg-[#F5F2EB] text-[#171815] hover:border-[#171815]'
                    }`}
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div
                className={`mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 ${
                  isReversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="space-y-6 lg:col-span-5">
                  <p
                    className={`font-display text-xl leading-[1.45] ${
                      isDark ? 'text-[#F5F2EB]' : 'text-[#171815]'
                    }`}
                  >
                    {project.description}
                  </p>

                  <div className="space-y-4 text-sm leading-[1.65]">
                    <div>
                      <h4
                        className={`font-sans text-xs font-semibold uppercase tracking-wider ${
                          isDark ? 'text-[#EB8647]' : 'text-[#9E4712]'
                        }`}
                      >
                        Purpose
                      </h4>
                      <p className={`mt-1.5 ${isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'}`}>
                        {project.purpose}
                      </p>
                    </div>

                    <div>
                      <h4
                        className={`font-sans text-xs font-semibold uppercase tracking-wider ${
                          isDark ? 'text-[#EB8647]' : 'text-[#9E4712]'
                        }`}
                      >
                        My Contribution
                      </h4>
                      <p className={`mt-1.5 ${isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'}`}>
                        {project.contribution}
                      </p>
                    </div>

                    {project.demoAccess && (
                      <div
                        className={`rounded border px-3.5 py-2.5 text-xs leading-relaxed ${
                          isDark
                            ? 'border-[#2E302B] bg-[#1C1D1A] text-[#F5F2EB]'
                            : 'border-[#D4CEC0] bg-[#F5F2EB] text-[#171815]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider ${
                            isDark ? 'text-[#4ADE80]' : 'text-[#15803D]'
                          }`}
                        >
                          Demo Access ·{' '}
                        </span>
                        <span>{project.demoAccess}</span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`border-t pt-4 ${
                      isDark ? 'border-[#2E302B]' : 'border-[#D4CEC0]'
                    }`}
                  >
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        isDark ? 'text-[#B8B3A6]' : 'text-[#6B6A61]'
                      }`}
                    >
                      Stack
                    </p>
                    <p
                      className={`mt-1.5 font-mono text-xs leading-relaxed ${
                        isDark ? 'text-[#F5F2EB]' : 'text-[#171815]'
                      }`}
                    >
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <ProjectVisualFrame project={project} darkSurface={isDark} />
                </div>
              </div>

              <div
                className={`mt-8 border-t pt-5 ${
                  isDark ? 'border-[#2E302B]' : 'border-[#D4CEC0]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isExpanded}
                  aria-controls={`project-dossier-${project.id}`}
                  className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded px-2 py-1 text-xs font-medium transition-colors duration-150 ${
                    isDark
                      ? 'text-[#EB8647] hover:text-[#F5F2EB]'
                      : 'text-[#9E4712] hover:text-[#171815]'
                  }`}
                >
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>
                    {isExpanded
                      ? 'Hide technical dossier & architecture'
                      : 'Open technical dossier, challenges & architecture'}
                  </span>
                </button>

                {isExpanded && (
                  <div id={`project-dossier-${project.id}`} className="mt-6 space-y-8">
                    <div
                      className={`grid grid-cols-1 gap-8 border-t pt-6 lg:grid-cols-3 ${
                        isDark ? 'border-[#2E302B]' : 'border-[#D4CEC0]'
                      }`}
                    >
                      <div>
                        <h4
                          className={`font-mono text-xs uppercase tracking-wider ${
                            isDark ? 'text-[#EB8647]' : 'text-[#9E4712]'
                          }`}
                        >
                          Implemented Capabilities
                        </h4>
                        <ul
                          className={`mt-3 space-y-1.5 text-sm ${
                            isDark ? 'text-[#F5F2EB]/90' : 'text-[#171815]'
                          }`}
                        >
                          {project.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <span
                                className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                                  isDark ? 'bg-[#EB8647]' : 'bg-[#D96B27]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4
                          className={`font-mono text-xs uppercase tracking-wider ${
                            isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'
                          }`}
                        >
                          Technical Challenges
                        </h4>
                        <ul
                          className={`mt-3 space-y-3 text-sm leading-relaxed ${
                            isDark ? 'text-[#B8B3A6]' : 'text-[#52524B]'
                          }`}
                        >
                          {project.challenges.map((challenge) => (
                            <li key={challenge}>{challenge}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4
                          className={`font-mono text-xs uppercase tracking-wider ${
                            isDark ? 'text-[#4ADE80]' : 'text-[#15803D]'
                          }`}
                        >
                          What I Learned
                        </h4>
                        <p
                          className={`mt-3 text-sm leading-relaxed ${
                            isDark ? 'text-[#F5F2EB]/90' : 'text-[#171815]'
                          }`}
                        >
                          {project.learned}
                        </p>
                      </div>
                    </div>

                    <ProjectDiagram
                      type={project.diagramType}
                      caption={project.diagramLabel}
                      tone={isDark ? 'dark' : 'light'}
                    />
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
