import { ArrowUpRight, FolderGit2, Layers } from 'lucide-react';
import { ARCHIVE_PROJECTS } from '../../data/projects';

interface ArchiveSectionProps {
  highlightedProjectId: string | null;
}

export function ArchiveSection({ highlightedProjectId }: ArchiveSectionProps) {
  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-[#8B7CF6]">
            JM.OS // ARCHIVE
          </span>
          <h2
            id="archive-heading"
            className="mt-1 font-display text-2xl font-bold tracking-tight text-[#E8EEF7] sm:text-3xl"
          >
            Other Repositories & Experiments
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#9FB0CA] sm:text-base">
            Focused builds and personal tools inspected directly from{' '}
            <a
              href="https://github.com/SODAAAH"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E8EEF7] underline decoration-slate-600 underline-offset-4 hover:text-[#60A5FA]"
            >
              github.com/SODAAAH
            </a>
            , separated from flagship case studies.
          </p>
        </div>
        <span className="font-mono text-xs text-[#9FB0CA]">03 VERIFIED REPOS</span>
      </div>

      <div className="divide-y divide-slate-800/90 overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120]">
        {ARCHIVE_PROJECTS.map((item) => {
          const isHighlighted = highlightedProjectId === item.id;
          return (
            <article
              key={item.id}
              id={`project-${item.id}`}
              className={`p-6 transition-colors duration-150 ${
                isHighlighted ? 'bg-[#111A2E]' : 'bg-[#0B1120]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#9FB0CA]">
                    <Layers className="h-3.5 w-3.5 text-[#8B7CF6]" aria-hidden="true" />
                    <span>{item.category}</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span>{item.year}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#E8EEF7]">{item.name}</h3>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#3B82F6]/50 bg-[#111A2E] px-3 py-1.5 text-xs font-medium text-[#60A5FA] transition-colors duration-150 hover:border-[#60A5FA] hover:bg-[#17223B]"
                    >
                      <span>{item.liveLabel ?? 'Live'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#060913] px-3 py-1.5 text-xs font-medium text-[#E8EEF7] transition-colors duration-150 hover:border-slate-500 hover:text-[#60A5FA]"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#E8EEF7]/90">
                {item.summary}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#9FB0CA] sm:text-sm">
                {item.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#60A5FA]"
                      aria-hidden="true"
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-slate-800 bg-[#060913] px-2.5 py-1 font-mono text-[11px] text-[#9FB0CA]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
