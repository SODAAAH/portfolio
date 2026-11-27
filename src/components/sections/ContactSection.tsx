import { ArrowUpRight, Check, Copy, FolderGit2, Globe, Mail } from 'lucide-react';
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
      className="mx-auto max-w-4xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-6 sm:p-10">
        <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
          JM.OS // CONTACT
        </span>
        <h2
          id="contact-heading"
          className="mt-2 font-display text-3xl font-bold tracking-tight text-[#E8EEF7] sm:text-4xl"
        >
          Let&apos;s build or talk systems
        </h2>
        <p className="mt-3 max-w-prose text-base leading-relaxed text-[#9FB0CA]">
          {PROFILE.contactMessage}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            className="inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#2563EB]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email {PROFILE.primaryEmail}</span>
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-700 bg-[#060913] px-4 py-2.5 text-sm font-medium text-[#E8EEF7] transition-colors duration-150 hover:border-[#60A5FA] hover:text-[#60A5FA]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                <span>Copied</span>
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

        <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-6 md:grid-cols-[1.4fr_1fr_1.15fr]">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#060913] p-4 transition-colors duration-150 hover:border-[#3B82F6] hover:bg-[#111A2E]"
            >
              <div className="min-w-0">
                <div className="font-mono text-xs text-[#9FB0CA]">{link.label}</div>
                <div className="mt-0.5 break-words text-[13px] font-medium text-[#E8EEF7]">
                  {link.value}
                </div>
              </div>
              {link.id === 'github' ? (
                <FolderGit2 className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
              ) : link.id === 'email' ? (
                <Mail className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
              ) : (
                <Globe className="h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
              )}
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-5 text-xs text-[#9FB0CA]">
          <span className="font-mono text-[#6F82A1]">FLAGSHIP LINKS:</span>
          <a
            href="https://mbbnbwater.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#E8EEF7] hover:text-[#60A5FA]"
          >
            <span>Mababanaba Waters</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://solarscope-phi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#E8EEF7] hover:text-[#60A5FA]"
          >
            <span>SolarScope</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/SODAAAH/BaonPlan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#E8EEF7] hover:text-[#60A5FA]"
          >
            <span>BaonPlan</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
