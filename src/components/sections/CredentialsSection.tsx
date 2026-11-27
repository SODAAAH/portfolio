import { Award, BookOpen, Briefcase, GraduationCap, Wrench } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  SEMINARS,
  SKILL_CATEGORIES
} from '../../data/profile';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-t border-slate-800/80 bg-[#080E1C] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
              JM.OS // CREDENTIALS
            </span>
            <h2
              id="credentials-heading"
              className="mt-1 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
            >
              Education, Training & Technical Toolkit
            </h2>
          </div>
          <span className="font-mono text-xs text-[#9FB0CA]">VERIFIED ACADEMIC RECORD</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Education</span>
              </div>

              <div className="mt-5 space-y-5 divide-y divide-slate-800/80">
                {EDUCATION.map((edu, index) => (
                  <div key={edu.institution} className={index > 0 ? 'pt-5' : undefined}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#E8EEF7]">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-xs text-[#60A5FA]">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#E8EEF7]/90">{edu.program}</p>
                    <p className="mt-0.5 font-mono text-xs text-[#9FB0CA]">{edu.location}</p>
                    {edu.note && (
                      <p className="mt-2 text-sm leading-relaxed text-[#9FB0CA]">{edu.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Experience</span>
              </div>

              {EXPERIENCE.map((exp) => (
                <div key={exp.role} className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#E8EEF7]">
                      {exp.role} — {exp.organization}
                    </h3>
                    <span className="font-mono text-xs text-[#9FB0CA]">{exp.period}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-[#9FB0CA]">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B82F6]"
                          aria-hidden="true"
                        />
                        <span className="text-[#E8EEF7]/90">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Certifications & Technical Training</span>
              </div>

              <ul className="mt-4 space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert.title}
                    className="rounded-lg border border-slate-800/90 bg-[#060913] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[#8B7CF6]">{cert.provider}</span>
                      <span className="font-mono text-xs text-[#9FB0CA]">{cert.date}</span>
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-[#E8EEF7]">
                      {cert.title}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8B7CF6]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Selected Seminars</span>
              </div>

              <ul className="mt-4 space-y-3">
                {SEMINARS.map((seminar) => (
                  <li
                    key={seminar.title}
                    className="rounded-lg border border-slate-800/90 bg-[#060913] p-4"
                  >
                    <div className="text-sm font-medium leading-snug text-[#E8EEF7]">
                      {seminar.title}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#9FB0CA]">{seminar.organizer}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-slate-800 bg-[#0B1120] p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-800/80 pb-4">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold text-[#E8EEF7]">
                Technologies & Tools Worked With
              </h3>
            </div>
            <span className="font-mono text-xs text-[#9FB0CA]">
              Categorized by practical usage, without arbitrary percentages
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((group) => (
              <div
                key={group.id}
                className="rounded-lg border border-slate-800/90 bg-[#060913] p-5"
              >
                <h4 className="font-display text-base font-semibold text-[#E8EEF7]">
                  {group.category}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#9FB0CA]">{group.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-800 bg-[#0B1120] px-2.5 py-1 font-mono text-xs text-[#E8EEF7]/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
