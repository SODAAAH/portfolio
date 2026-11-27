import { FileText } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, SEMINARS } from '../../data/profile';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="border-b border-[#D4CEC0] bg-[#FAF8F3] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D4CEC0] pb-6">
          <div>
            <p className="font-mono text-xs text-[#9E4712]">Academic &amp; Training Record</p>
            <h2
              id="credentials-heading"
              className="mt-2 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#171815] sm:text-4xl"
            >
              Education, experience &amp; training
            </h2>
          </div>

          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="JM-AQUINO-Resume.pdf"
            className="inline-flex min-h-10 items-center gap-2 rounded border border-[#171815] bg-[#F5F2EB] px-4 py-2 text-xs font-semibold text-[#171815] transition-colors duration-150 hover:border-[#D96B27] hover:text-[#9E4712]"
          >
            <FileText className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-10">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6A61]">
                Education
              </h3>
              <div className="mt-4 divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#171815]">
                        {edu.institution}
                      </h4>
                      <span className="font-mono text-xs tabular-nums text-[#9E4712]">
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#171815]">{edu.program}</p>
                    <p className="mt-0.5 font-mono text-xs text-[#6B6A61]">{edu.location}</p>
                    {edu.note && (
                      <p className="mt-2.5 text-sm leading-relaxed text-[#52524B]">{edu.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6A61]">
                Experience
              </h3>
              <div className="mt-4 divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
                {EXPERIENCE.map((exp) => (
                  <div key={exp.role} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-xl font-semibold text-[#171815]">
                        {exp.role} — {exp.organization}
                      </h4>
                      <span className="font-mono text-xs text-[#6B6A61]">{exp.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm text-[#52524B]">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6A61]">
                Cisco Networking Academy Training
              </h3>
              <ul className="mt-4 divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.title} className="py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
                      <span className="text-[#9E4712]">{cert.provider}</span>
                      <span className="text-[#6B6A61]">{cert.date}</span>
                    </div>
                    <div className="mt-1.5 font-display text-xl font-semibold text-[#171815]">
                      {cert.title}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#6B6A61]">{cert.kind}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6A61]">
                Selected Seminars
              </h3>
              <ul className="mt-4 divide-y divide-[#D4CEC0] border-y border-[#D4CEC0]">
                {SEMINARS.map((seminar) => (
                  <li key={seminar.title} className="py-4">
                    <div className="text-sm font-medium leading-snug text-[#171815]">
                      {seminar.title}
                    </div>
                    <div className="mt-1 font-mono text-xs text-[#6B6A61]">
                      {seminar.organizer}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
