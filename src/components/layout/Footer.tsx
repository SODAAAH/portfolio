import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#060913] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[#E8EEF7]">
            {PROFILE.name} <span className="font-mono text-xs text-[#60A5FA]">({PROFILE.handle})</span>
          </p>
          <p className="mt-0.5 text-xs text-[#9FB0CA]">
            {PROFILE.tagline} Tarlac City, Philippines.
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5 text-xs text-[#9FB0CA]">
          <a
            href="https://github.com/SODAAAH"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#E8EEF7]"
          >
            GitHub
          </a>
          <a
            href="https://www.facebook.com/jhnmykl/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#E8EEF7]"
          >
            Facebook
          </a>
          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            className="transition-colors duration-150 hover:text-[#E8EEF7]"
          >
            {PROFILE.primaryEmail}
          </a>
        </nav>
      </div>
    </footer>
  );
}
