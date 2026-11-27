import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, SOCIAL_LINKS } from '../../data/profile';
import { copyToClipboard } from '../../utils/clipboard';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(PROFILE.primaryEmail);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#121311] py-20 text-[#F5F2EB] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="space-y-6">
            <p className="font-mono text-xs text-[#EB8647]">Contact &amp; Opportunities</p>
            <h2
              id="contact-heading"
              className="font-display text-3xl font-semibold leading-[1.12] tracking-[-0.022em] text-[#F5F2EB] text-balance sm:text-5xl"
            >
              Let’s connect for Web Development, IT Support, or OJT.
            </h2>
            <p className="max-w-[54ch] text-base leading-[1.65] text-[#B8B3A6]">
              {PROFILE.contactMessage}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={`mailto:${PROFILE.primaryEmail}`}
                className="inline-flex min-h-11 items-center gap-2 rounded bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#BF581A]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email {PROFILE.primaryEmail}</span>
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                download="JM-AQUINO-Resume.pdf"
                className="inline-flex min-h-11 items-center gap-2 rounded border border-[#2E302B] bg-[#1C1D1A] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition-colors duration-150 hover:border-[#EB8647] hover:text-[#EB8647]"
              >
                <FileText className="h-4 w-4 text-[#EB8647]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded border border-[#2E302B] bg-[#1C1D1A] px-4 py-2.5 text-sm font-medium text-[#F5F2EB] transition-colors duration-150 hover:border-[#EB8647] hover:text-[#EB8647]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                    <span className="text-[#4ADE80]">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div role="status" aria-live="polite" className="sr-only">
              {copied ? 'Email address copied to clipboard.' : ''}
            </div>
          </div>

          <div className="space-y-8 border-t border-[#2E302B] pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#B8B3A6]">
                Online Presence
              </h3>
              <ul className="mt-4 divide-y divide-[#2E302B] border-y border-[#2E302B]">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className="flex min-h-12 items-center justify-between gap-4 py-3 text-sm transition-colors duration-150 hover:text-[#EB8647]"
                    >
                      <span className="font-mono text-xs text-[#B8B3A6]">{link.label}</span>
                      <span className="inline-flex min-w-0 items-center gap-1.5 font-medium text-[#F5F2EB]">
                        <span className="truncate">{link.value}</span>
                        {link.external && (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#B8B3A6]">
                Flagship Repositories &amp; Deployments
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <a
                  href="https://mbbnbwater.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F2EB] underline decoration-[#2E302B] underline-offset-4 hover:decoration-[#EB8647] hover:text-[#EB8647]"
                >
                  <span>Mababanaba Waters</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://solarscope-phi.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F2EB] underline decoration-[#2E302B] underline-offset-4 hover:decoration-[#EB8647] hover:text-[#EB8647]"
                >
                  <span>SolarScope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/SODAAAH/BaonPlan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#F5F2EB] underline decoration-[#2E302B] underline-offset-4 hover:decoration-[#EB8647] hover:text-[#EB8647]"
                >
                  <span>BaonPlan</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
