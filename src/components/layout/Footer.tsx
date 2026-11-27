import { PROFILE } from '../../data/profile';

export function Footer() {
  return (
    <footer className="border-t border-[#2E302B] bg-[#121311] py-10 text-[#B8B3A6]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-base font-medium text-[#F5F2EB]">
            {PROFILE.name} <span className="font-mono text-xs text-[#EB8647]">({PROFILE.handle})</span>
          </p>
          <p className="mt-1 font-display text-sm italic text-[#B8B3A6]">
            “{PROFILE.closingThesis}”
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-5 text-xs">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="JM-AQUINO-Resume.pdf"
            className="transition-colors duration-150 hover:text-[#F5F2EB]"
          >
            Resume (PDF)
          </a>
          <a
            href="https://www.linkedin.com/in/jhnmykl/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#F5F2EB]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/SODAAAH"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#F5F2EB]"
          >
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.primaryEmail}`}
            className="transition-colors duration-150 hover:text-[#F5F2EB]"
          >
            {PROFILE.primaryEmail}
          </a>
        </nav>
      </div>
    </footer>
  );
}
