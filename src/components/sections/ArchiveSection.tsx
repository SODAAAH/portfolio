import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { ARCHIVE_PROJECTS } from '../../data/projects';

interface ArchiveSectionProps {
  highlightedProjectId: string | null;
}

export function ArchiveSection({ highlightedProjectId }: ArchiveSectionProps) {
  return (
    <section
      id="archive"
      aria-labelledby="archive-heading"
      className="border-b border-[#D4CEC0] bg-[#F5F2EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#9E4712]">Experiments &amp; Side Projects</p>
            <h2
              id="archive-heading"
              className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#171815] sm:text-3xl"
            >
              More things I’ve built
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52524B]">
              Focused tools and experiments verified from{' '}
              <a
                href="https://github.com/SODAAAH"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#171815] underline decoration-[#D4CEC0] underline-offset-4 hover:decoration-[#D96B27] hover:text-[#9E4712]"
              >
                github.com/SODAAAH
              </a>
              .
            </p>
          </div>
          <span className="font-mono text-xs text-[#6B6A61]">03 PUBLIC REPOS</span>
        </div>

        <div className="divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
          {ARCHIVE_PROJECTS.map((item) => {
            const isHighlighted = highlightedProjectId === item.id;
            return (
              <article
                key={item.id}
                id={`project-${item.id}`}
                className={`py-7 transition-colors duration-150 ${
                  isHighlighted ? 'border-l-2 border-[#D96B27] bg-[#FAF8F3] px-4 sm:px-6' : ''
                }`}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[0.42fr_0.58fr]">
                  <div className="space-y-3">
                    <div className="font-mono text-xs text-[#6B6A61]">
                      <span>{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{item.year}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#171815]">
                      {item.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 rounded border border-[#D96B27]/50 bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#9E4712] transition-colors duration-150 hover:border-[#D96B27]"
                        >
                          <span>{item.liveLabel ?? 'Live'}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded border border-[#D4CEC0] bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#171815] transition-colors duration-150 hover:border-[#171815]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm leading-[1.65] text-[#171815]">{item.summary}</p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#52524B] sm:text-sm">
                      {item.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D96B27]"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-1 font-mono text-[11px] text-[#6B6A61]">
                      {item.stack.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
